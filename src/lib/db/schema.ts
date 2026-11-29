import { sql } from "drizzle-orm";
import { boolean, date, index, inet, pgEnum, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

/* ---------------------------------------------------------------- enums */
export const userRole = pgEnum("user_role", ["admin", "staff", "student"]);
export const enquiryStatus = pgEnum("enquiry_status", ["new", "contacted", "enrolled", "closed", "spam"]);
export const messageStatus = pgEnum("message_status", ["new", "read", "archived"]);
export const certificateStatus = pgEnum("certificate_status", ["valid", "revoked"]);

/* ---------------------------------------------------------------- users & sessions */
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 254 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  passwordHash: text("password_hash").notNull(),
  role: userRole("role").notNull().default("staff"),
  isActive: boolean("is_active").notNull().default(true),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Server-side sessions. Only a SHA-256 hash of the session token is stored. */
export const sessions = pgTable(
  "sessions",
  {
    id: varchar("id", { length: 64 }).primaryKey(), // sha256(token) hex
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    userAgent: varchar("user_agent", { length: 400 }),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

/* ---------------------------------------------------------------- enquiries & contact */
export const enquiries = pgTable(
  "enquiries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    mobile: varchar("mobile", { length: 20 }).notNull(),
    qualification: varchar("qualification", { length: 160 }).notNull(),
    employmentStatus: varchar("employment_status", { length: 60 }).notNull(),
    interestedCourse: varchar("interested_course", { length: 160 }).notNull(),
    learningMode: varchar("learning_mode", { length: 40 }).notNull(),
    message: text("message"),
    status: enquiryStatus("status").notNull().default("new"),
    adminNotes: text("admin_notes"),
    consent: boolean("consent").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("enquiries_created_idx").on(t.createdAt), index("enquiries_status_idx").on(t.status)],
);

export const contactMessages = pgTable(
  "contact_messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 120 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    subject: varchar("subject", { length: 160 }).notNull(),
    message: text("message").notNull(),
    status: messageStatus("status").notNull().default("new"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("contact_created_idx").on(t.createdAt)],
);

/* ---------------------------------------------------------------- certificates */
export const certificates = pgTable(
  "certificates",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** Public identifier, e.g. SC-SOC-2026-0007 */
    certificateId: varchar("certificate_id", { length: 32 }).notNull().unique(),
    studentName: varchar("student_name", { length: 120 }).notNull(),
    /** Private, never returned by the public verification API. */
    studentEmail: varchar("student_email", { length: 254 }),
    courseName: varchar("course_name", { length: 160 }).notNull(),
    issueDate: date("issue_date", { mode: "string" }).notNull(),
    status: certificateStatus("status").notNull().default("valid"),
    revokedReason: text("revoked_reason"),
    issuedBy: uuid("issued_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("certificates_issue_idx").on(t.issueDate)],
);

/* ---------------------------------------------------------------- audit log */
export const auditLog = pgTable(
  "audit_log",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    action: varchar("action", { length: 60 }).notNull(),
    entity: varchar("entity", { length: 40 }),
    entityId: varchar("entity_id", { length: 64 }),
    detail: text("detail"),
    ip: inet("ip"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  },
  (t) => [index("audit_created_idx").on(t.createdAt)],
);

export type User = typeof users.$inferSelect;
export type Enquiry = typeof enquiries.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type Certificate = typeof certificates.$inferSelect;
