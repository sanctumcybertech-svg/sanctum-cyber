import type { ReactNode } from "react";

export function Card({ children, className = "", hover = true }: { children: ReactNode; className?: string; hover?: boolean }) {
  return (
    <div
      className={`glass relative h-full overflow-hidden rounded-2xl p-6 ${
        hover ? "transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-[0_10px_40px_-12px_rgb(32_188_235/0.35)]" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function IconBadge({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan/30 bg-gradient-to-br from-electric/25 to-cyan/10 text-cyan shadow-[0_0_20px_-6px_rgb(32_188_235/0.6)]">
      {children}
    </div>
  );
}

export function Pill({ children, tone = "cyan" }: { children: ReactNode; tone?: "cyan" | "silver" | "amber" | "green" | "red" }) {
  const tones = {
    cyan: "border-cyan/30 bg-cyan/10 text-cyan",
    silver: "border-silver/20 bg-silver/5 text-silver",
    amber: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    green: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    red: "border-rose-400/30 bg-rose-400/10 text-rose-300",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>
  );
}
