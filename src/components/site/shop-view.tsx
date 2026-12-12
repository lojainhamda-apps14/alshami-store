"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "./product-card";
import { cn } from "@/lib/cn";
import type { CardProduct } from "@/lib/data";

type Cat = { id: string; name: string; slug: string; description: string | null; count: number };
const SORTS = { new: "الأحدث", "price-asc": "السعر: من الأقل", "price-desc": "السعر: من الأعلى", name: "الاسم" } as const;
type Sort = keyof typeof SORTS;

export function ShopView({ cats, products, admin }: { cats: Cat[]; products: (CardProduct & { categoryId?: string | null })[]; admin: boolean }) {
  const sp = useSearchParams();
  const router = useRouter();
  const q = (sp.get("q") ?? "").trim().slice(0, 80);
  const sortParam = sp.get("sort") ?? "new";
  const sort: Sort = sortParam in SORTS ? (sortParam as Sort) : "new";
  const current = cats.find((c) => c.slug === sp.get("cat")) ?? null;

  const href = (next: { cat?: string | null; sort?: Sort; q?: string | null }) => {
    const p = new URLSearchParams();
    const cat = next.cat === undefined ? current?.slug : next.cat;
    const qq = next.q === undefined ? q : next.q;
    if (cat) p.set("cat", cat);
    if (qq) p.set("q", qq);
    const s = next.sort ?? sort;
    if (s !== "new") p.set("sort", s);
    const qs = p.toString();
    return qs ? `/shop?${qs}` : "/shop";
  };

  const list = useMemo(() => {
    const needle = q.toLowerCase();
    const out = products.filter(
      (p) => (!current || p.categoryName === current.name) && (!needle || p.name.toLowerCase().includes(needle)),
    );
    if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name, "ar"));
    if (sort === "price-asc" || sort === "price-desc") {
      const dir = sort === "price-asc" ? 1 : -1;
      out.sort((a, b) => (a.pay == null ? 1 : b.pay == null ? -1 : (a.pay - b.pay) * dir));
    }
    return out;
  }, [products, current, q, sort]);

  return (
    <div className="mx-auto max-w-[1240px] px-4 pt-10 pb-10">
      <div className="flex flex-col gap-2 text-center">
        <p className="text-[14px] text-wine">{current ? "قسم" : "المتجر"}</p>
        <h1 className="title-script text-[clamp(36px,4.4vw,56px)] leading-[1.2]">{current ? current.name : "كل لوازم الفرح"}</h1>
        {current?.description && <p className="mx-auto max-w-[60ch] text-muted">{current.description}</p>}
      </div>

      <nav className="mt-8 flex gap-2 overflow-x-auto pb-2" aria-label="الأقسام">
        <Chip href={href({ cat: null })} active={!current}>الكل</Chip>
        {cats.map((c) => (
          <Chip key={c.id} href={href({ cat: c.slug })} active={current?.id === c.id}>
            {c.name}
            <span className="text-[12px] opacity-70">{c.count}</span>
          </Chip>
        ))}
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-line pb-5">
        <form
          className="flex min-w-[220px] flex-1 gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const v = String(new FormData(e.currentTarget).get("q") ?? "").trim();
            router.push(href({ q: v || null }));
          }}
        >
          <input name="q" key={q} defaultValue={q} placeholder="ابحثي باسم المنتج…" className="field max-w-md" />
          <button className="btn btn-primary">بحث</button>
        </form>
        <div className="flex flex-wrap items-center gap-2 text-[14px]">
          <span className="text-muted">ترتيب:</span>
          {(Object.keys(SORTS) as Sort[]).map((s) => (
            <Link key={s} href={href({ sort: s })} className={cn("rounded-full px-3 py-1.5", s === sort ? "bg-wine text-on-wine" : "hover:bg-blush")}>
              {SORTS[s]}
            </Link>
          ))}
        </div>
      </div>

      <p className="mt-5 text-[14px] text-muted">
        {list.length} منتج
        {q && (
          <>
            {" "}· نتائج «{q}» · <Link href={href({ q: null })} className="text-wine underline">مسح البحث</Link>
          </>
        )}
      </p>

      {list.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-line-strong px-6 py-16 text-center">
          <p className="font-bold">ما في منتجات هون لسا</p>
          <Link href="/shop" className="mt-3 inline-block text-wine underline">شوفي كل المنتجات</Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} p={p} admin={admin} />
          ))}
        </div>
      )}
    </div>
  );
}

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[14px] whitespace-nowrap transition-colors",
        active ? "border-wine bg-wine text-on-wine" : "border-line bg-card hover:border-wine",
      )}
    >
      {children}
    </Link>
  );
}
