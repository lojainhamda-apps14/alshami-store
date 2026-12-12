import Link from "next/link";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { money, parseImages, unitPrice } from "@/lib/money";
import { toggleProduct } from "@/app/actions/admin";
import { PageHead } from "@/components/admin/ui";

export const metadata: Metadata = { title: "المنتجات" };

export default async function ProductsAdmin({ searchParams }: { searchParams: Promise<{ q?: string; cat?: string; saved?: string }> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const [products, cats] = await Promise.all([
    db.product.findMany({
      where: { ...(q ? { name: { contains: q } } : {}), ...(sp.cat ? { categoryId: sp.cat } : {}) },
      include: { category: { select: { name: true } } },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    }),
    db.category.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } }),
  ]);
  return (
    <>
      <PageHead title="المنتجات" text={`${products.length} منتج`} action={{ href: "/admin/products/new", label: "+ منتج جديد" }} />
      {sp.saved && <p className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-emerald-800">تم الحفظ ✓ والتعديل ظاهر بالموقع.</p>}
      <form className="mb-4 flex flex-wrap gap-2">
        <input name="q" defaultValue={q} placeholder="ابحثي بالاسم…" className="field max-w-xs" />
        <select name="cat" defaultValue={sp.cat ?? ""} className="field max-w-[220px]">
          <option value="">كل الأقسام</option>
          {cats.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <button className="btn btn-ghost">فلترة</button>
      </form>
      <div className="overflow-x-auto rounded-3xl border border-line bg-card">
        <table className="w-full min-w-[720px] text-[15px]">
          <thead className="bg-blush text-start text-[13px] text-muted">
            <tr>
              <th className="p-3 text-start">المنتج</th>
              <th className="p-3 text-start">القسم</th>
              <th className="p-3 text-start">السعر</th>
              <th className="p-3 text-start">ظاهر</th>
              <th className="p-3 text-start">الأكثر طلباً</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {products.map((p) => {
              const img = parseImages(p.images)[0];
              const pay = unitPrice(p);
              return (
                <tr key={p.id} className={p.active ? "" : "opacity-55"}>
                  <td className="p-3">
                    <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3 font-bold hover:text-wine">
                      <span className="size-12 shrink-0 overflow-hidden rounded-xl bg-blush">
                        { }
                        {img && <img src={img} alt="" className="size-full object-cover" />}
                      </span>
                      {p.name}
                    </Link>
                  </td>
                  <td className="p-3 text-muted">{p.category?.name ?? "—"}</td>
                  <td className="p-3">{pay != null ? money(pay) : <span className="text-muted">عند الطلب</span>}</td>
                  <td className="p-3"><Toggle on={p.active} action={toggleProduct.bind(null, p.id, "active")} /></td>
                  <td className="p-3"><Toggle on={p.featured} action={toggleProduct.bind(null, p.id, "featured")} /></td>
                  <td className="p-3 text-end"><Link href={`/admin/products/${p.id}`} className="text-wine underline">تعديل</Link></td>
                </tr>
              );
            })}
            {products.length === 0 && (
              <tr><td colSpan={6} className="p-10 text-center text-muted">ما في منتجات. <Link href="/admin/products/new" className="text-wine underline">أضيفي أول منتج</Link></td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Toggle({ on, action }: { on: boolean; action: () => Promise<void> }) {
  return (
    <form action={action}>
      <button aria-pressed={on} className={`relative h-6 w-11 rounded-full transition-colors ${on ? "bg-wine" : "bg-line-strong"}`}>
        <span className={`absolute top-0.5 size-5 rounded-full bg-white transition-all ${on ? "right-0.5" : "right-[22px]"}`} />
      </button>
    </form>
  );
}
