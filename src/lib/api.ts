import "server-only";
import { NextResponse } from "next/server";
import { getAllowedOrigin } from "@/lib/spam";

export const json = (data: unknown, status = 200, headers?: HeadersInit) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });

export const apiError = (status: number, message: string, fieldErrors?: Record<string, string>) =>
  json({ ok: false, message, ...(fieldErrors ? { fieldErrors } : {}) }, status);

/** Add CORS headers only for the same Railway host or the configured Sanctum website. */
export function withCors(req: Request, response: Response): Response {
  const origin = getAllowedOrigin(req);
  if (!origin) return response;

  response.headers.set("Access-Control-Allow-Origin", origin);
  response.headers.set("Vary", "Origin");
  return response;
}

/** Respond to the browser's CORS preflight request for JSON form submissions. */
export function corsPreflight(req: Request): Response {
  const origin = getAllowedOrigin(req);
  if (!origin) return new Response(null, { status: 403 });

  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin",
    },
  });
}

/** Reads a JSON body with a size cap. */
export async function readJson(req: Request, maxBytes = 16_384): Promise<unknown> {
  const text = await req.text();
  if (text.length > maxBytes) throw new Error("too_large");
  return JSON.parse(text);
}
