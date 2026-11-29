import Link from "next/link";
import { count, desc, ilike, or } from "drizzle-orm";
import { Search } from "lucide-react";
import { getDb, schema } from "@/lib/db";
import { requireStaff } from "@/lib/auth/session";
import { formatDate } from "@/lib/format";
import { flagshipCourse } from "@/content/courses";
import { AdminHeader, EmptyState, Pagination, Panel, StatusBadge, td, th } from "@/components/admin/ui";
import { IssueCertificateForm } from "@/components/admin/IssueCertificateForm";
import { inputClass } from "@/components/forms/Fields";

export const metadata = { title: "Certificates" };
const PAGE_SIZE = 25;
const escapeLike = (s: string) => s.replace(/[\\%_]/g, (c) => `\\${c}`);

export default async function CertificatesAdminPage({ searchParams }: PageProps<"/admin/certificates">) {
  const user = await requireStaff();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const page = Math.max(1, Number(sp.page) || 1);
  const where = q
    ? or(ilike(schema.certificates.certificateId, `%${escapeLike(q)}%`), ilike(schema.certificates.studentName, `%${escapeLike(q)}%`))
    : undefined;

  const db = getDb();
  const [[{ n: total }], rows] = await Promise.all([
    db.select({ n: count() }).from(schema.certificates).where(where),
    db.select().from(schema.certificates).where(where).orderBy(desc(schema.certificates.createdAt)).limit(PAGE_SIZE).offset((page - 1) * PAGE_SIZE),
  ]);

  return (
    <>
      <AdminHeader title="Certificates" description="Issue, view, verify and revoke Sanctum Cyber certificates." />

      {user.role === "admin" ? (
        <Panel className="mb-8 p-6">
          <h2 className="mb-5 font-display text-lg font-semibold text-white">Issue a new certificate</h2>
          <IssueCertificateForm defaultCourse={flagshipCourse.title} />
        </Panel>
      ) : (
        <p className="mb-8 text-sm text-silver/70">Only administrators can issue or revoke certificates.</p>
      )}

      <form className="mb-4 flex gap-3" role="search">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-silver-dim" />
          <input name="q" defaultValue={q} placeholder="Search by certificate ID or student name" aria-label="Search certificates" className={`${inputClass} pl-9`} />
        </div>
        <button className="rounded-lg bg-gradient-to-r from-electric to-cyan px-5 text-sm font-semibold text-white">Search</button>
      </form>

      <Panel className="overflow-hidden">
        {rows.length === 0 ? (
          <EmptyState>{q ? "No certificates match your search." : "No certificates issued yet."}</EmptyState>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[42rem]">
              <thead>
                <tr>
                  <th className={th}>Certificate ID</th>
                  <th className={th}>Student</th>
                  <th className={th}>Course</th>
                  <th className={th}>Issued</th>
                  <th className={th}>Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-silver/5">
                {rows.map((c) => (
                  <tr key={c.id} className="hover:bg-white/[0.02]">
                    <td className={td}>
                      <Link href={`/admin/certificates/${c.id}`} className="font-mono text-cyan hover:underline">
                        {c.certificateId}
                      </Link>
                    </td>
                    <td className={`${td} text-white`}>{c.studentName}</td>
                    <td className={td}>{c.courseName}</td>
                    <td className={`${td} text-silver-dim`}>{formatDate(c.issueDate)}</td>
                    <td className={td}><StatusBadge status={c.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination page={page} totalPages={Math.max(1, Math.ceil(total / PAGE_SIZE))} makeHref={(p) => `/admin/certificates?page=${p}${q ? `&q=${encodeURIComponent(q)}` : ""}`} />
      </Panel>
    </>
  );
}
