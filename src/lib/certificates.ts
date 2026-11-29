import "server-only";
import { like, sql } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";

/** Next sequential ID for a course code and year, e.g. SC-SOC-2026-0008. */
export async function nextCertificateId(courseCode: string, year: number) {
  const prefix = `SC-${courseCode}-${year}-`;
  const [row] = await getDb()
    .select({ maxSeq: sql<number | null>`max(cast(substring(${schema.certificates.certificateId} from ${prefix.length + 1}) as integer))` })
    .from(schema.certificates)
    .where(like(schema.certificates.certificateId, `${prefix}%`));
  const next = (row?.maxSeq ?? 0) + 1;
  return `${prefix}${String(next).padStart(4, "0")}`;
}
