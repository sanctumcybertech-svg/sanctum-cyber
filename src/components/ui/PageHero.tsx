import type { ReactNode } from "react";

/** Header band used at the top of every inner page. */
export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: ReactNode; description?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-silver/10 pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-electric/20 blur-[120px]" />
      <div className="container-site relative">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-cyan">{eyebrow}</p>
        <h1 className="max-w-4xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h1>
        {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-silver/80">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
