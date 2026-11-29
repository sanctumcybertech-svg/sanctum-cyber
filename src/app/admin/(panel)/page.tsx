import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { Award, Inbox, MessageSquare, ShieldAlert } from "lucide-react";
import { getDb, schema } from "@/lib/db";
import { requireStaff } from "@/lib/auth/session";
import { formatDateTime } from "@/lib/format";
import { AdminHeader, EmptyState, Panel, StatusBadge, td, th } from "@/components/admin/ui";

export const metadata = { title: "Dashboard" };

export default async function AdminDashboard({ searchParams }: PageProps<"/admin">) {
  const user = await requireStaff();
  const { error } = await searchParams;
  const db = getDb();

  const [[enqTotal], [enqNew], [msgNew], [certValid], recent] = await Promise.all([
    db.select({ n: count() }).from(schema.enquiries),
    db.select({ n: count() }).from(schema.enquiries).where(eq(schema.enquiries.status, "new")),
    db.select({ n: count() }).from(schema.contactMessages).where(eq(schema.contactMessages.status, "new")),
    db.select({ n: count() }).from(schema.certificates).where(eq(schema.certificates.status, "valid")),
    db
      .select({ id: schema.enquiries.id, fullName: schema.enquiries.fullName, interestedCourse: schema.enquiries.interestedCourse, status: schema.enquiries.status, createdAt: schema.enquiries.createdAt })
      .from(schema.enquiries)
      .orderBy(desc(schema.enquiries.createdAt))
      .limit(6),
  ]);

  const stats = [
    { label: "Total enquiries", value: enqTotal.n, icon: Inbox, href: "/admin/enquiries" },
    { label: "New enquiries", value: enqNew.n, icon: Inbox, href: "/admin/enquiries?status=new" },
    { label: "New messages", value: msgNew.n, icon: MessageSquare, href: "/admin/messages" },
    { label: "Valid certificates", value: certValid.n, icon: Award, href: "/admin/certificates" },
  ];

  return (
    <>
      <AdminHeader title={`Welcome, ${user.name.split(" ")[0]}`} description="Overview of enquiries, messages and certificates." />
      {error === "forbidden" && (
        <div role="alert" className="mb-6 flex items-center gap-2 rounded-lg border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
          <ShieldAlert className="h-4 w-4" /> That action requires an administrator account.
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link key={label} href={href} className="glass rounded-2xl p-5 transition hover:border-cyan/40">
            <Icon className="h-5 w-5 text-cyan" />
            <p className="mt-4 font-display text-3xl font-bold text-white">{value}</p>
            <p className="text-sm text-silver/70">{label}</p>
          </Link>
        ))}
      </div>

      <Panel className="mt-8 overflow-hidden">
        <div className="flex items-center justify-between border-b border-silver/10 px-4 py-3">
          <h2 className="font-display font-semibold text-white">Latest enquiries</h2>
          <Link href="/admin/enquiries" className="text-sm text-cyan hover:underline">
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <EmptyState>No enquiries yet.</EmptyState>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem]">
              <thead>
                <tr>
                  <th className={th}>Name</th>
                  <th className={th}>Course</th>
                  <th className={th}>Status</th>
                  <th className={th}>Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-silver/5">
                {recent.map((r) => (
                  <tr key={r.id}>
                    <td className={`${td} font-medium text-white`}>{r.fullName}</td>
                    <td className={td}>{r.interestedCourse}</td>
                    <td className={td}><StatusBadge status={r.status} /></td>
                    <td className={`${td} text-silver-dim`}>{formatDateTime(r.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  );
}
