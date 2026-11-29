import "server-only";
import { headers } from "next/headers";
import { isIP } from "node:net";
import { getDb, schema } from "@/lib/db";
import { clientIp } from "@/lib/rate-limit";

export async function audit(userId: string | null, action: string, entity?: string, entityId?: string, detail?: string) {
  try {
    const ip = clientIp(await headers());
    await getDb().insert(schema.auditLog).values({ userId, action, entity, entityId, detail, ip: isIP(ip) ? ip : null });
  } catch (err) {
    console.error("[audit] failed to write audit entry", err);
  }
}
