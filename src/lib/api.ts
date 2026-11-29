import "server-only";
import { NextResponse } from "next/server";

export const json = (data: unknown, status = 200, headers?: HeadersInit) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });

export const apiError = (status: number, message: string, fieldErrors?: Record<string, string>) =>
  json({ ok: false, message, ...(fieldErrors ? { fieldErrors } : {}) }, status);

/** Reads a JSON body with a size cap. */
export async function readJson(req: Request, maxBytes = 16_384): Promise<unknown> {
  const text = await req.text();
  if (text.length > maxBytes) throw new Error("too_large");
  return JSON.parse(text);
}
