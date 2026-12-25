//! Unit & integration tests for generalized inter-procedural dead-column projection
//! (`src/compile/projection.rs` + `Compiler::projected_query`).

use spacepress::{loader, pipeline};
use std::collections::BTreeMap;
use std::path::PathBuf;
use std::rc::Rc;

fn build_php(entries: &[(&str, &str)]) -> String {
    let root = PathBuf::from("/proj");
    let files: BTreeMap<PathBuf, String> = entries
        .iter()
        .map(|(rel, content)| (root.join(rel), (*content).to_string()))
        .collect();
    let fs: Rc<dyn loader::Fs> = Rc::new(spacepress::wasm::Memory::new(files));
    let program =
        loader::load_from(fs, &root.join("spacepress.config.ts")).unwrap_or_else(|e| panic!("load failed: {e:?}"));
    let built = pipeline::build(&root, &program, || Ok(pipeline::Previous::none()))
        .unwrap_or_else(|es| panic!("build failed: {es:?}"));
    built.functions_php
}

/// Extract every `\SpacePress\Seam::kind(List|Paginate|Get)(...)` call body from generated PHP
/// with whitespace normalized to single spaces and a trailing comma before `)` dropped.
fn seam_calls(php: &str) -> Vec<(String, String)> {
    let mut out = Vec::new();
    let needle = "\\SpacePress\\Seam::kind";
    let mut pos = 0;
    while let Some(idx) = php[pos..].find(needle) {
        let start = pos + idx + needle.len();
        let rest = &php[start..];
        let Some(open) = rest.find('(') else { break };
        let method = rest[..open].to_string();
        if !matches!(method.as_str(), "List" | "Paginate" | "Get") {
            pos = start + open + 1;
            continue;
        }
        let bytes = rest.as_bytes();
        let mut i = open + 1;
        let mut depth = 1usize;
        while i < bytes.len() && depth > 0 {
            match bytes[i] {
                b'(' => depth += 1,
                b')' => depth -= 1,
                _ => {}
            }
            i += 1;
        }
        let body = rest[open + 1..i - 1]
            .split_whitespace()
            .collect::<Vec<_>>()
            .join(" ")
            .replace(", )", " )");
        out.push((method, body));
        pos = start + i;
    }
    out
}

const BASE_CONFIG: &str = r#"
import { collection, defineConfig, f } from "spacepress";

export const authors = collection({
  name: f.text(),
  bio: f.text().optional(),
}, { title: "name" });

export const posts = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }),
  excerpt: f.text().optional(),
  body: f.richText().optional(),
  featured: f.boolean().default(false),
  category: f.text().optional(),
  relatedId: f.integer().optional(),
  authorId: f.ref(authors).optional(),
  secretNote: f.text().optional().access({ read: "editor" }),
}, { title: "title", content: "body", comments: true });

export const categories = collection({
  name: f.text(),
  slug: f.slug({ source: "name" }),
  description: f.text().optional(),
}, { title: "name" });

export default defineConfig({ name: "projtest" });
"#;

#[test]
fn multi_query_page_projects_every_list() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";

export default async function Home() {
  const featured = await db.posts.list({ where: { featured: true }, limit: 3 });
  const latest = await db.posts.list({ limit: 5 });
  const cats = await db.categories.list({ limit: 10 });
  return (
    <main>
      <section>{featured.map((p) => <h2>{p.title}</h2>)}</section>
      <section>{latest.map((p) => <a href={`/${p.slug}`}>{p.excerpt}</a>)}</section>
      <aside>{cats.map((c) => <span>{c.name}</span>)}</aside>
    </main>
  );
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 3, "{calls:#?}");
    assert!(
        calls[0].1.contains("'columns' => array( 'title' => true )"),
        "{:?}",
        calls[0]
    );
    assert!(
        calls[1]
            .1
            .contains("'columns' => array( 'excerpt' => true, 'slug' => true )"),
        "{:?}",
        calls[1]
    );
    assert!(
        calls[2].1.contains("'columns' => array( 'name' => true )"),
        "{:?}",
        calls[2]
    );
}

#[test]
fn array_length_chains_for_of_indexing_and_destructuring() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";

