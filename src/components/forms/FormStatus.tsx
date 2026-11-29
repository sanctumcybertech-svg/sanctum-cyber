import { AlertTriangle, CheckCircle2 } from "lucide-react";

export function FormError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div role="alert" className="flex items-start gap-3 rounded-lg border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {message}
    </div>
  );
}

export function FormSuccess({ title, message, onReset, resetLabel }: { title: string; message?: string; onReset: () => void; resetLabel: string }) {
  return (
    <div role="status" className="flex flex-col items-center rounded-2xl border border-emerald-400/30 bg-emerald-400/5 px-6 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300 shadow-[0_0_30px_-6px_rgb(52_211_153/0.6)]">
        <CheckCircle2 className="h-7 w-7" />
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold text-white">{title}</h3>
      {message && <p className="mt-2 max-w-md text-silver/80">{message}</p>}
      <button type="button" onClick={onReset} className="mt-6 text-sm font-semibold text-cyan hover:underline">
        {resetLabel}
      </button>
    </div>
  );
}
