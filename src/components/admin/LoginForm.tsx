"use client";

import { useActionState } from "react";
import { Loader2, LogIn } from "lucide-react";
import { loginAction, type ActionState } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/forms/Fields";
import { FormError } from "@/components/forms/FormStatus";

export function LoginForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(loginAction, {});
  return (
    <form action={action} className="space-y-5">
      <Field id="email" label="Email" error={state.fieldErrors?.email}>
        <Input id="email" type="email" autoComplete="username" required error={state.fieldErrors?.email} />
      </Field>
      <Field id="password" label="Password" error={state.fieldErrors?.password}>
        <Input id="password" type="password" autoComplete="current-password" required error={state.fieldErrors?.password} />
      </Field>
      <FormError message={state.message} />
      <Button type="submit" className="w-full" size="lg" disabled={pending}>
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />} Sign in
      </Button>
    </form>
  );
}