export default async function Home() {
  const posts = await db.posts.list({ limit: 20 });
  const first = posts[0];
  const last = posts.at(-1);
  let extra = "";
  for (const { category } of posts) {
    if (category) extra += category;
  }
  const cards = posts
    .filter((p) => p.featured)
    .slice(0, 5)
    .map(({ title, slug }, idx) => <li>{idx}: {title} ({slug})</li>);
  return (
    <div>
      {posts.length === 0 ? <p>Empty</p> : <ul>{cards}</ul>}
      <p>{first?.excerpt}</p>
      <p>{last?.title}</p>
      <p>{extra}</p>
    </div>
  );
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 1, "{calls:#?}");
    let body = &calls[0].1;
    for col in [
        "'category' => true",
        "'excerpt' => true",
        "'featured' => true",
        "'slug' => true",
        "'title' => true",
    ] {
        assert!(body.contains(col), "missing {col} in {body}");
    }
    assert!(!body.contains("'body' => true"), "body should be pruned: {body}");
    assert!(!body.contains("'secretNote'"), "secretNote should be pruned: {body}");
}

#[test]
fn get_and_paginate_including_with_are_projected() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";

export default async function Page() {
  const page = await db.posts.paginate({ limit: 10, with: { authorId: true } });
  const single = await db.posts.get(1);
  if (!single) return <p>Missing</p>;
  const { title, excerpt } = single;
  const related = single.relatedId ? await db.posts.get(single.relatedId) : null;
  return (
    <div>
      <h1>{title}</h1>
      <p>{excerpt}</p>
      {related && <p>{related.slug}</p>}
      {page.rows.length > 0 && page.rows.map((p) => <p>{p.title} by {p.authorId?.name}</p>)}
      {page.cursor && <a href={`/?c=${page.cursor}`}>Next</a>}
    </div>
  );
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 3, "{calls:#?}");
    // paginate: projects only `title` (`authorId` kept by `with`)
    assert_eq!(calls[0].0, "Paginate");
    assert!(
        calls[0].1.contains("'columns' => array( 'title' => true )"),
        "{:?}",
        calls[0]
    );
    assert!(!calls[0].1.contains("'body' => true"), "{:?}", calls[0]);
    // single get: includes id (primary key) + excerpt + relatedId + title
    assert_eq!(calls[1].0, "Get");
    for col in [
        "'excerpt' => true",
        "'id' => true",
        "'relatedId' => true",
        "'title' => true",
    ] {
        assert!(calls[1].1.contains(col), "missing {col} in {:?}", calls[1]);
    }
    assert!(!calls[1].1.contains("'body' => true"), "{:?}", calls[1]);
    // related get: includes id + slug
    assert_eq!(calls[2].0, "Get");
    assert!(
        calls[2].1.contains("'id' => true") && calls[2].1.contains("'slug' => true"),
        "{:?}",
        calls[2]
    );
    assert!(!calls[2].1.contains("'body' => true"), "{:?}", calls[2]);
}

#[test]
fn interprocedural_server_components_and_helpers_project_nested_reads() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/components/Cards.tsx",
            r#"
export function formatLabel(post: { title: string; category?: string | null }) {
  return post.category ? `${post.category}: ${post.title}` : post.title;
}

export function PostCard({ post }: { post: { slug: string; title: string; excerpt?: string | null; category?: string | null } }) {
  return (
    <article>
      <a href={`/posts/${post.slug}`}>{formatLabel(post)}</a>
      {post.excerpt && <p>{post.excerpt}</p>}
    </article>
  );
}

export function PostGrid({ posts }: { posts: Array<{ slug: string; title: string; excerpt?: string | null; category?: string | null }> }) {
  return <section>{posts.map((p) => <PostCard post={p} />)}</section>;
}
"#,
        ),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";
import { PostGrid } from "../components/Cards";

export default async function Home() {
  const posts = await db.posts.list({ limit: 10 });
  return <PostGrid posts={posts} />;
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 1, "{calls:#?}");
    let body = &calls[0].1;
    for col in [
        "'category' => true",
        "'excerpt' => true",
        "'slug' => true",
        "'title' => true",
    ] {
        assert!(body.contains(col), "missing {col} in {body}");
    }
    assert!(!body.contains("'body' => true"), "body should be pruned: {body}");
}

#[test]
fn metadata_and_page_coordinate_get_projection_for_cache_hits() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/app/posts/[slug]/page.tsx",
            r#"
import { db } from "spacepress/server";
import { Content, notFound, type PageProps } from "spacepress/app";

