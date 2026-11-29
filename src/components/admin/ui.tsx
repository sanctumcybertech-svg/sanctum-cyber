import type { ReactNode } from "react";

export function AdminHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-silver/70">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`glass rounded-2xl ${className}`}>{children}</div>;
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="px-6 py-16 text-center text-sm text-silver/60">{children}</div>;
}

export const th = "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-silver-dim";
export const td = "px-4 py-3 align-top text-sm";

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    new: "border-cyan/30 bg-cyan/10 text-cyan",
    contacted: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    enrolled: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    closed: "border-silver/20 bg-silver/5 text-silver",
    spam: "border-rose-400/30 bg-rose-400/10 text-rose-300",
    read: "border-silver/20 bg-silver/5 text-silver",
    archived: "border-silver/10 bg-transparent text-silver-dim",
    valid: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    revoked: "border-rose-400/30 bg-rose-400/10 text-rose-300",
  };
  return <span className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-medium capitalize ${map[status] ?? map.closed}`}>{status}</span>;
}

export function Pagination({ page, totalPages, makeHref }: { page: number; totalPages: number; makeHref: (p: number) => string }) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between border-t border-silver/10 px-4 py-3 text-sm">
      <span className="text-silver-dim">
        Page {page} of {totalPages}
      </span>
      <div className="flex gap-2">
        {page > 1 && (
          <a href={makeHref(page - 1)} className="rounded-lg border border-silver/15 px-3 py-1.5 text-silver hover:text-cyan">
            Previous
          </a>
        )}
        {page < totalPages && (
          <a href={makeHref(page + 1)} className="rounded-lg border border-silver/15 px-3 py-1.5 text-silver hover:text-cyan">
            Next
          </a>
        )}
      </div>
    </div>
  );
}
