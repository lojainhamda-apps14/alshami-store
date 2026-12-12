"use client";

import { useState } from "react";
import { Check, MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "./cart";
import { money } from "@/lib/money";
import { cn } from "@/lib/cn";
import { asset } from "@/lib/paths";

type Prod = { id: string; name: string; image: string | null; price: number | null; salePrice: number | null; pay: number | null; personalizable: boolean };

export function BuyBox({ product: p, whatsapp }: { product: Prod; whatsapp: string | null }) {
  const cart = useCart();
  const [qty, setQty] = useState(1);
  const [names, setNames] = useState("");
  const [added, setAdded] = useState(false);
  const onSale = p.price != null && p.pay != null && p.pay < p.price;

  function add() {
    cart.add({ productId: p.id, name: p.name, image: p.image, price: p.pay, qty, names: p.personalizable ? names : "" });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-baseline gap-3">
        {p.pay != null ? (
          <>
            <span className="text-[28px] font-extrabold text-wine">{money(p.pay)}</span>
            {onSale && <span className="text-muted line-through">{money(p.price!)}</span>}
          </>
        ) : (
          <span className="text-[20px] font-bold text-wine">السعر عند الطلب</span>
        )}
      </div>

      {p.personalizable && (
        <label className="flex flex-col gap-2 rounded-2xl bg-blush p-4">
          <span className="font-bold">الأسماء على القطعة</span>
          <input
            className="field"
            value={names}
            maxLength={60}
            onChange={(e) => setNames(e.target.value)}
            placeholder="مثلاً: محمد & آية"
          />
          <span className="text-[13px] text-muted">بنتواصل معك قبل التنفيذ لنأكد الخط واللون.</span>
          {names.trim() && (
            <span className="mt-1 rounded-xl bg-card py-4 text-center text-[30px] text-wine" style={{ fontFamily: "var(--font-aref-ruqaa)" }}>
              {names}
            </span>
          )}
        </label>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-full border border-line-strong">
          <button type="button" aria-label="زيادة" className="p-3 hover:text-wine" onClick={() => setQty((q) => Math.min(99, q + 1))}>
            <Plus size={16} />
          </button>
          <span className="min-w-8 text-center font-bold" aria-live="polite">{qty}</span>
          <button type="button" aria-label="إنقاص" className="p-3 hover:text-wine" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            <Minus size={16} />
          </button>
        </div>
        <button type="button" onClick={add} className={cn("btn btn-primary flex-1 justify-center", added && "bg-ok")}>
          {added ? <Check size={18} /> : <ShoppingBag size={18} />}
          {added ? "انضافت للسلة" : "أضيفي للسلة"}
        </button>
      </div>
      {whatsapp && (
        <a href={whatsapp} target="_blank" rel="noopener" className="btn btn-ghost justify-center">
          <MessageCircle size={18} /> اسألي على واتساب
        </a>
      )}
    </div>
  );
}

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  if (!images.length) return <div className="aspect-square rounded-3xl bg-blush" />;
  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-3xl bg-blush">
        { }
        <img src={asset(images[i])} alt={name} className="aspect-square w-full object-cover" />
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((src, n) => (
            <button
              key={src + n}
              type="button"
              onClick={() => setI(n)}
              aria-label={`صورة ${n + 1}`}
              className={cn("size-20 shrink-0 overflow-hidden rounded-xl border-2", n === i ? "border-wine" : "border-transparent")}
            >
              { }
              <img src={asset(src)} alt="" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
