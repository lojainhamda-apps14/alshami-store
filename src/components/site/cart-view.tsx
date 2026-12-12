"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "./cart";
import { money } from "@/lib/money";
import { asset } from "@/lib/paths";

// Checkout sends the whole order to the shop's WhatsApp (works on the static site too).
export function CartView({ whatsapp }: { whatsapp: string }) {
  const cart = useCart();
  const [error, setError] = useState("");
  const [sent, setSent] = useState<string | null>(null);

  if (sent)
    return (
      <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-4 text-center">
        <CheckCircle2 size={56} className="text-wine" />
        <p className="title-script text-[40px]">ألف مبروك!</p>
        <p className="text-muted">انفتح واتساب وفيه تفاصيل طلبك، اكبسي «إرسال» وبنتواصل معك لتأكيده.</p>
        <a href={sent} target="_blank" rel="noopener" className="btn btn-primary">إذا ما انفتح واتساب، اكبسي هون</a>
        <Link href="/shop" className="text-wine underline">رجوع للمتجر</Link>
      </div>
    );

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
    const f = (k: string) => String(form.get(k) ?? "").trim();
    if (!/^[0-9+\-\s]{7,20}$/.test(f("phone"))) return setError("رقم الجوال مش صحيح");
    if (!whatsapp) return setError("رقم واتساب المحل مش مضبوط");
    const msg = [
      "مرحبا، بدي أطلب:",
      ...cart.lines.map((l) => `• ${l.name} × ${l.qty}${l.names ? ` (الأسماء: ${l.names})` : ""}${l.price != null ? ` = ${money(l.price * l.qty)}` : ""}`),
      cart.total != null ? `المجموع: ${money(cart.total)}` : "المجموع: بنأكده معكم",
      "",
      `الاسم: ${f("name")}`,
      `الجوال: ${f("phone")}`,
      `العنوان: ${f("city")} – ${f("address")}`,
      f("note") ? `ملاحظات: ${f("note")}` : "",
    ].filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener");
    cart.clear();
    setSent(url);
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <ul className="flex flex-col divide-y divide-line">
        {cart.lines.map((l) => (
          <li key={l.key} className="flex gap-4 py-5">
            <div className="size-24 shrink-0 overflow-hidden rounded-2xl bg-blush">
              { }
              {l.image && <img src={asset(l.image)} alt="" className="size-full object-cover" />}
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
        <p className="text-[13px] text-muted">الدفع عند الاستلام. الطلب بيوصلنا على واتساب وبنتواصل معك لتأكيده{cart.total == null ? " والسعر" : ""}.</p>
        {error && <p className="rounded-xl bg-danger/10 px-3 py-2 text-[14px] text-danger" role="alert">{error}</p>}
        <button className="btn btn-primary justify-center">أرسلي الطلب على واتساب</button>
      </form>
    </div>
  );
}
