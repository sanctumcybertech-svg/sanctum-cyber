"use client";

import { useActionState } from "react";
import { Loader2, UserPlus } from "lucide-react";
import { createUserAction, type ActionState } from "@/app/admin/actions";
import { Field, Input, Select } from "@/components/forms/Fields";
import { FormError } from "@/components/forms/FormStatus";
import { Button } from "@/components/ui/Button";

export function CreateUserForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(createUserAction, {});
  const fe = state.fieldErrors ?? {};
  return (
    <form action={action} className="grid gap-4 md:grid-cols-2">
      <Field id="name" label="Name" required error={fe.name}>
        <Input id="name" required maxLength={120} error={fe.name} />
      </Field>
      <Field id="email" label="Email" required error={fe.email}>
        <Input id="email" type="email" required autoComplete="off" error={fe.email} />
      </Field>
      <Field id="role" label="Role" error={fe.role}>
        <Select id="role" options={["staff", "admin"]} defaultValue="staff" error={fe.role} />
      </Field>
      <Field id="password" label="Temporary password" required error={fe.password} hint="12+ characters with upper, lower case and a number.">
        <Input id="password" type="password" required autoComplete="new-password" error={fe.password} />
      </Field>
      <div className="md:col-span-2">
        {state.ok ? <p role="status" className="text-sm text-emerald-300">{state.message}</p> : <FormError message={state.message} />}
      </div>
      <div className="md:col-span-2">
        <Button type="submit" disabled={pending}>
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />} Create user
        </Button>
      </div>
    </form>
  );
}
