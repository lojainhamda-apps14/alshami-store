"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LayoutDashboard, LayoutTemplate, LogOut, Package, ReceiptText, Shapes } from "lucide-react";
import { logout } from "@/app/actions/auth";
import { cn } from "@/lib/cn";

const LINKS = [
  { href: "/admin", label: "الرئيسية", icon: LayoutDashboard },
  { href: "/admin/content", label: "محتوى الصفحة الرئيسية", icon: LayoutTemplate },
  { href: "/admin/products", label: "المنتجات", icon: Package },
  { href: "/admin/categories", label: "الأقسام", icon: Shapes },
  { href: "/admin/orders", label: "الطلبات", icon: ReceiptText },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <aside className="border-b border-line bg-card lg:sticky lg:top-0 lg:h-dvh lg:border-b-0 lg:border-l">
      <div className="flex items-center justify-between px-5 py-4 lg:block lg:py-7">
        <Link href="/admin" className="title-script text-[32px] text-wine">الشامي</Link>
        <Link href="/" target="_blank" className="flex items-center gap-1 text-[13px] text-muted hover:text-wine lg:mt-1">
          شوفي الموقع <ExternalLink size={13} />
        </Link>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:pb-0">
        {LINKS.map(({ href, label, icon: Icon }) => {
          const on = href === "/admin" ? path === href : path.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn("flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] whitespace-nowrap", on ? "bg-wine text-on-wine" : "hover:bg-blush")}
            >
              <Icon size={18} /> {label}
            </Link>
          );
        })}
        <form action={logout} className="lg:mt-6">
          <button className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] whitespace-nowrap text-muted hover:bg-blush">
            <LogOut size={18} /> خروج
          </button>
        </form>
      </nav>
    </aside>
  );
}
