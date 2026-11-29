import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireStaff } from "@/lib/auth/session";
import { logoutAction } from "@/app/admin/actions";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireStaff();
  return (
    <div className="lg:grid lg:min-h-screen print:block lg:grid-cols-[16.5rem_1fr]">
      <aside className="print:hidden border-b border-silver/10 bg-navy-900/70 p-4 lg:border-b-0 lg:border-r lg:p-6">
        <div className="mb-6 flex items-center justify-between lg:block">
          <Logo />
          <span className="rounded-full border border-cyan/30 bg-cyan/10 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-cyan lg:mt-3 lg:inline-block">
            {user.role}
          </span>
        </div>
        <AdminNav isAdmin={user.role === "admin"} />
        <div className="mt-6 hidden border-t border-silver/10 pt-6 lg:block">
          <p className="truncate text-sm font-medium text-white">{user.name}</p>
          <p className="truncate text-xs text-silver-dim">{user.email}</p>
          <Link href="/" className="mt-4 flex items-center gap-2 text-xs text-silver/70 hover:text-cyan">
            <ExternalLink className="h-3.5 w-3.5" /> View website
          </Link>
          <form action={logoutAction} className="mt-2">
            <button className="flex items-center gap-2 text-xs text-silver/70 hover:text-rose-300">
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </form>
        </div>
      </aside>
      <div className="min-w-0">
        <div className="flex items-center justify-end gap-4 border-b border-silver/10 px-4 py-3 lg:hidden print:hidden">
          <span className="truncate text-xs text-silver-dim">{user.email}</span>
          <form action={logoutAction}>
            <button className="flex items-center gap-1.5 text-xs text-silver/80 hover:text-rose-300">
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </form>
        </div>
        <main className="p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
