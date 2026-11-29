import { desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { getSessionUser } from "@/lib/auth/session";
import { audit } from "@/lib/audit";

const STATUSES = ["new", "contacted", "enrolled", "closed", "spam"] as const;

/** Neutralise spreadsheet formula injection and quote for CSV. */
function cell(v: unknown) {
  let s = v == null ? "" : v instanceof Date ? v.toISOString() : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user || (user.role !== "admin" && user.role !== "staff")) return new Response("Unauthorized", { status: 401 });

  const status = new URL(req.url).searchParams.get("status");
  const where = STATUSES.includes(status as (typeof STATUSES)[number]) ? eq(schema.enquiries.status, status as (typeof STATUSES)[number]) : undefined;
  const rows = await getDb().select().from(schema.enquiries).where(where).orderBy(desc(schema.enquiries.createdAt));

  const header = ["Received", "Full name", "Email", "Mobile", "Qualification", "Employment", "Course", "Mode", "Status", "Message", "Notes"];
  const lines = rows.map((r) =>
    [r.createdAt, r.fullName, r.email, r.mobile, r.qualification, r.employmentStatus, r.interestedCourse, r.learningMode, r.status, r.message, r.adminNotes].map(cell).join(","),
  );
  await audit(user.id, "enquiries_exported", "enquiry", undefined, `${rows.length} rows`);

  return new Response([header.map(cell).join(","), ...lines].join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="sanctum-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
