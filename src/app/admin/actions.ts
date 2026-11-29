"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { and, eq, ne } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "@/lib/db";
import { audit } from "@/lib/audit";
import { createSession, destroySession, requireAdmin, requireStaff } from "@/lib/auth/session";
import { dummyVerify, hashPassword, verifyPassword } from "@/lib/auth/password";
import { nextCertificateId } from "@/lib/certificates";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { flattenErrors, issueCertificateSchema, loginSchema, type FieldErrors } from "@/lib/validation";

export type ActionState = { ok?: boolean; message?: string; fieldErrors?: FieldErrors; createdId?: string };

/* ------------------------------------------------------------------ auth */

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const ip = clientIp(await headers());
  const parsed = loginSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { message: "Enter your email and password.", fieldErrors: flattenErrors(parsed.error) };
  const { email, password } = parsed.data;

  const ipLimit = rateLimit(`login-ip:${ip}`, 20, 15 * 60 * 1000);
  const acctLimit = rateLimit(`login-acct:${email}`, 5, 15 * 60 * 1000);
  if (!ipLimit.ok || !acctLimit.ok) return { message: "Too many login attempts. Please wait 15 minutes and try again." };

  const db = getDb();
  const [user] = await db.select().from(schema.users).where(eq(schema.users.email, email)).limit(1);
  const valid = user ? await verifyPassword(password, user.passwordHash) : await dummyVerify(password);

  if (!user || !valid || !user.isActive || (user.role !== "admin" && user.role !== "staff")) {
    await audit(user?.id ?? null, "login_failed", "user", user?.id, email);
    return { message: "Invalid email or password." };
  }

  await createSession(user.id);
  await db.update(schema.users).set({ lastLoginAt: new Date() }).where(eq(schema.users.id, user.id));
  await audit(user.id, "login", "user", user.id);
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

/* ------------------------------------------------------------------ enquiries */

const enquiryUpdate = z.object({
  id: z.uuid(),
  status: z.enum(["new", "contacted", "enrolled", "closed", "spam"]),
  adminNotes: z.string().trim().max(4000).optional().default(""),
});

export async function updateEnquiryAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireStaff();
  const parsed = enquiryUpdate.safeParse({ id: formData.get("id"), status: formData.get("status"), adminNotes: formData.get("adminNotes") ?? "" });
  if (!parsed.success) return { message: "Invalid update." };
  const { id, status, adminNotes } = parsed.data;
  await getDb().update(schema.enquiries).set({ status, adminNotes: adminNotes || null, updatedAt: new Date() }).where(eq(schema.enquiries.id, id));
  await audit(user.id, "enquiry_updated", "enquiry", id, status);
  revalidatePath("/admin/enquiries");
  return { ok: true, message: "Saved" };
}

export async function deleteEnquiryAction(formData: FormData) {
  const user = await requireAdmin();
  const id = z.uuid().parse(formData.get("id"));
  await getDb().delete(schema.enquiries).where(eq(schema.enquiries.id, id));
  await audit(user.id, "enquiry_deleted", "enquiry", id);
  revalidatePath("/admin/enquiries");
}

/* ------------------------------------------------------------------ messages */

export async function setMessageStatusAction(formData: FormData) {
  const user = await requireStaff();
  const id = z.uuid().parse(formData.get("id"));
  const status = z.enum(["new", "read", "archived"]).parse(formData.get("status"));
  await getDb().update(schema.contactMessages).set({ status }).where(eq(schema.contactMessages.id, id));
  await audit(user.id, "message_status", "contact_message", id, status);
  revalidatePath("/admin/messages");
}

/* ------------------------------------------------------------------ certificates */

