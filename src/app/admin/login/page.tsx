import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { LoginForm } from "@/components/admin/LoginForm";
import { getSessionUser } from "@/lib/auth/session";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  const user = await getSessionUser().catch(() => null);
  if (user && (user.role === "admin" || user.role === "staff")) redirect("/admin");

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-electric/20 blur-[120px]" />
      <div className="glass relative w-full max-w-md rounded-2xl p-8">
        <Logo withTagline />
        <h1 className="mt-8 flex items-center gap-2 font-display text-2xl font-bold text-white">
          <Lock className="h-5 w-5 text-cyan" /> Administrator sign in
        </h1>
        <p className="mb-8 mt-2 text-sm text-silver/70">Authorised Sanctum Cyber staff only. All access is logged.</p>
        <LoginForm />
      </div>
    </main>
  );
}
