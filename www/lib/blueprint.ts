// WordPress Playground blueprints: WordPress in the visitor's browser with an app's plugins installed
// and active. `blueprint` is the general form. `exampleBlueprint` is a built example's, with the zips
// `spacepress build` wrote (scripts/build-showcase.ts publishes both). `editedBlueprint` is the
// playground page's: the config in its editor, compiled in the browser, with the app plugin the
// compiler returned written file by file and SpacePress's other plugins from the published zips.
// The page and tests/playground/ both build it with this module, so the tests boot what a visitor gets.
//
// Two steps prepare Playground for the SpacePress runtime:
// - Install the platform's SQLite Database Integration release over Playground's bundled copy.
//   The driver requires 64-bit integers in PHP, including on WebAssembly.
// - Its PHP has no OpenSSL config file, so openssl_pkey_new() fails and SpacePress's sign-in plugin
//   can't create its signing key on activation. A must-use plugin writes an empty config, before
//   any other plugin loads, on every request (Playground doesn't keep /root between requests).
//
// This module runs in the browser too: no Node APIs.
import type { Output, Request } from "./compiler.ts";

/** tests/fixtures/platform.json's floors (lib/platform.ts reads them). */
export interface Platform {
	php: string;
	sqlite: string;
}

/** One of SpacePress's plugins: a published zip, or the files of the plugin folder by path inside it. */
export type SpacePressPlugin = { slug: string; url: string } | { slug: string; files: Record<string, string> };

export interface BlueprintInput {
	platform: Platform;
	/** Base64 files relative to wp-content/plugins, outside the text-only literal directories. */
	binary?: Record<string, string>;
	/** SpacePress's plugins in activation order: runtime, identity, the app, then admin (spacepress-manifest.json order). */
	spPlugins: SpacePressPlugin[];
	/** WordPress.org plugins from the lock, with their exact versions, dependencies first. */
	wordpressPlugins: { slug: string; version: string }[];
	/** Where the visitor lands. */
	landingPage: string;
	/** PHP run after activation, such as sample data written through the app's REST API. */
	seed?: string;
	/**
	 * Content files a synced collection reads (`sync: "content/posts/*.md"`), as the records
	 * `spacepress compile-sources` writes to `seed/<collection>.json`. They go in before `seed`, through the
	 * runtime's own spacepress-sync seed, the one `wp spacepress seed` runs.
	 */
	syncSeed?: Record<string, unknown>;
	/** Pretty permalinks (`/%postname%/`): TSX pages route on the path, as `/notes/`. */
	prettyPermalinks?: boolean;
}

const openssl = `<?php
// WordPress Playground's PHP has no OpenSSL config file, so openssl_pkey_new() fails. SpacePress's
// sign-in plugin needs it for its signing key. Playground doesn't keep /root between requests.
if (!is_file('/root/install/ssl/openssl.cnf')) {
\t@mkdir('/root/install/ssl', 0777, true);
\t@file_put_contents('/root/install/ssl/openssl.cnf', "[req]\\ndistinguished_name = dn\\n[dn]\\n");
}
`;

type FileTree = { [name: string]: string | FileTree };

/** `a/b.php` → `{ a: { "b.php": … } }`, the shape Playground's literal directories take. */
function tree(files: Record<string, string>): FileTree {
	const root: FileTree = {};
	for (const [file, contents] of Object.entries(files)) {
		const parts = file.split("/");
		let dir = root;
		for (const part of parts.slice(0, -1)) dir = (dir[part] ??= {}) as FileTree;
		dir[parts.at(-1)!] = contents;
	}
	return root;
}

const seedDirectory = "/internal/spacepress-seed";
// Seeds each synced collection from the records the blueprint wrote, as `wp spacepress seed` does. It
// runs as a cron request: a bare wp-load.php request is not one Polylang serves on a site with no
// languages yet, so a localized collection would have no PLL() and SpacePress wouldn't add its languages.
const syncSeedPhp = (directory: string) => `<?php
define('DOING_CRON', true);
require_once '/wordpress/wp-load.php';
\\SpacePress\\Sync\\Seed::run(\\SpacePress\\Wp\\Runtime::plugin() ?? throw new RuntimeException('No SpacePress app is active'), '${directory}');
`;

// Set once, on a site nobody has used yet; the rewrite rules are written for the new structure.
const permalinksPhp = `<?php
require_once '/wordpress/wp-load.php';
global $wp_rewrite;
$wp_rewrite->set_permalink_structure('/%postname%/');
flush_rewrite_rules();
`;

