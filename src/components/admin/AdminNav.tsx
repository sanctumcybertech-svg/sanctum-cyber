"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Award, Inbox, LayoutDashboard, MessageSquare, Users } from "lucide-react";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, adminOnly: false },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox, adminOnly: false },
  { href: "/admin/messages", label: "Messages", icon: MessageSquare, adminOnly: false },
  { href: "/admin/certificates", label: "Certificates", icon: Award, adminOnly: false },
  { href: "/admin/users", label: "Users", icon: Users, adminOnly: true },
];

export function AdminNav({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin">
      <ul className="flex gap-1 overflow-x-auto lg:flex-col">
        {items
          .filter((i) => isAdmin || !i.adminOnly)
          .map(({ href, label, icon: Icon }) => {
            const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active ? "bg-cyan/10 text-cyan" : "text-silver/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {label}
                </Link>
              </li>
            );
          })}
      </ul>
    </nav>
  );
}
