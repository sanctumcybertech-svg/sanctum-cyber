import { and, count, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { Download, Search } from "lucide-react";
import { getDb, schema } from "@/lib/db";
import { requireStaff } from "@/lib/auth/session";
import { formatDateTime } from "@/lib/format";
import { deleteEnquiryAction } from "@/app/admin/actions";
import { AdminHeader, EmptyState, Pagination, Panel, StatusBadge } from "@/components/admin/ui";
import { EnquiryEditor } from "@/components/admin/EnquiryEditor";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { inputClass } from "@/components/forms/Fields";

export const metadata = { title: "Enquiries" };

const PAGE_SIZE = 20;
const STATUSES = ["new", "contacted", "enrolled", "closed", "spam"] as const;
type Status = (typeof STATUSES)[number];

const escapeLike = (s: string) => s.replace(/[\\%_]/g, (c) => `\\${c}`);

export default async function EnquiriesPage({ searchParams }: PageProps<"/admin/enquiries">) {
  const user = await requireStaff();
  const sp = await searchParams;
  const status = STATUSES.includes(sp.status as Status) ? (sp.status as Status) : undefined;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const page = Math.max(1, Number(sp.page) || 1);

  const filters: SQL[] = [];
  if (status) filters.push(eq(schema.enquiries.status, status));
  if (q) {
    const pattern = `%${escapeLike(q)}%`;
    filters.push(or(ilike(schema.enquiries.fullName, pattern), ilike(schema.enquiries.email, pattern), ilike(schema.enquiries.mobile, pattern))!);
  }
  const where = filters.length ? and(...filters) : undefined;

  const db = getDb();
  const [[{ n: total }], rows] = await Promise.all([
    db.select({ n: count() }).from(schema.enquiries).where(where),
    db.select().from(schema.enquiries).where(where).orderBy(desc(schema.enquiries.createdAt)).limit(PAGE_SIZE).offset((page - 1) * PAGE_SIZE),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const qs = (p: Record<string, string | number | undefined>) => {
    const u = new URLSearchParams();
    const merged = { status, q: q || undefined, ...p };
    Object.entries(merged).forEach(([k, v]) => v !== undefined && v !== "" && u.set(k, String(v)));
    const s = u.toString();
    return s ? `?${s}` : "";
  };

  return (
    <>
      <AdminHeader
        title="Student enquiries"
        description={`${total} enquir${total === 1 ? "y" : "ies"}${status ? ` with status “${status}”` : ""}`}
        actions={
          <a href={`/admin/enquiries/export${qs({})}`} className="inline-flex items-center gap-2 rounded-lg border border-silver/15 px-4 py-2 text-sm text-silver hover:border-cyan/40 hover:text-cyan">
            <Download className="h-4 w-4" /> Export CSV
          </a>
        }
      />

      <form className="mb-4 flex flex-col gap-3 sm:flex-row" role="search">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-silver-dim" />
          <input name="q" defaultValue={q} placeholder="Search name, email or mobile" aria-label="Search enquiries" className={`${inputClass} pl-9`} />
        </div>
        <select name="status" defaultValue={status ?? ""} aria-label="Filter by status" className={`${inputClass} sm:w-44`}>
          <option value="" className="bg-navy-900">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s} className="bg-navy-900 capitalize">{s}</option>
          ))}
        </select>
        <button className="rounded-lg bg-gradient-to-r from-electric to-cyan px-5 py-3 text-sm font-semibold text-white">Filter</button>
      </form>

      <Panel className="overflow-hidden">
        {rows.length === 0 ? (
          <EmptyState>No enquiries match these filters.</EmptyState>
        ) : (
          <ul className="divide-y divide-silver/10">
            {rows.map((e) => (
              <li key={e.id}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-1 px-4 py-4 hover:bg-white/[0.02] sm:flex-nowrap">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-white">{e.fullName}</span>
                      <span className="block truncate text-xs text-silver-dim">{e.email} · {e.mobile}</span>
                    </span>
                    <span className="hidden max-w-xs truncate text-sm text-silver/80 md:block">{e.interestedCourse}</span>
                    <StatusBadge status={e.status} />
                    <span className="text-xs text-silver-dim">{formatDateTime(e.createdAt)}</span>
                  </summary>
                  <div className="space-y-5 border-t border-silver/10 bg-navy-950/40 px-4 py-5">
                    <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
                      {[
                        ["Email", <a key="e" href={`mailto:${e.email}`} className="text-cyan hover:underline">{e.email}</a>],
                        ["Mobile", <a key="m" href={`tel:${e.mobile}`} className="text-cyan hover:underline">{e.mobile}</a>],
                        ["Education / qualification", e.qualification],
                        ["Employment status", e.employmentStatus],
                        ["Interested course", e.interestedCourse],
                        ["Preferred learning mode", e.learningMode],
                      ].map(([label, value]) => (
                        <div key={String(label)}>
                          <dt className="text-xs uppercase tracking-wider text-silver-dim">{label}</dt>
                          <dd className="mt-1 break-words text-white">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    {e.message && (
                      <div>
                        <p className="text-xs uppercase tracking-wider text-silver-dim">Message</p>
                        <p className="mt-1 whitespace-pre-wrap text-sm text-white">{e.message}</p>
                      </div>
                    )}
                    <EnquiryEditor id={e.id} status={e.status} notes={e.adminNotes} />
                    {user.role === "admin" && (
                      <form action={deleteEnquiryAction} className="text-right">
                        <input type="hidden" name="id" value={e.id} />
                        <ConfirmButton message={`Permanently delete the enquiry from ${e.fullName}? This cannot be undone.`} className="text-xs text-rose-300/80 hover:text-rose-300">Delete permanently</ConfirmButton>
                      </form>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        )}
        <Pagination page={page} totalPages={totalPages} makeHref={(p) => `/admin/enquiries${qs({ page: p })}`} />
      </Panel>
    </>
  );
}
