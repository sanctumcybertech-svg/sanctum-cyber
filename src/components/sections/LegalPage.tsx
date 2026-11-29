import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={`Last updated: ${updated}`} />
      <div className="container-site max-w-3xl py-16">
        <div className="mb-10 rounded-xl border border-amber-300/30 bg-amber-300/5 p-4 text-sm text-amber-100/90">
          This is a starting template. Review it with a qualified legal advisor and complete the bracketed details before
          relying on it.
        </div>
        <div className="prose-cyber text-silver/85">{children}</div>
      </div>
    </>
  );
}