export async function metadata({ params }: PageProps<"posts/[slug]">) {
  const post = await db.posts.get({ slug: params.slug });
  return { title: post?.title ?? "Missing", description: post?.excerpt ?? "" };
}

export default async function PostPage({ params }: PageProps<"posts/[slug]">) {
  const post = await db.posts.get({ slug: params.slug });
  if (!post) notFound();
  return <article><h1>{post.title}</h1><Content value={post.body} /></article>;
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 2, "{calls:#?}");
    // Both metadata() and PostPage() must emit the exact same union of columns (`body`, `excerpt`, `id`, `title`)
    // so `Seam::$get_cache` hits on the second call!
    assert_eq!(
        calls[0], calls[1],
        "metadata and page kindGet options must match for cache hit"
    );
    for col in ["'body' => true", "'excerpt' => true", "'id' => true", "'title' => true"] {
        assert!(calls[0].1.contains(col), "missing {col} in {:?}", calls[0]);
    }
    assert!(!calls[0].1.contains("'category' => true"), "{:?}", calls[0]);
}

#[test]
fn metadata_bails_out_when_sibling_page_escapes_same_get() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/app/posts/[slug]/page.tsx",
            r#"
import { db } from "spacepress/server";
import { Comments, notFound, type PageProps } from "spacepress/app";

export async function metadata({ params }: PageProps<"posts/[slug]">) {
  const post = await db.posts.get({ slug: params.slug });
  return { title: post?.title ?? "Missing" };
}

export default async function PostPage({ params }: PageProps<"posts/[slug]">) {
  const post = await db.posts.get({ slug: params.slug });
  if (!post) notFound();
  return <article><h1>{post.title}</h1><Comments for={post} /></article>;
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 2, "{calls:#?}");
    // Because PostPage passes `post` to `<Comments for={post} />`, BOTH calls must skip projection
    // so `Seam::$get_cache` hits and zero columns are dropped.
    assert!(
        !calls[0].1.contains("'columns' =>"),
        "metadata should bail out with page: {:?}",
        calls[0]
    );
    assert!(
        !calls[1].1.contains("'columns' =>"),
        "page should bail out: {:?}",
        calls[1]
    );
}

