import type { Metadata } from "next";
import { db } from "@/lib/db";
import { money } from "@/lib/money";
import { setOrderStatus } from "@/app/actions/admin";
import { PageHead, STATUS } from "@/components/admin/ui";
import { OrderStatus } from "@/components/admin/order-status";

export const metadata: Metadata = { title: "الطلبات" };

type Item = { name: string; qty: number; names: string; price: number | null };

export default async function OrdersAdmin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const orders = await db.order.findMany({ where: status && STATUS[status] ? { status } : {}, orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <>
      <PageHead title="الطلبات" text="الطلبات اللي بتوصل من سلة الموقع." />
      <div className="mb-4 flex flex-wrap gap-2 text-[14px]">
        <a href="/admin/orders" className={`rounded-full px-3 py-1.5 ${!status ? "bg-wine text-on-wine" : "bg-card"}`}>الكل</a>
        {Object.entries(STATUS).map(([k, v]) => (
          <a key={k} href={`/admin/orders?status=${k}`} className={`rounded-full px-3 py-1.5 ${status === k ? "bg-wine text-on-wine" : "bg-card"}`}>{v.label}</a>
        ))}
      </div>
      <div className="flex flex-col gap-4">
        {orders.length === 0 && <p className="rounded-3xl border border-line bg-card p-10 text-center text-muted">ما في طلبات.</p>}
        {orders.map((o) => {
          const items: Item[] = JSON.parse(o.items);
          const phone = o.phone.replace(/\D/g, "").replace(/^0/, "970");
          return (
            <article key={o.id} className="rounded-3xl border border-line bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-extrabold">طلب #{o.number} · {o.name}</p>
                  <p className="text-[14px] text-muted">
                    {o.createdAt.toLocaleString("ar", { dateStyle: "medium", timeStyle: "short" })} ·{" "}
                    <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener" className="text-wine underline" dir="ltr">{o.phone}</a> · {o.city} – {o.address}
                  </p>
                </div>
                <OrderStatus value={o.status} action={setOrderStatus.bind(null, o.id)} />
              </div>
              <ul className="mt-3 border-t border-line pt-3 text-[15px]">
                {items.map((i, k) => (
                  <li key={k} className="flex justify-between py-1">
                    <span>{i.name} × {i.qty}{i.names && <span className="text-wine"> · الأسماء: {i.names}</span>}</span>
                    <span>{i.price != null ? money(i.price * i.qty) : "عند الطلب"}</span>
                  </li>
                ))}
              </ul>
              {o.note && <p className="mt-2 rounded-xl bg-blush px-3 py-2 text-[14px]">ملاحظة: {o.note}</p>}
              <p className="mt-2 text-end font-extrabold">{o.total != null ? `المجموع ${money(o.total)}` : "المجموع: لازم يتحدد"}</p>
            </article>
          );
        })}
      </div>
    </>
  );
}
