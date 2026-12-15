import "server-only";

/**
 * Sends transactional notifications through Resend's HTTPS API.
 * Required server-only variables: RESEND_API_KEY, RESEND_FROM and MAIL_TO.
 */

type Notification = {
  subject: string;
  /** Label/value rows shown in the email body. */
  fields: [label: string, value: string | null | undefined][];
  /** Visitor's address, so "Reply" in your mail client answers them. */
  replyTo?: string;
};

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim().slice(0, 200);

export function isMailConfigured() {
  return Boolean(
    process.env.RESEND_API_KEY &&
    process.env.RESEND_FROM &&
    process.env.MAIL_TO
  );
}

/** Sends a plain-text notification via Resend. Never throws; returns whether it was accepted. */
export async function sendNotification(n: Notification): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.MAIL_TO;

  if (!apiKey || !from || !to) {
    console.warn("[mail] Resend is not configured; missing RESEND_API_KEY, RESEND_FROM or MAIL_TO.");
    return false;
  }

  try {
    const body = n.fields
      .map(([label, value]) => `${oneLine(label)}: ${value?.trim() || "-"}`)
      .join("\n");

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: n.replyTo ? oneLine(n.replyTo) : undefined,
        subject: oneLine(n.subject),
        text: `${body}\n\nSent automatically by the Sanctum Cyber website.`,
      }),
      signal: AbortSignal.timeout(15_000),
    });

    const result = await response.json().catch(() => null) as
      | { id?: string; message?: string; name?: string }
      | null;

    if (!response.ok) {
      const reason = result?.message || result?.name || "Unknown Resend API error";
      console.error(`[mail] Resend API returned HTTP ${response.status}: ${reason}`);
      return false;
    }

    console.info(`[mail] Resend accepted notification${result?.id ? ` (id ${result.id})` : ""}.`);
    return true;
  } catch (err) {
    console.error("[mail] Resend request failed:", err instanceof Error ? err.message : err);
    return false;
  }
}
