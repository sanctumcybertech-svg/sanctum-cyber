"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Award, Loader2 } from "lucide-react";
import { issueCertificateAction, type ActionState } from "@/app/admin/actions";
import { Field, Input } from "@/components/forms/Fields";
import { FormError } from "@/components/forms/FormStatus";
import { Button } from "@/components/ui/Button";

export function IssueCertificateForm({ defaultCourse }: { defaultCourse: string }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(issueCertificateAction, {});
  const fe = state.fieldErrors ?? {};
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={action} className="grid gap-4 md:grid-cols-2">
      <Field id="studentName" label="Student name (as printed)" required error={fe.studentName}>
        <Input id="studentName" required maxLength={120} error={fe.studentName} />
      </Field>
      <Field id="studentEmail" label="Student email (private)" error={fe.studentEmail} hint="Optional. Never shown on public verification.">
        <Input id="studentEmail" type="email" maxLength={254} error={fe.studentEmail} />
      </Field>
      <Field id="courseName" label="Course name" required error={fe.courseName}>
        <Input id="courseName" required maxLength={160} defaultValue={defaultCourse} error={fe.courseName} />
      </Field>
      <div className="grid grid-cols-[6rem_1fr] gap-4">
        <Field id="courseCode" label="Code" error={fe.courseCode}>
          <Input id="courseCode" defaultValue="SOC" maxLength={6} className="uppercase" error={fe.courseCode} />
        </Field>
        <Field id="issueDate" label="Issue date" required error={fe.issueDate}>
          <Input id="issueDate" type="date" required defaultValue={today} error={fe.issueDate} />
        </Field>
      </div>
      <Field id="certificateId" label="Certificate ID" error={fe.certificateId} hint="Leave blank to auto-generate the next ID, e.g. SC-SOC-2026-0001." className="md:col-span-2">
        <Input id="certificateId" maxLength={32} placeholder="Auto-generate" className="font-mono uppercase" error={fe.certificateId} />
      </Field>
      <div className="md:col-span-2">
        {state.ok ? (
          <p role="status" className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
            {state.message}.{" "}
            {state.createdId && (
              <Link href={`/admin/certificates/${state.createdId}`} className="font-semibold underline">
                View certificate
              </Link>
            )}
          </p>
        ) : (
          <FormError message={state.message} />
        )}
      </div>
      <div className="md:col-span-2">
        <Button type="submit" disabled={pending}>
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Award className="h-4 w-4" />} Issue certificate
        </Button>
      </div>
    </form>
  );
}
