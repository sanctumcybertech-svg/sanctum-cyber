"use client";

import { useCallback, useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contactSchema, flattenErrors } from "@/lib/validation";
import { Field, Honeypot, Input, Textarea } from "./Fields";
import { FormError, FormSuccess } from "./FormStatus";
import { Turnstile } from "./Turnstile";
import { useFormSubmit } from "./useFormSubmit";

const clientSchema = contactSchema.omit({ website: true, startedAt: true, turnstileToken: true });

export function ContactForm() {
  const { state, submit, markStarted, reset } = useFormSubmit("/api/contact");
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [token, setToken] = useState<string>();
  const onToken = useCallback((t: string) => setToken(t), []);
  const errors = { ...state.fieldErrors, ...clientErrors };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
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
    return <FormSuccess title="Message sent" message={state.message} onReset={reset} resetLabel="Send another message" />;
  }

  return (
    <form noValidate onSubmit={onSubmit} onFocus={markStarted} className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot />
      <Field id="name" label="Name" required error={errors.name}>
        <Input id="name" error={errors.name} autoComplete="name" maxLength={120} required />
      </Field>
      <Field id="email" label="Email" required error={errors.email}>
        <Input id="email" type="email" error={errors.email} autoComplete="email" maxLength={254} required />
      </Field>
      <Field id="subject" label="Subject" required error={errors.subject} className="sm:col-span-2">
        <Input id="subject" error={errors.subject} maxLength={160} required />
      </Field>
      <Field id="message" label="Message" required error={errors.message} className="sm:col-span-2">
        <Textarea id="message" error={errors.message} maxLength={4000} required />
      </Field>
      <div className="sm:col-span-2">
        <Turnstile onToken={onToken} />
      </div>
      <div className="sm:col-span-2">
        <FormError message={state.status === "error" ? state.message : undefined} />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={state.status === "submitting"} className="w-full sm:w-auto">
          {state.status === "submitting" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Send Message
        </Button>
      </div>
    </form>
  );
}
