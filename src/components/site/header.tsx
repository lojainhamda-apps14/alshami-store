"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "./cart";
import { cn } from "@/lib/cn";
import { asset } from "@/lib/paths";

type NavCat = { id: string; name: string; slug: string };

export function SiteHeader({ name, tagline, categories }: { name: string; tagline: string; categories: NavCat[] }) {
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const nav = categories.slice(0, 6);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-4 px-4">
        <Link href="/" className="flex flex-col leading-none text-wine" onClick={() => setOpen(false)}>
          <span className="title-script text-[34px] leading-none">{name}</span>
          {tagline && <span className="mt-1 text-[12px] text-muted">{tagline}</span>}
        </Link>

        <nav className="hidden items-center gap-6 text-[15px] lg:flex" aria-label="الأقسام">
          <Link href="/shop" className={cn("hover:text-wine", path === "/shop" && "text-wine")}>
            كل المنتجات
          </Link>
          {nav.map((c) => (
            <Link key={c.id} href={`/shop?cat=${c.slug}`} className="hover:text-wine">
              {c.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <form action={asset("/shop/")} className="relative hidden md:block">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input name="q" placeholder="ابحثي عن منتج" className="h-11 w-48 rounded-full border border-line bg-blush/60 ps-9 pe-4 text-[14px] outline-none focus:border-wine" />
          </form>
          <Link href="/cart" className="btn btn-primary !px-4" aria-label={`السلة (${count})`}>
            <ShoppingBag className="h-5 w-5" />
            <span>السلة</span>
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-white/20 px-1.5 text-[13px]">{ready ? count : 0}</span>
          </Link>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="القائمة" aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-card px-4 pb-5 lg:hidden">
          <form action={asset("/shop/")} className="relative my-4">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input name="q" placeholder="ابحثي عن منتج" className="field ps-9" />
          </form>
          <nav className="flex flex-col gap-1 text-[16px]">
            <Link href="/shop" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 hover:bg-blush">
              كل المنتجات
            </Link>
            {categories.map((c) => (
              <Link key={c.id} href={`/shop?cat=${c.slug}`} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 hover:bg-blush">
                {c.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
