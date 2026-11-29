import "server-only";
import nodemailer from "nodemailer";

/**
 * Email notifications for new enquiries and contact messages.
 * Configured with SMTP_* and MAIL_* env vars (see .env.example). When SMTP is
 * not configured this is a no-op, so the site keeps working without email.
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
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.MAIL_TO);
}

/** Sends a plain-text notification. Never throws; returns whether it was sent. */
export async function sendNotification(n: Notification): Promise<boolean> {
  if (!isMailConfigured()) return false;
  try {
    const port = Number(process.env.SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    const body = n.fields.map(([label, value]) => `${label}: ${value?.trim() || "-"}`).join("\n");
    await transport.sendMail({
      from: process.env.MAIL_FROM || `Sanctum Cyber Website <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO,
      replyTo: n.replyTo ? oneLine(n.replyTo) : undefined,
      subject: oneLine(n.subject),
      text: `${body}\n\nSent automatically by the Sanctum Cyber website.`,
    });
    return true;
  } catch (err) {
    console.error("[mail] send failed:", err instanceof Error ? err.message : err);
    return false;
  }
}
