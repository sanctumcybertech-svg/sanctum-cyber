"use client";

import { useRef, useState } from "react";

type State = { status: "idle" | "submitting" | "success" | "error"; message?: string; fieldErrors: Record<string, string> };

/** Posts a form as JSON to an API route and tracks submission / validation state. */
export function useFormSubmit(endpoint: string) {
  const startedAt = useRef<number>(0);
  const [state, setState] = useState<State>({ status: "idle", fieldErrors: {} });

  const markStarted = () => {
    if (!startedAt.current) startedAt.current = Date.now();
  };

  async function submit(payload: Record<string, unknown>) {
    setState({ status: "submitting", fieldErrors: {} });
    try {
      // NEXT_PUBLIC_API_BASE points a static (GitHub Pages) build at a separately hosted backend.
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE ?? ""}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, startedAt: startedAt.current || Date.now() }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; fieldErrors?: Record<string, string> };
      if (res.ok && data.ok) {
        setState({ status: "success", message: data.message, fieldErrors: {} });
        return true;
      }
      setState({ status: "error", message: data.message ?? "Something went wrong. Please try again.", fieldErrors: data.fieldErrors ?? {} });
    } catch {
      setState({ status: "error", message: "Network error. Check your connection and try again.", fieldErrors: {} });
    }
    return false;
  }

  const reset = () => {
    startedAt.current = 0;
    setState({ status: "idle", fieldErrors: {} });
  };

  return { state, submit, markStarted, reset };
}
