"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Article } from "@/content/articles";
import { Pill } from "@/components/ui/Card";
import { formatDate } from "@/lib/format";

type Listing = Omit<Article, "html">;

export function ArticleBrowser({ articles, categories }: { articles: Listing[]; categories: readonly string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== "All" && a.category !== category) return false;
      if (!q) return true;
      return [a.title, a.excerpt, a.category, ...a.tags].some((s) => s.toLowerCase().includes(q));
    });
  }, [articles, query, category]);

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    articles.forEach((a) => m.set(a.category, (m.get(a.category) ?? 0) + 1));
    return m;
  }, [articles]);

  return (
    <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
      <aside>
        <label htmlFor="article-search" className="sr-only">
          Search articles
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-silver-dim" />
          <input
            id="article-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="w-full rounded-lg border border-silver/15 bg-navy-900/70 py-2.5 pl-9 pr-9 text-sm text-white placeholder:text-silver-dim focus:border-cyan/60 focus:outline-none focus:ring-2 focus:ring-cyan/20"
          />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-silver-dim hover:text-white">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <h2 className="mb-3 mt-8 font-mono text-xs uppercase tracking-[0.2em] text-silver-dim">Categories</h2>
        <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          {["All", ...categories].map((c) => {
            const active = c === category;
            const n = c === "All" ? articles.length : counts.get(c) ?? 0;
            return (
              <li key={c}>
                <button
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={active}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition ${
                    active ? "bg-cyan/10 text-cyan" : "text-silver/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {c}
                  <span className="font-mono text-xs opacity-60">{n}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <div>
        <p className="mb-6 text-sm text-silver-dim" aria-live="polite">
          {filtered.length} article{filtered.length === 1 ? "" : "s"}
        </p>
        {filtered.length === 0 ? (
          <div className="glass rounded-2xl p-10 text-center text-silver/70">
            No articles match your filters yet. New content is added regularly.
          </div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {filtered.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/resources/${a.slug}`}
                  className="glass group flex h-full flex-col rounded-2xl p-6 transition hover:-translate-y-1 hover:border-cyan/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Pill>{a.category}</Pill>
                    <span className="font-mono text-xs text-silver-dim">{a.readingMinutes} min read</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white group-hover:text-cyan">{a.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-silver/75">{a.excerpt}</p>
                  <p className="mt-5 text-xs text-silver-dim">
                    {a.author} · <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
