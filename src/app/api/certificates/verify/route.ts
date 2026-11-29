import { eq } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { apiError, json } from "@/lib/api";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { certificateIdSchema } from "@/lib/validation";

/**
 * Public certificate verification.
 * Returns only the fields needed to confirm authenticity, never email or internal IDs.
 * Rate-limited to make bulk enumeration of IDs impractical.
 */
export async function GET(req: Request) {
  const ip = clientIp(req.headers);
  const rl = rateLimit(`verify:${ip}`, 30, 10 * 60 * 1000);
  if (!rl.ok) return apiError(429, `Too many lookups. Try again in ${rl.retryAfter}s.`);

  const raw = new URL(req.url).searchParams.get("id") ?? "";
  const parsed = certificateIdSchema.safeParse(raw);
  if (!parsed.success) return apiError(422, parsed.error.issues[0]?.message ?? "Invalid certificate ID");
  const certificateId = parsed.data;

  let row;
  try {
    [row] = await getDb()
      .select({
        certificateId: schema.certificates.certificateId,
        studentName: schema.certificates.studentName,
        courseName: schema.certificates.courseName,
        issueDate: schema.certificates.issueDate,
        status: schema.certificates.status,
      })
      .from(schema.certificates)
      .where(eq(schema.certificates.certificateId, certificateId))
      .limit(1);
  } catch (err) {
    console.error("[verify] lookup failed", err);
    return apiError(503, "Verification is temporarily unavailable. Please try again shortly.");
  }

  if (!row) return json({ ok: true, result: { status: "invalid", reason: "not_found", certificateId } });
  if (row.status === "revoked") return json({ ok: true, result: { status: "invalid", reason: "revoked", certificateId: row.certificateId } });
  const { status: _status, ...publicFields } = row;
  return json({ ok: true, result: { status: "valid", ...publicFields } });
}
