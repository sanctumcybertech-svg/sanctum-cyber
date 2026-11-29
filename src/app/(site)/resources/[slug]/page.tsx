import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { Pill } from "@/components/ui/Card";
import { articles, getArticle } from "@/content/articles";
import { siteConfig } from "@/content/site";
import { formatDate } from "@/lib/format";
import { JsonLd } from "@/lib/seo";
import type { Metadata } from "next";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/resources/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.excerpt, publishedTime: a.publishedAt, authors: [a.author], url: `/resources/${a.slug}` },
    twitter: { card: "summary_large_image", title: a.title, description: a.excerpt },
  };
}

export default async function ArticlePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = articles
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({ a, score: (a.category === article.category ? 3 : 0) + a.tags.filter((t) => article.tags.includes(t)).length }))
    .sort((x, y) => y.score - x.score)
    .slice(0, 3)
    .map((x) => x.a);

  return (
    <article className="pb-24 pt-36 sm:pt-44">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          author: { "@type": "Organization", name: article.author },
          publisher: { "@type": "Organization", name: siteConfig.name },
          mainEntityOfPage: `${siteConfig.url}/resources/${article.slug}`,
        }}
      />
      <div className="container-site max-w-3xl">
        <Link href="/resources" className="inline-flex items-center gap-2 text-sm text-silver hover:text-cyan">
          <ArrowLeft className="h-4 w-4" /> All resources
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Pill>{article.category}</Pill>
          <span className="flex items-center gap-1 font-mono text-xs text-silver-dim">
            <Clock className="h-3.5 w-3.5" /> {article.readingMinutes} min read
          </span>
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">{article.title}</h1>
        <p className="mt-5 text-sm text-silver-dim">
          By <span className="text-silver">{article.author}</span> · <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </p>
        <div className="my-10 h-px bg-gradient-to-r from-cyan/50 via-silver/10 to-transparent" />
        {/* Trusted, first-party HTML from src/content/articles.ts */}
        <div className="prose-cyber text-silver/90" dangerouslySetInnerHTML={{ __html: article.html }} />

        {article.tags.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-2">
            {article.tags.map((t) => (
              <li key={t} className="rounded-full border border-silver/15 px-3 py-1 font-mono text-xs text-silver/70">
                #{t}
              </li>
            ))}
          </ul>
        )}
      </div>

      {related.length > 0 && (
        <div className="container-site mt-20 max-w-5xl">
          <h2 className="mb-6 font-display text-2xl font-bold text-white">Related articles</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/resources/${r.slug}`} className="glass block h-full rounded-2xl p-5 transition hover:border-cyan/40">
                  <Pill>{r.category}</Pill>
                  <h3 className="mt-3 font-display font-semibold text-white">{r.title}</h3>
                  <p className="mt-2 text-sm text-silver/70">{r.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