export async function issueCertificateAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireAdmin();
  const parsed = issueCertificateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { message: "Please correct the highlighted fields.", fieldErrors: flattenErrors(parsed.error) };
  const d = parsed.data;
  const db = getDb();

  // Retry a few times in case two admins issue at the same moment (unique constraint).
  for (let attempt = 0; attempt < 3; attempt++) {
    const certificateId = d.certificateId || (await nextCertificateId(d.courseCode, Number(d.issueDate.slice(0, 4))));
    try {
      const [row] = await db
        .insert(schema.certificates)
        .values({
          certificateId,
          studentName: d.studentName,
          studentEmail: d.studentEmail || null,
          courseName: d.courseName,
          issueDate: d.issueDate,
          issuedBy: user.id,
        })
        .returning({ id: schema.certificates.id });
      await audit(user.id, "certificate_issued", "certificate", certificateId, d.studentName);
      revalidatePath("/admin/certificates");
      return { ok: true, message: `Issued ${certificateId}`, createdId: row.id };
    } catch (err) {
      const code = (err as { code?: string; cause?: { code?: string } }).cause?.code ?? (err as { code?: string }).code;
      if (code === "23505") {
        if (d.certificateId) return { message: "That certificate ID already exists.", fieldErrors: { certificateId: "Already in use" } };
        continue;
      }
      console.error("[certificates] issue failed", err);
      return { message: "Could not issue the certificate. Please try again." };
    }
  }
  return { message: "Could not allocate a certificate ID. Please try again." };
}

const revokeSchema = z.object({ id: z.uuid(), reason: z.string().trim().max(500).optional().default("") });

export async function revokeCertificateAction(formData: FormData) {
  const user = await requireAdmin();
  const { id, reason } = revokeSchema.parse({ id: formData.get("id"), reason: formData.get("reason") ?? "" });
  await getDb().update(schema.certificates).set({ status: "revoked", revokedReason: reason || null, updatedAt: new Date() }).where(eq(schema.certificates.id, id));
  await audit(user.id, "certificate_revoked", "certificate", id, reason);
  revalidatePath("/admin/certificates");
  revalidatePath(`/admin/certificates/${id}`);
}

export async function reinstateCertificateAction(formData: FormData) {
  const user = await requireAdmin();
  const id = z.uuid().parse(formData.get("id"));
  await getDb().update(schema.certificates).set({ status: "valid", revokedReason: null, updatedAt: new Date() }).where(eq(schema.certificates.id, id));
  await audit(user.id, "certificate_reinstated", "certificate", id);
  revalidatePath("/admin/certificates");
  revalidatePath(`/admin/certificates/${id}`);
}

/* ------------------------------------------------------------------ users */

const newUserSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
  role: z.enum(["admin", "staff"]),
  password: z
    .string()
    .min(12, "Use at least 12 characters")
    .max(200)
    .regex(/[A-Z]/, "Include an uppercase letter")
    .regex(/[a-z]/, "Include a lowercase letter")
    .regex(/[0-9]/, "Include a number"),
});

export async function createUserAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const parsed = newUserSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { message: "Please correct the highlighted fields.", fieldErrors: flattenErrors(parsed.error) };
  const d = parsed.data;
  try {
    const [u] = await getDb()
      .insert(schema.users)
      .values({ name: d.name, email: d.email, role: d.role, passwordHash: await hashPassword(d.password) })
      .returning({ id: schema.users.id });
    await audit(admin.id, "user_created", "user", u.id, `${d.email} (${d.role})`);
  } catch (err) {
    const code = (err as { cause?: { code?: string }; code?: string }).cause?.code ?? (err as { code?: string }).code;
    if (code === "23505") return { message: "A user with that email already exists.", fieldErrors: { email: "Already exists" } };
    console.error("[users] create failed", err);
    return { message: "Could not create the user." };
  }
  revalidatePath("/admin/users");
  return { ok: true, message: `Created ${d.email}` };
}

export async function toggleUserActiveAction(formData: FormData) {
  const admin = await requireAdmin();
  const id = z.uuid().parse(formData.get("id"));
  if (id === admin.id) return; // never lock yourself out
  const db = getDb();
  const [u] = await db.select({ isActive: schema.users.isActive }).from(schema.users).where(eq(schema.users.id, id)).limit(1);
  if (!u) return;
  await db.update(schema.users).set({ isActive: !u.isActive }).where(and(eq(schema.users.id, id), ne(schema.users.id, admin.id)));
  if (u.isActive) await db.delete(schema.sessions).where(eq(schema.sessions.userId, id)); // end their sessions
  await audit(admin.id, u.isActive ? "user_deactivated" : "user_activated", "user", id);
  revalidatePath("/admin/users");
}