#[test]
fn non_page_slots_project_non_escaping_and_bail_on_escape() {
    let php = build_php(&[
        (
            "spacepress.config.ts",
            &format!(
                r#"
{BASE_CONFIG}
import {{ query }} from "spacepress";

export const titles = query({{ access: "anyone" }}, async ({{ db }}) => {{
  const rows = await db.posts.list({{ limit: 10 }});
  return rows.map((r) => r.title);
}});

export const rawPosts = query({{ access: "anyone" }}, async ({{ db }}) => {{
  const rows = await db.posts.list({{ limit: 10 }});
  return rows;
}});
"#
            ),
        ),
        (
            "sp/app/api/summary/route.ts",
            r#"
import type { RouteCtx, RouteRequest } from "spacepress";

export const access = "anyone";

export async function GET(_req: RouteRequest, { db }: RouteCtx) {
  const safe = await db.posts.list({ limit: 5 });
  const leaked = await db.categories.list({ limit: 5 });
  return Response.json({
    titles: safe.map((p) => ({ title: p.title, slug: p.slug })),
    leaked,
  });
}
"#,
        ),
        (
            "sp/app/posts/[slug]/page.tsx",
            r#"
import { db } from "spacepress/server";
import type { PageProps, StaticParams } from "spacepress/app";

export const prerender = true;

export async function staticParams(): Promise<StaticParams<"posts/[slug]">> {
  const rows = await db.posts.list({ limit: 20 });
  return rows.map((p) => ({ slug: p.slug }));
}

export default async function Post({ params }: PageProps<"posts/[slug]">) {
  return <h1>{params.slug}</h1>;
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 5, "{calls:#?}");
    // Every projected call vs bailed-out call:
    let projected: Vec<_> = calls.iter().filter(|(_, b)| b.contains("'columns' =>")).collect();
    let unprojected: Vec<_> = calls.iter().filter(|(_, b)| !b.contains("'columns' =>")).collect();
    assert_eq!(
        projected.len(),
        3,
        "expected 3 projected (titles, summary.safe, staticParams): {calls:#?}"
    );
    assert_eq!(
        unprojected.len(),
        2,
        "expected 2 unprojected (rawPosts, summary.leaked): {calls:#?}"
    );
}

#[test]
fn bails_out_on_spread_rest_dynamic_index_for_in_object_keys_and_client_island() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/components/ClientCard.tsx",
            r#"
"use client";
export function ClientCard({ post }: { post: { title: string } }) {
  return <p>{post.title}</p>;
}
"#,
        ),
        (
            "sp/components/SafeIsland.tsx",
            r#"
"use client";
export function SafeIsland({ title }: { title: string }) {
  return <p>{title}</p>;
}
"#,
        ),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";
import { ClientCard } from "../components/ClientCard";
import { SafeIsland } from "../components/SafeIsland";

export default async function Home() {
  const spreadList = await db.posts.list({ limit: 1 });
  const restList = await db.posts.list({ limit: 1 });
  const dynList = await db.posts.list({ limit: 1 });
  const forInList = await db.posts.list({ limit: 1 });
  const objKeysList = await db.posts.list({ limit: 1 });
  const islandLeak = await db.posts.list({ limit: 1 });
  const islandSafe = await db.posts.list({ limit: 1 });
  const key: "title" | "slug" = "title";

  const s1 = spreadList.map((p) => ({ ...p }));
  const s2 = restList.map(({ title, ...rest }) => `${title}:${Object.keys(rest).length}`);
  const s3 = dynList.map((p) => p[key]);
  let keyCount = 0;
  for (const p of forInList) {
    for (const _k in p) keyCount++;
  }
  const s5 = objKeysList.map((p) => Object.keys(p).length);

  return (
    <div>
      {s1.length}{s2.join()}{s3.join()}{keyCount}{s5.join()}
      {islandLeak.map((p) => <ClientCard post={p} />)}
      {islandSafe.map((p) => <SafeIsland title={p.title} />)}
    </div>
  );
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 7, "{calls:#?}");
    for (i, label) in [
        (0, "spread"),
        (1, "rest destructuring"),
        (2, "dynamic index"),
        (3, "for..in"),
        (4, "Object.keys"),
        (5, "client island receiving row"),
    ] {
        assert!(
            !calls[i].1.contains("'columns' =>"),
            "{label} MUST bail out, got: {:?}",
            calls[i]
        );
    }
    assert!(
        calls[6].1.contains("'columns' => array( 'title' => true )"),
        "client island receiving scalar field should project: {:?}",
        calls[6]
    );
}

#[test]
fn respects_field_read_access_explicit_columns_and_mutated_closure_bailout() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";

export default async function Home() {
  const restricted = await db.posts.list({ limit: 2 });
  const explicit = await db.posts.list({ columns: { slug: true }, limit: 2 });
  const looped = await db.posts.list({ limit: 3 });

  let prev: { title: string; excerpt: string | null } | null = null;
  let seen = "";
  for (const p of looped) {
    if (prev) seen += prev.excerpt ?? "";
    prev = p;
  }

  let later: { title: string; body: string | null } | null = null;
  const readLater = () => later?.body ?? "";
  later = await db.posts.get(1);
  const deferredResult = [1].map(readLater);

  return (
    <div>
      {restricted.map((p) => <p>{p.title}{p.secretNote ?? ""}</p>)}
      {explicit.map((p) => <p>{p.slug}</p>)}
      <p>{seen}{deferredResult.join()}</p>
    </div>
  );
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 4, "{calls:#?}");
    // 0: `restricted` reads `secretNote` (`access: { read: "editor" }`) -> MUST bail out!
    assert!(
        !calls[0].1.contains("'columns' =>"),
        "restricted read column must bail out: {:?}",
        calls[0]
    );
    // 1: `explicit` already specifies `columns: { slug: true }` -> preserved untouched!
    assert!(
        calls[1].1.contains("'columns' => array( 'slug' => true )"),
        "{:?}",
        calls[1]
    );
    // 2: `looped` fixpoint must discover `excerpt` read via `prev` on iteration 2!
    assert!(
        calls[2].1.contains("'columns' => array( 'excerpt' => true )"),
        "{:?}",
        calls[2]
    );
    // 3: `later` captured by deferred closure `readLater` before reassignment -> MUST bail out!
    assert!(
        !calls[3].1.contains("'columns' =>"),
        "deferred closure over mutated let must bail out: {:?}",
        calls[3]
    );
}

