"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Pencil, Plus } from "lucide-react";
import type { CardProduct } from "@/lib/data";
import { money } from "@/lib/money";
import { cn } from "@/lib/cn";
import { useCart } from "./cart";
import { asset } from "@/lib/paths";

export function ProductCard({ p, admin }: { p: CardProduct; admin?: boolean }) {
  const cart = useCart();
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const id = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(id);
  }, [added]);
  const onSale = p.price != null && p.salePrice != null && p.salePrice < p.price;

  return (
    <article className="group relative flex min-w-0 flex-col">
      <Link href={`/product/${p.id}`} className="relative block aspect-square overflow-hidden rounded-[20px] bg-blush">
        {p.image ? (
          <img src={asset(p.image)} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <span className="title-script absolute inset-0 grid place-items-center text-6xl text-wine/30">{p.name.slice(0, 1)}</span>
        )}
        {onSale && <span className="absolute start-3 top-3 rounded-full bg-wine px-3 py-1 text-[12px] font-bold text-on-wine">تخفيض</span>}
        {p.personalizable && <span className="absolute end-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[12px] font-bold text-wine">بالاسم</span>}
      </Link>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link href={`/product/${p.id}`} className="line-clamp-2 text-[16px] font-bold leading-snug hover:text-wine">
            {p.name}
          </Link>
          <div className="mt-1 flex flex-wrap items-baseline gap-2 text-[14px]">
            {p.pay == null ? (
              <span className="text-muted">السعر عند الطلب</span>
            ) : (
              <>
                <span className="font-bold text-wine">{money(p.pay)}</span>
                {onSale && <s className="text-[13px] text-muted">{money(p.price!)}</s>}
              </>
            )}
          </div>
          {admin && (
            <Link href={`/admin/products/${p.id}`} className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-[12px] font-bold text-white hover:bg-wine">
              <Pencil className="h-3 w-3" /> تعديل المنتج
            </Link>
          )}
        </div>
        {p.personalizable ? (
          <Link href={`/product/${p.id}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-wine text-on-wine hover:bg-wine-hover" aria-label={`اطلبي ${p.name} بالاسم`} title="اختاري الأسماء">
            <Plus className="h-5 w-5" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => {
              cart.add({ productId: p.id, name: p.name, image: p.image, price: p.pay, qty: 1, names: "" });
              setAdded(true);
            }}
            className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full text-on-wine transition-colors", added ? "bg-ok" : "bg-wine hover:bg-wine-hover")}
            aria-label={`أضيفي ${p.name} للسلة`}
            title="أضيفي للسلة"
          >
            {added ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
          </button>
        )}
      </div>
    </article>
  );
}
