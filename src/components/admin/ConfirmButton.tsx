"use client";

import type { ComponentProps } from "react";

/** Submit button that asks for confirmation before a destructive server action. */
export function ConfirmButton({ message, ...rest }: { message: string } & ComponentProps<"button">) {
  return (
    <button
      {...rest}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    />
  );
}
