import { count, desc, eq, ne } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { requireStaff } from "@/lib/auth/session";
import { formatDateTime } from "@/lib/format";
import { setMessageStatusAction } from "@/app/admin/actions";
import { AdminHeader, EmptyState, Pagination, Panel, StatusBadge } from "@/components/admin/ui";

export const metadata = { title: "Messages" };
const PAGE_SIZE = 20;

export default async function MessagesPage({ searchParams }: PageProps<"/admin/messages">) {
  await requireStaff();
  const sp = await searchParams;
  const showArchived = sp.archived === "1";
  const page = Math.max(1, Number(sp.page) || 1);
  const where = showArchived ? eq(schema.contactMessages.status, "archived") : ne(schema.contactMessages.status, "archived");

  const db = getDb();
  const [[{ n: total }], rows] = await Promise.all([
    db.select({ n: count() }).from(schema.contactMessages).where(where),
    db.select().from(schema.contactMessages).where(where).orderBy(desc(schema.contactMessages.createdAt)).limit(PAGE_SIZE).offset((page - 1) * PAGE_SIZE),
  ]);

  return (
    <>
      <AdminHeader
        title="Contact messages"
        description={`${total} ${showArchived ? "archived" : "active"} message${total === 1 ? "" : "s"}`}
        actions={
          <a href={showArchived ? "/admin/messages" : "/admin/messages?archived=1"} className="rounded-lg border border-silver/15 px-4 py-2 text-sm text-silver hover:text-cyan">
            {showArchived ? "Show active" : "Show archived"}
          </a>
        }
      />
      <Panel className="overflow-hidden">
        {rows.length === 0 ? (
          <EmptyState>No messages.</EmptyState>
        ) : (
          <ul className="divide-y divide-silver/10">
            {rows.map((m) => (
              <li key={m.id} className="px-4 py-5">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-medium text-white">{m.subject}</p>
                  <StatusBadge status={m.status} />
                  <span className="ml-auto text-xs text-silver-dim">{formatDateTime(m.createdAt)}</span>
                </div>
                <p className="mt-1 text-sm text-silver/80">
                  {m.name} · <a href={`mailto:${m.email}`} className="text-cyan hover:underline">{m.email}</a>
                </p>
                <p className="mt-3 whitespace-pre-wrap text-sm text-silver/90">{m.message}</p>
                <div className="mt-4 flex gap-3">
                  {(["new", "read", "archived"] as const)
                    .filter((s) => s !== m.status)
                    .map((s) => (
                      <form key={s} action={setMessageStatusAction}>
                        <input type="hidden" name="id" value={m.id} />
                        <input type="hidden" name="status" value={s} />
                        <button className="rounded-md border border-silver/15 px-3 py-1 text-xs capitalize text-silver hover:border-cyan/40 hover:text-cyan">
                          Mark {s}
                        </button>
                      </form>
                    ))}
                </div>
              </li>
            ))}
          </ul>
        )}
        <Pagination page={page} totalPages={Math.max(1, Math.ceil(total / PAGE_SIZE))} makeHref={(p) => `/admin/messages?page=${p}${showArchived ? "&archived=1" : ""}`} />
      </Panel>
    </>
  );
}
