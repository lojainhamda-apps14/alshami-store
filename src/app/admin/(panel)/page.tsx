import Link from "next/link";
import { db } from "@/lib/db";
import { money } from "@/lib/money";
import { Card, PageHead, STATUS } from "@/components/admin/ui";

export default async function Dashboard() {
  const [products, categories, newOrders, orders] = await Promise.all([
    db.product.count(),
    db.category.count(),
    db.order.count({ where: { status: "NEW" } }),
    db.order.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
  ]);
  const tiles = [
    { label: "طلبات جديدة", value: newOrders, href: "/admin/orders" },
    { label: "المنتجات", value: products, href: "/admin/products" },
    { label: "الأقسام", value: categories, href: "/admin/categories" },
  ];
  return (
    <>
      <PageHead title="أهلاً 👋" text="من هون بتعدّلي كل إشي بالموقع، وأي تعديل بيطلع للزباين فوراً." action={{ href: "/admin/products/new", label: "+ منتج جديد" }} />
      <div className="grid gap-4 sm:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="rounded-3xl border border-line bg-card p-6 hover:border-wine">
            <p className="text-muted">{t.label}</p>
            <p className="mt-2 text-[36px] font-extrabold text-wine">{t.value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 font-extrabold">آخر الطلبات</h2>
          {orders.length === 0 ? (
            <p className="text-muted">لسا ما في طلبات.</p>
          ) : (
            <ul className="divide-y divide-line">
              {orders.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3 py-3">
                  <span>#{o.number} · {o.name}</span>
                  <span className="flex items-center gap-3">
                    <span className="text-[14px]">{o.total != null ? money(o.total) : "—"}</span>
                    <span className={`rounded-full px-2.5 py-1 text-[12px] ${STATUS[o.status]?.cls}`}>{STATUS[o.status]?.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <h2 className="mb-4 font-extrabold">تعديل سريع</h2>
          <div className="grid grid-cols-2 gap-2 text-[15px]">
            {[
              ["/admin/content#hero", "الكوشة والعنوان"],
              ["/admin/content#packages", "الباقات"],
              ["/admin/content#studio", "قسم الأسماء"],
              ["/admin/content#store", "معلومات المحل"],
              ["/admin/categories", "الأقسام وصورها"],
              ["/?", "شوفي الموقع كأدمن"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="rounded-xl bg-blush px-4 py-3 hover:bg-wine hover:text-on-wine">{label}</Link>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
