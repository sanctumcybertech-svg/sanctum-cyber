import "server-only";

const MIN_FILL_MS = 3_000; // humans rarely complete a form in under 3 seconds
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

/** Checks honeypot timing and (when configured) Cloudflare Turnstile. Returns an error string or null. */
export async function checkSpam({
  website,
  startedAt,
  turnstileToken,
  ip,
}: {
  website?: string;
  startedAt: number;
  turnstileToken?: string;
  ip: string;
}): Promise<string | null> {
  if (website) return "Submission rejected.";
  const elapsed = Date.now() - startedAt;
  if (elapsed < MIN_FILL_MS || elapsed > MAX_AGE_MS) return "Please take a moment to review the form and try again.";

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return null;
  if (!turnstileToken) return "Please complete the verification challenge.";
  try {
    const body = new URLSearchParams({ secret, response: turnstileToken });
    if (ip !== "unknown") body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const data = (await res.json()) as { success?: boolean };
    return data.success ? null : "Verification failed. Please try again.";
  } catch {
    return "Verification service unavailable. Please try again shortly.";
  }
}

/** Rejects cross-site POSTs to JSON endpoints (defence in depth alongside SameSite cookies). */
export function isSameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