#[test]
fn bails_out_on_file_with_access_read_and_explicit_access_read_on_app_page() {
    let config = r#"
import { collection, defineConfig, f, files } from "spacepress";

export const docsBucket = files({ accept: ["application/pdf"], maxBytes: 1024 * 1024, access: { read: "authenticated" } });

export const docs = collection({
  title: f.text(),
  body: f.richText().optional(),
  publicTag: f.text().optional().access({ read: "anyone" }),
  allowTrueTag: f.text().optional().access({ read: true }),
  handout: f.file(docsBucket).optional().access({ read: "authenticated" }),
}, { title: "title", content: "body" });

export default defineConfig({ name: "accessproj" });
"#;
    let php = build_php(&[
        ("spacepress.config.ts", config),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";

export default async function Home() {
  const withProtectedFile = await db.docs.list({ limit: 5, with: { handout: true } });
  const explicitAnyone = await db.docs.list({ limit: 5 });
  const explicitAllowTrue = await db.docs.list({ limit: 5 });
  const trustedRead = await db.system.docs.list({ limit: 5 });
  return (
    <div>
      {withProtectedFile.map((d) => <p>{d.title}{d.handout ? "yes" : "no"}</p>)}
      {explicitAnyone.map((d) => <p>{d.title}{d.publicTag ?? ""}</p>)}
      {explicitAllowTrue.map((d) => <p>{d.title}{d.allowTrueTag ?? ""}</p>)}
      {trustedRead.map((d) => <p>{d.title}{d.publicTag ?? ""}</p>)}
    </div>
  );
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 4, "{calls:#?}");
    assert!(
        !calls[0].1.contains("'columns' =>"),
        "with on file column carrying access.read must bail out: {:?}",
        calls[0]
    );
    assert!(
        !calls[1].1.contains("'columns' =>"),
        "explicit access.read='anyone' on AppPage must bail out for /_live AgentScope safety: {:?}",
        calls[1]
    );
    assert!(
        !calls[2].1.contains("'columns' =>"),
        "explicit access.read=true on AppPage must bail out for /_live AgentScope safety: {:?}",
        calls[2]
    );
    assert!(
        calls[3]
            .1
            .contains("'columns' => array( 'publicTag' => true, 'title' => true"),
        "trusted system read should still project: {:?}",
        calls[3]
    );
}

#[test]
fn local_fn_uses_declaring_lexical_scope_under_shadowing() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";

export default async function Home() {
  const post = await db.posts.get(1);
  const getBody = () => post?.body ?? "";
  const rendered = ["a", "b"].map((post) => `${post}:${getBody()}`);
  return <p>{post?.title}{rendered.join(",")}</p>;
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 1, "{calls:#?}");
    assert!(
        calls[0].1.contains("'body' => true") && calls[0].1.contains("'title' => true"),
        "getBody() must resolve outer `post` despite inner shadowing: {:?}",
        calls[0]
    );
}

#[test]
fn block_scoped_var_hoists_to_function_scope() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";

export default async function Home() {
  const flag = true;
  if (flag) {
    var hoisted = await db.posts.get(1);
  }
  const posts = await db.posts.list({ limit: 3 });
  for (var last of posts) {
    void last.title;
  }
  return <p>{hoisted?.excerpt}{last?.body}</p>;
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 2, "{calls:#?}");
    assert!(
        calls[0].1.contains("'excerpt' => true") && calls[0].1.contains("'id' => true"),
        "hoisted var from if-block must retain reads outside block: {:?}",
        calls[0]
    );
    assert!(
        calls[1].1.contains("'title' => true") && calls[1].1.contains("'body' => true"),
        "hoisted var from for-of must retain reads outside loop: {:?}",
        calls[1]
    );
}

#[test]
fn duplicate_property_destructuring_tracks_all_aliases() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";

export default async function Home() {
  const post = await db.posts.get(1);
  const box = { post };
  const { post: a, post: b } = box;

  const escaped = await db.posts.get(2);
  const box2 = { escaped };
  const { escaped: firstAlias, escaped: fullAlias } = box2;
  const keyCount = fullAlias ? Object.keys(fullAlias).length : 0;

  return <p>{a?.title}{b?.body}{firstAlias?.title}{keyCount}</p>;
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 2, "{calls:#?}");
    assert!(
        calls[0].1.contains("'title' => true") && calls[0].1.contains("'body' => true"),
        "both duplicate destructuring aliases must record fields: {:?}",
        calls[0]
    );
    assert!(
        !calls[1].1.contains("'columns' =>"),
        "second duplicate destructuring alias escaping to Object.keys must bail out: {:?}",
        calls[1]
    );
}

