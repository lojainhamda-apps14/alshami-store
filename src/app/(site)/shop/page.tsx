import Link from "next/link";
import type { Metadata } from "next";
import { ProductCard } from "@/components/site/product-card";
import { isAdmin } from "@/lib/auth";
import { cn } from "@/lib/cn";
import { SORTS, getCategories, getProducts, type Sort } from "@/lib/data";

export const metadata: Metadata = { title: "المتجر" };

type SP = Promise<{ cat?: string; q?: string; sort?: string }>;

export default async function ShopPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim().slice(0, 80);
  const sort: Sort = sp.sort && sp.sort in SORTS ? (sp.sort as Sort) : "new";
  const [cats, admin] = await Promise.all([getCategories(), isAdmin()]);
  const current = cats.find((c) => c.slug === sp.cat) ?? null;
  const products = await getProducts({ categoryId: current?.id, q: q || undefined, sort });

  const href = (next: { cat?: string | null; sort?: Sort }) => {
    const p = new URLSearchParams();
    const cat = next.cat === undefined ? current?.slug : next.cat;
    if (cat) p.set("cat", cat);
    if (q) p.set("q", q);
    const s = next.sort ?? sort;
    if (s !== "new") p.set("sort", s);
    const qs = p.toString();
    return qs ? `/shop?${qs}` : "/shop";
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 pt-10 pb-10">
      <div className="flex flex-col gap-2 text-center">
        <p className="text-[14px] text-wine">{current ? "قسم" : "المتجر"}</p>
        <h1 className="title-script text-[clamp(36px,4.4vw,56px)] leading-[1.2]">{current ? current.name : "كل لوازم الفرح"}</h1>
        {current?.description && <p className="mx-auto max-w-[60ch] text-muted">{current.description}</p>}
      </div>

      <nav className="mt-8 flex gap-2 overflow-x-auto pb-2" aria-label="الأقسام">
        <Chip href={href({ cat: null })} active={!current}>
          الكل
        </Chip>
        {cats.map((c) => (
          <Chip key={c.id} href={href({ cat: c.slug })} active={current?.id === c.id}>
            {c.name}
            <span className="text-[12px] opacity-70">{c.count}</span>
          </Chip>
        ))}
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-line pb-5">
        <form action="/shop" className="flex min-w-[220px] flex-1 gap-2">
          {current && <input type="hidden" name="cat" value={current.slug} />}
          {sort !== "new" && <input type="hidden" name="sort" value={sort} />}
          <input name="q" defaultValue={q} placeholder="ابحثي باسم المنتج…" className="field max-w-md" />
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
        {products.length} منتج{q && <> · نتائج «{q}» · <Link href={href({}).replace(/([?&])q=[^&]*&?/, "$1")} className="text-wine underline">مسح البحث</Link></>}
      </p>

      {products.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-line-strong px-6 py-16 text-center">
          <p className="font-bold">ما في منتجات هون لسا</p>
          <Link href="/shop" className="mt-3 inline-block text-wine underline">شوفي كل المنتجات</Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {products.map((p) => (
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
