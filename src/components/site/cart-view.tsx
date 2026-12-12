"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "./cart";
import { placeOrder } from "@/app/actions/order";
import { money } from "@/lib/money";

export function CartView() {
  const cart = useCart();
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  if (!cart.ready) return <p className="mt-10 text-center text-muted">لحظة…</p>;
  if (!cart.lines.length)
    return (
      <div className="mx-auto mt-10 max-w-md rounded-3xl border border-dashed border-line-strong px-6 py-14 text-center">
        <p className="font-bold">السلة فاضية</p>
        <Link href="/shop" className="btn btn-primary mt-5">تسوّقي لوازم الفرح</Link>
      </div>
    );

  function submit(form: FormData) {
    setError("");
    const data = Object.fromEntries(form.entries()) as Record<string, string>;
    start(async () => {
      const r = await placeOrder({ ...data, lines: cart.lines.map((l) => ({ productId: l.productId, qty: l.qty, names: l.names })) });
      if (!r.ok) return setError(r.error);
      cart.clear();
      router.push(`/order/${r.id}`);
    });
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <ul className="flex flex-col divide-y divide-line">
        {cart.lines.map((l) => (
          <li key={l.key} className="flex gap-4 py-5">
            <div className="size-24 shrink-0 overflow-hidden rounded-2xl bg-blush">
              { }
              {l.image && <img src={l.image} alt="" className="size-full object-cover" />}
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <Link href={`/product/${l.productId}`} className="font-bold hover:text-wine">{l.name}</Link>
              {l.names && <span className="text-[14px] text-wine">الأسماء: {l.names}</span>}
              <span className="text-[14px] text-muted">{l.price != null ? money(l.price) : "السعر عند الطلب"}</span>
              <div className="mt-auto flex items-center gap-3">
                <div className="flex items-center rounded-full border border-line">
                  <button aria-label="زيادة" className="p-2" onClick={() => cart.setQty(l.key, l.qty + 1)}><Plus size={14} /></button>
                  <span className="min-w-6 text-center text-[14px] font-bold">{l.qty}</span>
                  <button aria-label="إنقاص" className="p-2" onClick={() => cart.setQty(l.key, l.qty - 1)}><Minus size={14} /></button>
                </div>
                <button aria-label="حذف" className="p-2 text-muted hover:text-danger" onClick={() => cart.remove(l.key)}><Trash2 size={16} /></button>
              </div>
            </div>
            {l.price != null && <span className="font-bold">{money(l.price * l.qty)}</span>}
          </li>
        ))}
      </ul>

      <form action={submit} className="flex flex-col gap-3 self-start rounded-3xl border border-line bg-card p-6">
        <h2 className="text-[20px] font-extrabold">معلومات التوصيل</h2>
        <input name="name" required className="field" placeholder="الاسم" autoComplete="name" />
        <input name="phone" required className="field" placeholder="رقم الجوال" inputMode="tel" autoComplete="tel" dir="ltr" />
        <input name="city" required className="field" placeholder="المدينة" />
        <input name="address" required className="field" placeholder="العنوان بالتفصيل" autoComplete="street-address" />
        <textarea name="note" className="field min-h-20" placeholder="ملاحظات (موعد العرس، ألوان…)" />
        <div className="mt-2 flex items-center justify-between border-t border-line pt-4">
          <span>المجموع</span>
          <span className="text-[22px] font-extrabold text-wine">{cart.total != null ? money(cart.total) : "بنأكده معك"}</span>
        </div>
        <p className="text-[13px] text-muted">الدفع عند الاستلام. بنتواصل معك لتأكيد الطلب{cart.total == null ? " والسعر" : ""}.</p>
        {error && <p className="rounded-xl bg-danger/10 px-3 py-2 text-[14px] text-danger" role="alert">{error}</p>}
        <button className="btn btn-primary justify-center" disabled={pending}>{pending ? "عم نبعت الطلب…" : "أكّدي الطلب"}</button>
      </form>
    </div>
  );
}
