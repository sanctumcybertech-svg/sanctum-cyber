import { getDb, schema } from "@/lib/db";
import { apiError, corsPreflight, json, readJson, withCors } from "@/lib/api";
import { sendNotification } from "@/lib/mailer";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { checkSpam, isSameOrigin } from "@/lib/spam";
import { contactSchema, flattenErrors } from "@/lib/validation";

export function OPTIONS(req: Request) {
  return corsPreflight(req);
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return apiError(403, "Forbidden");
  const ip = clientIp(req.headers);
  const rl = rateLimit(`contact:${ip}`, 5, 60 * 60 * 1000);
  if (!rl.ok) return withCors(req, apiError(429, "Too many messages. Please try again later."));

  let body: unknown;
  try {
    body = await readJson(req);
  } catch {
    return withCors(req, apiError(400, "Invalid request."));
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return withCors(req, apiError(422, "Please correct the highlighted fields.", flattenErrors(parsed.error)));
  const d = parsed.data;

  const spam = await checkSpam({ website: d.website, startedAt: d.startedAt, turnstileToken: d.turnstileToken, ip });
  if (spam) return withCors(req, apiError(400, spam));

  let saved = true;
  try {
    await getDb().insert(schema.contactMessages).values({ name: d.name, email: d.email, subject: d.subject, message: d.message });
  } catch (err) {
    console.error("[contact] insert failed", err);
    saved = false;
  }

  // Email the team. If the database save failed but the email went out, the message is not lost.
  const mailed = await sendNotification({
    subject: `Contact message: ${d.subject}`,
    replyTo: d.email,
    fields: [
      ["Name", d.name],
      ["Email", d.email],
      ["Subject", d.subject],
      ["Message", d.message],
      ["Saved to database", saved ? "yes" : "NO (check server logs)"],
    ],
  });
  if (!saved && !mailed) return withCors(req, apiError(500, "We couldn't send your message right now. Please try again shortly."));
  return withCors(req, json({ ok: true, message: "Thanks for reaching out. We'll get back to you soon." }, 201));
}
