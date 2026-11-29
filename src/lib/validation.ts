import { z } from "zod";

const trimmed = (max: number, label: string) =>
  z.string({ error: `${label} is required` }).trim().min(1, `${label} is required`).max(max, `${label} is too long`);

const email = z.string().trim().toLowerCase().max(254).pipe(z.email("Enter a valid email address"));

export const employmentOptions = ["Student", "Fresh graduate", "Employed (IT)", "Employed (non-IT)", "Not currently employed", "Other"] as const;
export const learningModeOptions = ["Online", "Offline / classroom", "Hybrid", "No preference"] as const;

/** Anti-spam fields included with every public form. */
const spamFields = {
  website: z.string().max(500).optional().default(""), // honeypot: rejected generically in checkSpam()
  startedAt: z.coerce.number().int().positive(),
  turnstileToken: z.string().max(4096).optional(),
};

export const enquirySchema = z.object({
  fullName: trimmed(120, "Full name").min(2, "Enter your full name"),
  email,
  mobile: z
    .string({ error: "Mobile number is required" })
    .trim()
    .regex(/^\+?[0-9\s-]{8,18}$/, "Enter a valid mobile number")
    .transform((v) => v.replace(/[\s-]/g, "")),
  qualification: trimmed(160, "Education / qualification"),
  employmentStatus: z.enum(employmentOptions, { error: "Select your employment status" }),
  interestedCourse: trimmed(160, "Interested course"),
  learningMode: z.enum(learningModeOptions, { error: "Select a learning mode" }),
  message: z.string().trim().max(2000, "Message is too long").optional().default(""),
  consent: z.literal(true, { error: "Please agree so we can contact you about your enquiry" }),
  ...spamFields,
});

export const contactSchema = z.object({
  name: trimmed(120, "Name"),
  email,
  subject: trimmed(160, "Subject"),
  message: trimmed(4000, "Message").min(10, "Message should be at least 10 characters"),
  ...spamFields,
});

export const CERT_ID_PATTERN = /^SC-[A-Z]{2,6}-\d{4}-\d{4,6}$/;

export const certificateIdSchema = z
  .string()
  .trim()
  .toUpperCase()
  .max(32)
  .regex(CERT_ID_PATTERN, "Certificate IDs look like SC-SOC-2026-0007");

export const issueCertificateSchema = z.object({
  studentName: trimmed(120, "Student name").min(2),
  studentEmail: z.union([z.literal(""), email]).optional().default(""),
  courseName: trimmed(160, "Course name"),
  courseCode: z.string().trim().toUpperCase().regex(/^[A-Z]{2,6}$/, "Course code must be 2–6 letters").default("SOC"),
  issueDate: z.iso.date("Enter a valid issue date"),
  certificateId: z.union([z.literal(""), certificateIdSchema]).optional().default(""),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required").max(200),
});

export type FieldErrors = Record<string, string>;

export function flattenErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
