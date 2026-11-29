"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Loader2, Search, ShieldX } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { inputClass } from "@/components/forms/Fields";
import { formatDate } from "@/lib/format";
import { CERT_ID_PATTERN } from "@/lib/validation";

type Result =
  | { status: "valid"; certificateId: string; studentName: string; courseName: string; issueDate: string }
  | { status: "invalid"; reason: "not_found" | "revoked"; certificateId: string };

export function VerifyCertificate({ initialId = "" }: { initialId?: string }) {
  const [id, setId] = useState(initialId);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [result, setResult] = useState<Result>();

  async function verify(raw: string) {
    const value = raw.trim().toUpperCase();
    setResult(undefined);
    if (!CERT_ID_PATTERN.test(value)) {
      setError("Enter a certificate ID in the format SC-SOC-2026-0007.");
      return;
    }
    setError(undefined);
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE ?? ""}/api/certificates/verify?id=${encodeURIComponent(value)}`, { cache: "no-store" });
      const data = (await res.json()) as { ok: boolean; message?: string; result?: Result };
      if (!res.ok || !data.ok || !data.result) setError(data.message ?? "Verification failed. Please try again.");
      else setResult(data.result);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void verify(id);
  }

  // Auto-verify when arriving from a shared link such as /certifications?id=SC-SOC-2026-0007
  useEffect(() => {
    if (!initialId || !CERT_ID_PATTERN.test(initialId.trim().toUpperCase())) return;
    const t = setTimeout(() => void verify(initialId), 0);
    return () => clearTimeout(t);
  }, [initialId]);

  return (
    <div>
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row" noValidate>
        <label htmlFor="cert-id" className="sr-only">
          Certificate ID
        </label>
        <input
          id="cert-id"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="SC-SOC-2026-0007"
          autoComplete="off"
          spellCheck={false}
          maxLength={32}
          aria-invalid={!!error}
          aria-describedby={error ? "cert-id-error" : undefined}
          className={`${inputClass} font-mono uppercase tracking-wider sm:flex-1`}
        />
        <Button type="submit" size="lg" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Verify
        </Button>
      </form>
      {error && (
        <p id="cert-id-error" role="alert" className="mt-3 text-sm text-rose-300">
          {error}
        </p>
      )}

      <div aria-live="polite">
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key={result.certificateId + result.status}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mt-6 rounded-2xl border p-6 ${
                result.status === "valid" ? "border-emerald-400/40 bg-emerald-400/5" : "border-rose-400/40 bg-rose-400/5"
              }`}
            >
              <div className="flex items-center gap-3">
                {result.status === "valid" ? (
                  <BadgeCheck className="h-8 w-8 text-emerald-300" />
                ) : (
                  <ShieldX className="h-8 w-8 text-rose-300" />
                )}
                <div>
                  <p className="text-xs uppercase tracking-wider text-silver-dim">Certificate status</p>
                  <p className={`font-display text-2xl font-bold ${result.status === "valid" ? "text-emerald-300" : "text-rose-300"}`}>
                    {result.status === "valid" ? "Valid" : "Invalid"}
                  </p>
                </div>
              </div>
              {result.status === "valid" ? (
                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Row label="Student name" value={result.studentName} />
                  <Row label="Certificate ID" value={result.certificateId} mono />
                  <Row label="Course completed" value={result.courseName} />
                  <Row label="Issue date" value={formatDate(result.issueDate)} />
                </dl>
              ) : (
                <p className="mt-4 text-sm text-silver/85">
                  {result.reason === "revoked" ? (
                    <>
                      Certificate <span className="font-mono text-white">{result.certificateId}</span> has been revoked and is no longer valid.
                    </>
                  ) : (
                    <>
                      No certificate with ID <span className="font-mono text-white">{result.certificateId}</span> has been issued by Sanctum Cyber.
                      Check the ID for typos and try again.
                    </>
                  )}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-lg border border-silver/10 bg-navy-950/50 px-4 py-3">
      <dt className="text-xs uppercase tracking-wider text-silver-dim">{label}</dt>
      <dd className={`mt-1 font-semibold text-white ${mono ? "font-mono" : ""}`}>{value}</dd>
    </div>
  );
}
