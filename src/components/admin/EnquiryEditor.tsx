"use client";

import { useActionState } from "react";
import { Check, Loader2 } from "lucide-react";
import { updateEnquiryAction, type ActionState } from "@/app/admin/actions";
import { inputClass } from "@/components/forms/Fields";

const statuses = ["new", "contacted", "enrolled", "closed", "spam"] as const;

export function EnquiryEditor({ id, status, notes }: { id: string; status: string; notes: string | null }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(updateEnquiryAction, {});
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-[10rem_1fr_auto] sm:items-start">
      <input type="hidden" name="id" value={id} />
      <label className="sr-only" htmlFor={`status-${id}`}>Status</label>
      <select id={`status-${id}`} name="status" defaultValue={status} className={inputClass}>
        {statuses.map((s) => (
          <option key={s} value={s} className="bg-navy-900 capitalize">{s}</option>
        ))}
      </select>
      <label className="sr-only" htmlFor={`notes-${id}`}>Internal notes</label>
      <textarea id={`notes-${id}`} name="adminNotes" defaultValue={notes ?? ""} rows={2} maxLength={4000} placeholder="Internal notes (staff only)" className={inputClass} />
      <button disabled={pending} className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-electric to-cyan px-4 py-3 text-sm font-semibold text-white disabled:opacity-60">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : state.ok ? <Check className="h-4 w-4" /> : null} Save
      </button>
      {state.message && !state.ok && <p className="text-xs text-rose-300 sm:col-span-3">{state.message}</p>}
    </form>
  );
}
