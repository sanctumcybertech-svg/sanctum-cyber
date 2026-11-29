import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getDb, schema } from "@/lib/db";
import { requireStaff } from "@/lib/auth/session";
import { formatDateTime } from "@/lib/format";
import { reinstateCertificateAction, revokeCertificateAction } from "@/app/admin/actions";
import { AdminHeader, Panel, StatusBadge } from "@/components/admin/ui";
import { CertificateTemplate } from "@/components/certificates/CertificateTemplate";
import { PrintButton } from "@/components/ui/PrintButton";
import { inputClass } from "@/components/forms/Fields";
import { ConfirmButton } from "@/components/admin/ConfirmButton";

export const metadata = { title: "Certificate" };

export default async function CertificateDetailPage({ params }: PageProps<"/admin/certificates/[id]">) {
  const user = await requireStaff();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();

  const [c] = await getDb().select().from(schema.certificates).where(eq(schema.certificates.id, id)).limit(1);
  if (!c) notFound();

  return (
    <>
      <Link href="/admin/certificates" className="mb-6 inline-flex items-center gap-2 text-sm text-silver hover:text-cyan print:hidden">
        <ArrowLeft className="h-4 w-4" /> All certificates
      </Link>
      <div className="print:hidden">
        <AdminHeader
          title={c.certificateId}
          description={`${c.studentName} · ${c.courseName}`}
          actions={
            <>
              <a href={`/certifications?id=${encodeURIComponent(c.certificateId)}#verify`} target="_blank" className="inline-flex items-center gap-2 rounded-lg border border-silver/15 px-4 py-2 text-sm text-silver hover:text-cyan">
                <ExternalLink className="h-4 w-4" /> Public verification
              </a>
              <PrintButton />
            </>
          }
        />
      </div>

      <div className="mx-auto max-w-4xl">
        <CertificateTemplate data={c} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2 print:hidden">
        <Panel className="p-6">
          <h2 className="mb-4 font-display font-semibold text-white">Record</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-silver-dim">Status</dt><dd><StatusBadge status={c.status} /></dd></div>
            <div className="flex justify-between gap-4"><dt className="text-silver-dim">Student email</dt><dd className="text-white">{c.studentEmail ?? "—"}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-silver-dim">Created</dt><dd className="text-white">{formatDateTime(c.createdAt)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-silver-dim">Updated</dt><dd className="text-white">{formatDateTime(c.updatedAt)}</dd></div>
            {c.revokedReason && <div className="flex justify-between gap-4"><dt className="text-silver-dim">Revocation reason</dt><dd className="text-white">{c.revokedReason}</dd></div>}
          </dl>
        </Panel>

        {user.role === "admin" && (
          <Panel className="p-6">
            <h2 className="mb-4 font-display font-semibold text-white">Manage</h2>
            {c.status === "valid" ? (
              <form action={revokeCertificateAction} className="space-y-3">
                <input type="hidden" name="id" value={c.id} />
                <label htmlFor="reason" className="block text-sm text-silver/80">
                  Revoking makes this certificate show as <strong className="text-rose-300">Invalid</strong> on public verification.
                </label>
                <input id="reason" name="reason" maxLength={500} placeholder="Reason (internal)" className={inputClass} />
                <ConfirmButton message={`Revoke ${c.certificateId}? It will verify as Invalid.`} className="rounded-lg border border-rose-400/40 bg-rose-400/10 px-4 py-2 text-sm font-semibold text-rose-200 hover:bg-rose-400/20">
                  Revoke certificate
                </ConfirmButton>
              </form>
            ) : (
              <form action={reinstateCertificateAction} className="space-y-3">
                <input type="hidden" name="id" value={c.id} />
                <p className="text-sm text-silver/80">This certificate is revoked. Reinstating makes it verify as valid again.</p>
                <button className="rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-200 hover:bg-emerald-400/20">
                  Reinstate certificate
                </button>
              </form>
            )}
          </Panel>
        )}
      </div>
    </>
  );
}
