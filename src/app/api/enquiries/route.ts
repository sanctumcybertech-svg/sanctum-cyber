import { getDb, schema } from "@/lib/db";
import { apiError, corsPreflight, json, readJson, withCors } from "@/lib/api";
import { sendNotification } from "@/lib/mailer";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { checkSpam, isSameOrigin } from "@/lib/spam";
import { enquirySchema, flattenErrors } from "@/lib/validation";

export function OPTIONS(req: Request) {
  return corsPreflight(req);
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return apiError(403, "Forbidden");
  const ip = clientIp(req.headers);
  const rl = rateLimit(`enquiry:${ip}`, 5, 60 * 60 * 1000);
  if (!rl.ok) return withCors(req, apiError(429, "Too many submissions. Please try again later."));

  let body: unknown;
  try {
    body = await readJson(req);
  } catch {
    return withCors(req, apiError(400, "Invalid request."));
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) return withCors(req, apiError(422, "Please correct the highlighted fields.", flattenErrors(parsed.error)));
  const d = parsed.data;

  const spam = await checkSpam({ website: d.website, startedAt: d.startedAt, turnstileToken: d.turnstileToken, ip });
  if (spam) return withCors(req, apiError(400, spam));

  let saved = true;
  try {
    await getDb().insert(schema.enquiries).values({
      fullName: d.fullName,
      email: d.email,
      mobile: d.mobile,
      qualification: d.qualification,
      employmentStatus: d.employmentStatus,
      interestedCourse: d.interestedCourse,
      learningMode: d.learningMode,
      message: d.message || null,
      consent: d.consent,
    });
  } catch (err) {
    console.error("[enquiries] insert failed", err);
    saved = false;
  }

  // Email the team. If the database save failed but the email went out, the lead is not lost.
  const mailed = await sendNotification({
    subject: `New enquiry: ${d.fullName} - ${d.interestedCourse}`,
    replyTo: d.email,
    fields: [
      ["Name", d.fullName],
      ["Email", d.email],
      ["Mobile", d.mobile],
      ["Qualification", d.qualification],
      ["Employment status", d.employmentStatus],
      ["Interested course", d.interestedCourse],
      ["Learning mode", d.learningMode],
      ["Message", d.message],
      ["Saved to database", saved ? "yes" : "NO (check server logs)"],
    ],
  });
  if (!saved && !mailed) return withCors(req, apiError(500, "We couldn't save your enquiry right now. Please try again shortly."));
  return withCors(req, json({ ok: true, message: "Thank you! Your enquiry has been received. Our team will contact you soon." }, 201));
}
