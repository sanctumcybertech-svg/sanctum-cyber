// Prepares a throwaway CI checkout for the static GitHub Pages build.
// GitHub Pages serves static files only, so everything that needs a server
// (admin area, API routes, the proxy and the DB-backed pages) is removed.
// Run only in CI, never in your working copy:  node scripts/prepare-pages.mjs
import { readFileSync, rmSync, writeFileSync } from "node:fs";

for (const p of ["src/app/admin", "src/app/api", "src/components/admin", "src/proxy.ts"]) {
  rmSync(p, { recursive: true, force: true });
}

// The certificates page reads ?id= on the server, which a static page cannot do.
const file = "src/app/(site)/certifications/page.tsx";
const src = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const before = `export default async function CertificationsPage({ searchParams }: PageProps<"/certifications">) {
  const { id } = await searchParams;
  const initialId = typeof id === "string" ? id.slice(0, 32) : "";
`;
const after = `export default function CertificationsPage() {
  const initialId = "";
`;
if (!src.includes(before)) throw new Error("certifications page changed; update scripts/prepare-pages.mjs");
writeFileSync(file, src.replace(before, after));

console.log("Prepared for static export.");
