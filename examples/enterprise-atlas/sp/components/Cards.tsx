import { Link } from "spacepress/app";

export function MetricCard({ label, valueText, delta }: { label: string; valueText: string; delta: string }) {
  return (
    <div className="atlas-card" data-metric="true">
      <div className="atlas-meta">{label}</div>
      <h3>{valueText}</h3>
      <span className="atlas-badge">{delta}</span>
    </div>
  );
}

export function ArticleCard({ article }: { article: { slug: string; title: string; summary?: string | null; readingMinutes: number } }) {
  return (
    <article className="atlas-card">
      <h3><Link href={`/articles/${article.slug}`}>{article.title}</Link></h3>
      {article.summary ? <p className="atlas-meta">{article.summary}</p> : null}
      <div className="atlas-meta">{article.readingMinutes} min read</div>
    </article>
  );
}

export function ProductCard({ product }: { product: { slug: string; name: string; tagline?: string | null; priceCents: number; downloads: number } }) {
  const dollars = Math.floor(product.priceCents / 100);
  return (
    <article className="atlas-card">
      <h3><Link href={`/marketplace/${product.slug}`}>{product.name}</Link></h3>
      {product.tagline ? <p className="atlas-meta">{product.tagline}</p> : null}
      <div className="atlas-meta">${dollars}/mo · {product.downloads} installs</div>
    </article>
  );
}

export function DocCard({ doc }: { doc: { slug: string; title: string; section: string; summary?: string | null; apiVersion: string } }) {
  return (
    <article className="atlas-card">
      <span className="atlas-badge">{doc.section} · {doc.apiVersion}</span>
      <h3><Link href={`/docs/${doc.slug}`}>{doc.title}</Link></h3>
      {doc.summary ? <p className="atlas-meta">{doc.summary}</p> : null}
    </article>
  );
}

export function CaseStudyCard({ study }: { study: { slug: string; company: string; industry: string; headlineMetric: string; summary?: string | null } }) {
  return (
    <article className="atlas-card">
      <span className="atlas-badge">{study.industry}</span>
      <h3><Link href={`/customers/${study.slug}`}>{study.company}</Link></h3>
      <p><strong>{study.headlineMetric}</strong></p>
      {study.summary ? <p className="atlas-meta">{study.summary}</p> : null}
    </article>
  );
}

export function EventCard({ event }: { event: { slug: string; title: string; location: string; startsOn: string; capacity: number } }) {
  return (
    <article className="atlas-card">
      <span className="atlas-badge">{event.startsOn}</span>
      <h3><Link href={`/events/${event.slug}`}>{event.title}</Link></h3>
      <div className="atlas-meta">{event.location} · {event.capacity} seats</div>
    </article>
  );
}

export function GuideCard({ guide }: { guide: { slug: string; title: string; difficulty: string; durationMinutes: number; summary?: string | null } }) {
  return (
    <article className="atlas-card">
      <span className="atlas-badge">{guide.difficulty} · {guide.durationMinutes}m</span>
      <h3><Link href={`/guides/${guide.slug}`}>{guide.title}</Link></h3>
      {guide.summary ? <p className="atlas-meta">{guide.summary}</p> : null}
    </article>
  );
}

export function ChangelogCard({ entry }: { entry: { slug: string; version: string; title: string; releaseDate: string; breaking: boolean; summary?: string | null } }) {
  return (
    <article className="atlas-card">
      <span className="atlas-badge">{entry.version} · {entry.releaseDate}{entry.breaking ? " · Breaking" : ""}</span>
      <h3><Link href={`/changelog/${entry.slug}`}>{entry.title}</Link></h3>
      {entry.summary ? <p className="atlas-meta">{entry.summary}</p> : null}
    </article>
  );
}
