import type { ComponentProps, ReactNode } from "react";

export const inputClass =
  "w-full rounded-lg border border-silver/15 bg-navy-950/60 px-4 py-3 text-sm text-white placeholder:text-silver-dim/70 transition focus:border-cyan/60 focus:outline-none focus:ring-2 focus:ring-cyan/20 aria-[invalid=true]:border-rose-400/60";

export function Field({
  id,
  label,
  error,
  required,
  hint,
  children,
  className = "",
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white">
        {label}
        {required && <span className="ml-0.5 text-cyan" aria-hidden> *</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-silver-dim">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}

type Common = { id: string; error?: string };

export function Input({ id, error, className = "", ...rest }: Common & ComponentProps<"input">) {
  return <input id={id} name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={`${inputClass} ${className}`} {...rest} />;
}

export function Textarea({ id, error, className = "", ...rest }: Common & ComponentProps<"textarea">) {
  return (
    <textarea id={id} name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={`${inputClass} min-h-32 resize-y ${className}`} {...rest} />
  );
}

export function Select({ id, error, options, placeholder, ...rest }: Common & { options: readonly string[]; placeholder?: string } & ComponentProps<"select">) {
  return (
    <select id={id} name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={`${inputClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%238a99a8%22><path d=%22M5.5 7.5 10 12l4.5-4.5%22 stroke=%22%238a99a8%22 stroke-width=%221.5%22 fill=%22none%22/></svg>')] bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10`} {...rest}>
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((o) => (
        <option key={o} value={o} className="bg-navy-900">
          {o}
        </option>
      ))}
    </select>
  );
}

/** Invisible honeypot: real users never see or fill it. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
      <label htmlFor="website">Website</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