#[test]
fn logical_nullish_and_or_assignment_preserves_old_value_in_result() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";

export default async function Home() {
  let x = await db.posts.get(1);
  const y = (x ??= null);

  let z = await db.posts.get(2);
  const w = (z ||= null);
  const keys = w ? Object.keys(w).length : 0;

  return <p>{y?.body}{keys}</p>;
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 2, "{calls:#?}");
    assert!(
        calls[0].1.contains("'body' => true") && calls[0].1.contains("'id' => true"),
        "result of (x ??= null) must preserve x's tracked Item: {:?}",
        calls[0]
    );
    assert!(
        !calls[1].1.contains("'columns' =>"),
        "result of (z ||= null) escaping to Object.keys must bail out: {:?}",
        calls[1]
    );
}

#[test]
fn local_fn_and_callback_bailouts_taint_captured_outer_vars() {
    let php = build_php(&[
        ("spacepress.config.ts", BASE_CONFIG),
        (
            "sp/app/page.tsx",
            r#"
import { db } from "spacepress/server";

export default async function Home() {
  const capturedByRec = await db.posts.get(1);
  const rec = (n: number): string => {
    if (n <= 0) return capturedByRec?.body ?? "";
    return rec(n - 1);
  };
  const recOut = rec(2);

  const capturedByDeep = await db.posts.get(2);
  const d9 = () => capturedByDeep?.body ?? "";
  const d8 = () => d9();
  const d7 = () => d8();
  const d6 = () => d7();
  const d5 = () => d6();
  const d4 = () => d5();
  const d3 = () => d4();
  const d2 = () => d3();
  const d1 = () => d2();
  const deepOut = d1();

  const capturedByCb = await db.posts.get(3);
  const list = await db.posts.list({ limit: 2 });
  const cbRec = (p: { title: string }, idx: number): string => {
    if (idx > 0) return cbRec(p, idx - 1);
    return `${p.title}:${capturedByCb?.body ?? ""}`;
  };
  const mapped = list.map(cbRec);

  return <p>{capturedByRec?.title}{recOut}{capturedByDeep?.title}{deepOut}{mapped.join()}</p>;
}
"#,
        ),
    ]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 4, "{calls:#?}");
    assert!(
        !calls[0].1.contains("'columns' =>"),
        "recursive local_fn bailout must taint captured outer post: {:?}",
        calls[0]
    );
    assert!(
        !calls[1].1.contains("'columns' =>"),
        "MAX_INTERPROC_DEPTH local_fn bailout must taint captured outer post: {:?}",
        calls[1]
    );
    assert!(
        !calls[2].1.contains("'columns' =>"),
        "recursive callback bailout must taint captured outer post: {:?}",
        calls[2]
    );
    assert!(
        !calls[3].1.contains("'columns' =>"),
        "recursive callback bailout must taint list: {:?}",
        calls[3]
    );
}

/// Every call in a method chain is the receiver of the next one. The pass once read each receiver
/// twice, so its work doubled with every call and an ordinary run of `.replace()` never finished.
#[test]
fn long_method_chains_are_read_once() {
    let calls: String = (0..60).map(|i| format!(".replace(\"{i}\", \"x\")")).collect();
    let page = format!(
        r#"
import {{ db }} from "spacepress/server";

export default async function Home() {{
  const posts = await db.posts.list({{ limit: 5 }});
  return <main>{{posts.map((p) => <h2>{{p.title{calls}}}</h2>)}}</main>;
}}
"#
    );
    let (done, built) = std::sync::mpsc::channel();
    std::thread::Builder::new()
        .stack_size(64 * 1024 * 1024)
        .spawn(move || {
            let php = build_php(&[("spacepress.config.ts", BASE_CONFIG), ("sp/app/page.tsx", &page)]);
            let _ = done.send(php);
        })
        .unwrap();
    let php = built
        .recv_timeout(std::time::Duration::from_secs(20))
        .expect("a page with 60 chained calls compiles");
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 1, "{calls:?}");
    // The column read at the start of the chain is still the one the query keeps.
    assert!(calls[0].1.contains("'title'"), "{calls:?}");
    assert!(!calls[0].1.contains("'body'"), "{calls:?}");
}