const commerceMu = `<?php
// Keep WooCommerce in legacy order storage mode and skip auto-created pages in Playground.
add_filter('woocommerce_create_pages', '__return_empty_array', PHP_INT_MAX);
add_filter('woocommerce_enable_hpos_by_default_for_new_shops', '__return_false', PHP_INT_MAX);
`;

export function blueprint({ platform, spPlugins, binary = {}, wordpressPlugins, landingPage, seed, syncSeed = {}, prettyPermalinks = false }: BlueprintInput) {
	const wordpressOrg = (slug: string, version: string) => ({ resource: "url", url: `https://downloads.wordpress.org/plugin/${slug}.${version}.zip` });
	const hasWoo = wordpressPlugins.some(({ slug }) => slug === "woocommerce");
	const assets = Object.entries(binary).map(([file, bytes]) => ({
		step: "writeFile",
		path: `/wordpress/wp-content/plugins/${file}`,
		data: { resource: "url", url: `data:application/octet-stream;base64,${bytes}`, caption: `Installing ${file}` },
	}));
	const directories = new Set(assets.map(({ path }) => path.slice(0, path.lastIndexOf("/"))));
	return {
		$schema: "https://playground.wordpress.net/blueprint-schema.json",
		meta: { title: "SpacePress example", author: "SpacePress" },
		// "latest" is WordPress's current release, at or above SpacePress's floor (tests/fixtures/platform.json).
		preferredVersions: { php: platform.php, wp: "latest" },
		features: { networking: true },
		login: true,
		landingPage,
		steps: [
			{ step: "unzip", zipFile: wordpressOrg("sqlite-database-integration", platform.sqlite), extractToPath: "/internal/shared" },
			{ step: "writeFile", path: "/wordpress/wp-content/mu-plugins/spacepress-playground-openssl.php", data: openssl },
			...(hasWoo ? [{ step: "writeFile", path: "/wordpress/wp-content/mu-plugins/spacepress-commerce.php", data: commerceMu }] : []),
			...wordpressPlugins.map(({ slug, version }) => ({ step: "installPlugin", pluginData: wordpressOrg(slug, version) })),
			// installPlugin activates each one as it goes, so the order is the activation order.
			...spPlugins.map((plugin) => ({
				step: "installPlugin",
				pluginData: "url" in plugin
					? { resource: "url", url: plugin.url }
					: { resource: "literal:directory", name: plugin.slug, files: tree(plugin.files) },
			})),
			...Array.from(directories, (path) => ({ step: "mkdir", path })),
			...assets,
			...(prettyPermalinks ? [{ step: "runPHP", code: permalinksPhp }] : []),
			...(Object.keys(syncSeed).length ? [{ step: "mkdir", path: seedDirectory }] : []),
			...Object.entries(syncSeed).map(([collection, records]) => ({ step: "writeFile", path: `${seedDirectory}/${collection}.json`, data: JSON.stringify(records) })),
			...(Object.keys(syncSeed).length ? [{ step: "runPHP", code: syncSeedPhp(seedDirectory) }] : []),
			...(seed ? [{ step: "runPHP", code: seed }] : []),
		],
	};
}

export type Blueprint = ReturnType<typeof blueprint>;

/** SpacePress's plugins that are the same for every app (src/emit.rs `runtime_tree`): one published zip each. */
export const sharedPlugins = ["spacepress-runtime", "spacepress-identity", "spacepress-admin"] as const;

/** Where the site publishes those zips, below its address: `playground-plugins/<slug>.zip`. */
export const sharedZip = (site: string, slug: string) => `${site.replace(/\/$/, "")}/playground-plugins/${slug}.zip`;

/** What the page knows about a committed example to run an edited copy of it (pages/playground.astro). */
export interface ExampleRun {
	/** The WordPress.org plugins in the example's committed lock. */
	lock: { slug: string; version: string }[];
	landing: string;
	seed?: string;
	/** `schema.php` of the example as committed: the seed runs only against that schema. */
	schemaPhp: string;
	ledger: Ledger;
	/** The synced collections' content rows (BlueprintInput `syncSeed`), for the committed schema. */
	syncSeed: Record<string, unknown>;
	/** The example has `sp/app/` pages: they route on the path, so the site needs pretty permalinks. */
	appPages: boolean;
}

export type EditedRun = { blueprint: Blueprint; seeded: boolean } | { refused: string };

