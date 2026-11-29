"use client";

import Link from "next/link";
import { useCallback, useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { interestedCourseOptions } from "@/content/courses";
import { employmentOptions, enquirySchema, flattenErrors, learningModeOptions } from "@/lib/validation";
import { Field, Honeypot, Input, Select, Textarea } from "./Fields";
import { FormError, FormSuccess } from "./FormStatus";
import { Turnstile } from "./Turnstile";
import { useFormSubmit } from "./useFormSubmit";

const clientSchema = enquirySchema.omit({ website: true, startedAt: true, turnstileToken: true });

export function EnquiryForm({ defaultCourse }: { defaultCourse?: string }) {
  const { state, submit, markStarted, reset } = useFormSubmit("/api/enquiries");
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [token, setToken] = useState<string>();
  const onToken = useCallback((t: string) => setToken(t), []);
  const errors = { ...state.fieldErrors, ...clientErrors };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      fullName: String(fd.get("fullName") ?? ""),
      email: String(fd.get("email") ?? ""),
      mobile: String(fd.get("mobile") ?? ""),
      qualification: String(fd.get("qualification") ?? ""),
      employmentStatus: String(fd.get("employmentStatus") ?? ""),
      interestedCourse: String(fd.get("interestedCourse") ?? ""),
      learningMode: String(fd.get("learningMode") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
    };
    const check = clientSchema.safeParse(payload);
    if (!check.success) {
      const fe = flattenErrors(check.error);
      setClientErrors(fe);
      form.querySelector<HTMLElement>(`[name="${Object.keys(fe)[0]}"]`)?.focus();
      return;
    }
    setClientErrors({});
    const ok = await submit({ ...payload, website: String(fd.get("website") ?? ""), turnstileToken: token });
    if (ok) form.reset();
  }

  if (state.status === "success") {
    return <FormSuccess title="Enquiry received" message={state.message} onReset={reset} resetLabel="Submit another enquiry" />;
  }

  return (
    <form noValidate onSubmit={onSubmit} onFocus={markStarted} className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot />
      <Field id="fullName" label="Full name" required error={errors.fullName}>
        <Input id="fullName" error={errors.fullName} autoComplete="name" maxLength={120} required />
      </Field>
      <Field id="email" label="Email address" required error={errors.email}>
        <Input id="email" type="email" error={errors.email} autoComplete="email" maxLength={254} required />
      </Field>
      <Field id="mobile" label="Mobile number" required error={errors.mobile} hint="Include country code if outside India, e.g. +44…">
        <Input id="mobile" type="tel" error={errors.mobile} autoComplete="tel" inputMode="tel" maxLength={18} required />
      </Field>
      <Field id="qualification" label="Current education / qualification" required error={errors.qualification}>
        <Input id="qualification" error={errors.qualification} placeholder="e.g. B.Sc Computer Science, final year" maxLength={160} required />
      </Field>
      <Field id="employmentStatus" label="Current employment status" required error={errors.employmentStatus}>
        <Select id="employmentStatus" error={errors.employmentStatus} options={employmentOptions} placeholder="Select status" defaultValue="" required />
      </Field>
      <Field id="learningMode" label="Preferred learning mode" required error={errors.learningMode}>
        <Select id="learningMode" error={errors.learningMode} options={learningModeOptions} placeholder="Select mode" defaultValue="" required />
      </Field>
      <Field id="interestedCourse" label="Interested course" required error={errors.interestedCourse} className="sm:col-span-2">
        <Select
          id="interestedCourse"
          error={errors.interestedCourse}
          options={interestedCourseOptions}
          placeholder="Select a course"
          defaultValue={defaultCourse && interestedCourseOptions.includes(defaultCourse) ? defaultCourse : ""}
          required
        />
      </Field>
      <Field id="message" label="Message" error={errors.message} className="sm:col-span-2">
        <Textarea id="message" error={errors.message} maxLength={2000} placeholder="Anything you'd like us to know: your background, goals or questions." />
      </Field>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-silver/85">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={!!errors.consent}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-silver/30 bg-navy-950 accent-cyan"
          />
          <span>
            I agree that Sanctum Cyber may store my details and contact me about this enquiry, as described in the{" "}
            <Link href="/privacy-policy" className="text-cyan hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && <p role="alert" className="mt-1.5 text-xs text-rose-300">{errors.consent}</p>}
      </div>

      <div className="sm:col-span-2">
        <Turnstile onToken={onToken} />
      </div>
      <div className="sm:col-span-2">
        <FormError message={state.status === "error" ? state.message : undefined} />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={state.status === "submitting"} className="w-full sm:w-auto">
          {state.status === "submitting" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Submit Enquiry
        </Button>
      </div>
    </form>
  );
}