/// Every object in a constant gets a function of its own. Finding a free name for each one once tried
/// every name before it, so the work grew with the square of the data.
#[test]
fn a_large_constant_compiles_in_linear_time() {
    let rows: String = (0..3000)
        .map(|i| format!("{{ title: \"Title {i}\", tags: [\"a\", \"b\"] }},\n"))
        .collect();
    let page = format!(
        "const DATA = [\n{rows}];\nexport default function Home() {{\n  return <main>{{DATA.map((d) => <p>{{d.title}}</p>)}}</main>;\n}}\n"
    );
    let (done, built) = std::sync::mpsc::channel();
    std::thread::Builder::new()
        .stack_size(64 * 1024 * 1024)
        .spawn(move || {
            let _ = done.send(build_php(&[
                ("spacepress.config.ts", BASE_CONFIG),
                ("sp/app/page.tsx", &page),
            ]));
        })
        .unwrap();
    let php = built
        .recv_timeout(std::time::Duration::from_secs(20))
        .expect("a constant with 3000 rows compiles");
    assert!(php.contains("function captured_6001()"));
}

/// A helper called through its own method runs after the arguments, so it can read rows one of
/// them has just stored. Those queries must keep every column the helper reads.
#[test]
fn a_helper_called_as_a_receiver_keeps_columns_of_rows_its_arguments_assign() {
    for call in [
        "read.call(undefined, (rows = await db.posts.list({ limit: 2 })).length)",
        "({ read }).read((rows = await db.posts.list({ limit: 2 })).length)",
        "[1].map(read).concat(String((rows = await db.posts.list({ limit: 2 })).length)).join(\"-\")",
    ] {
        let page = format!(
            r#"
import {{ db }} from "spacepress/server";

export default async function Home() {{
  let rows = await db.posts.list({{ limit: 1 }});
  const read = (_: number) => rows.map((p) => p.excerpt).join(",");
  const text = {call};
  return <main>{{text}}</main>;
}}
"#
        );
        let php = build_php(&[("spacepress.config.ts", BASE_CONFIG), ("sp/app/page.tsx", &page)]);
        let calls = seam_calls(&php);
        assert_eq!(calls.len(), 2, "{call}: {calls:?}");
        for (_, args) in calls {
            assert!(
                !args.contains("'columns'") || args.contains("'excerpt'"),
                "{call}: {args}"
            );
        }
    }
}

/// A parameter's default runs with the arguments too, and can assign what the receiver reads after them.
#[test]
fn a_parameter_default_that_assigns_rows_keeps_their_columns() {
    let page = r#"
import { db } from "spacepress/server";

export default async function Home() {
  const others = await db.posts.list({ limit: 2 });
  let rows = await db.posts.list({ limit: 1 });
  const read = (): string => rows.map((p) => p.excerpt).join(",");
  const set = (q: number = ((rows = others), 1)): number => q;
  const text = ({ show: (n: number): string => `${read()} ${n}` }).show(set());
  return <main>{text}|{others.length}</main>;
}
"#;
    let php = build_php(&[("spacepress.config.ts", BASE_CONFIG), ("sp/app/page.tsx", page)]);
    let calls = seam_calls(&php);
    assert_eq!(calls.len(), 2, "{calls:?}");
    for (_, args) in calls {
        assert!(!args.contains("'columns'") || args.contains("'excerpt'"), "{args}");
    }
}

/// A call used as a condition is compiled for its value, and once more to see if it is a type guard.
/// With nothing to narrow, the second compile doubled the work for every callback nested in another.
#[test]
fn nested_callbacks_in_conditions_compile_once() {
    let mut value = "n > 0".to_string();
    for i in 0..24 {
        value = format!("(xs.filter((a) => {value}).includes({i}) && n > {i})");
    }
    let page = format!(
        r#"
export default function Home() {{
  const xs = [1, 2, 3];
  const n: number = xs.length;
  return <main>{{{value} ? "yes" : "no"}}</main>;
}}
"#
    );
    let (done, built) = std::sync::mpsc::channel();
    std::thread::Builder::new()
        .stack_size(256 * 1024 * 1024)
        .spawn(move || {
            let _ = done.send(build_php(&[
                ("spacepress.config.ts", BASE_CONFIG),
                ("sp/app/page.tsx", &page),
            ]));
        })
        .unwrap();
    built
        .recv_timeout(std::time::Duration::from_secs(20))
        .expect("24 nested callbacks compile");
}