/**
 * The blueprint for a config as the playground compiled it. The app plugin is the compiler's
 * `appPlugin`, the same files `spacepress build` packs into `spacepress-app-<name>.zip`; the other SpacePress plugins
 * don't depend on the config, so they come from the site's published zips. WordPress.org plugins
 * come from the example's lock, at the versions it pins: a config that needs any other plugin or
 * version is refused, since Playground would install something no build here has checked.
 *
 * The example's seed writes sample data through the app's REST API for the committed schema, so it
 * runs only while the schema is unchanged. The same goes for the synced content rows. A project that
 * ships its seed (`seed: true` or a store) still gets its content files, which the compiler checked
 * against the edited schema: the app plugin carries them, as `spacepress build` packs them, and
 * the runtime installs them by uid. `sp/app/` pages are in the app plugin the compiler returned, so an edited
 * page runs as edited. The landing page stays the example's unless the edit took away the post type
 * it lists; then it is WordPress's plugin screen.
 */
export function editedBlueprint({ output, example, site, platform }: { output: Output; example: ExampleRun; site: string; platform: Platform }): EditedRun {
	const locked = new Map(example.lock.map(({ slug, version }) => [slug, version]));
	const missing = output.wordpressPlugins.filter(({ slug, version }) => locked.get(slug) !== version);
	if (missing.length > 0) {
		const names = missing.map(({ slug, version }) => `${slug} ${version}`).join(", ");
		return { refused: `This config needs ${names}, which this example's WordPress doesn't install, so it can't run in WordPress here. \`spacepress build\` installs it when you build the app yourself.` };
	}
	const app = output.spPlugins.find((slug) => !(sharedPlugins as readonly string[]).includes(slug));
	if (!app) throw new Error("the compiler returned no app plugin");
	const prefix = `${app}/`;
	const files = Object.fromEntries(Object.entries(output.appPlugin).filter(([file]) => file.startsWith(prefix)).map(([file, text]) => [file.slice(prefix.length), text]));
	const unchanged = output.schemaPhp === example.schemaPhp;
	const spPlugins: SpacePressPlugin[] = output.spPlugins.map((slug) => (slug === app ? { slug, files } : { slug, url: sharedZip(site, slug) }));
	const landingOpens = unchanged || opens(example.landing, output.schemaPhp);
	return {
		seeded: unchanged && example.seed !== undefined,
		blueprint: blueprint({
			platform,
			spPlugins,
			binary: output.appPluginBinary,
			wordpressPlugins: output.wordpressPlugins,
			landingPage: landingOpens ? example.landing : "/wp-admin/plugins.php",
			seed: unchanged ? example.seed : undefined,
			syncSeed: unchanged ? example.syncSeed : {},
			prettyPermalinks: example.appPages,
		}),
	};
}

/** Whether the post type a wp-admin landing page lists is still in this schema. */
function opens(landing: string, schemaPhp: string): boolean {
	const postType = /[?&]post_type=([\w-]+)/.exec(landing)?.[1];
	return postType === undefined || schemaPhp.includes(`'postType' => '${postType}'`);
}

/** Playground with the blueprint in the URL fragment, encoded once, as Playground's docs recommend. */
export const playgroundUrl = (print: Blueprint) => `https://playground.wordpress.net/#${encodeURIComponent(JSON.stringify(print))}`;

/**
 * What an example has on disk beside its sources that `spacepress build` puts in the app plugin: the
 * migration history (`sp/_generated/migrations/`, with `ops.json` and `migration.sql` per entry)
 * and the project's `public/` files by path below it.
 */
export interface Ledger {
	files: Record<string, string>;
	public: Record<string, string>;
	binary?: Record<string, string>;
}

/** Migration files by project-relative path, as read by the compiler. */
export const migrationInputs = (files: Iterable<[string, string]>) =>
	Object.fromEntries(Array.from(files, ([file, text]) => [`sp/_generated/migrations/${file}`, text]));

/**
 * The compile request for running sources in WordPress: the ledger goes along, so the compiler
 * writes new migrations after the existing ones and the app plugin carries all of them, as
 * `spacepress build` does in the example's folder. The project's `public/` goes along too, since the app
 * plugin carries it. `files` uses the names the compiler reads.
 */
export function runRequest(name: string, files: Record<string, string>, ledger: Ledger): Request {
	const publicFiles = Object.fromEntries(Object.entries(ledger.public).map(([file, text]) => [`public/${file}`, text]));
	return { name, binary: ledger.binary, files: { ...files, ...publicFiles, ...migrationInputs(Object.entries(ledger.files)) } };
}
