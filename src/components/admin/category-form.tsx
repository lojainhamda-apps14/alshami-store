"use client";

import { useActionState, useEffect, useRef } from "react";
import { deleteCategory, saveCategory } from "@/app/actions/admin";
import { ImageField } from "./image-field";

type C = { id: string; name: string; slug: string; description: string | null; image: string | null; sortOrder: number; count: number };

export function CategoryForm({ cat }: { cat: C | null }) {
  const [msg, action, pending] = useActionState(saveCategory.bind(null, cat?.id ?? null), null);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!cat && msg?.includes("✓")) form.current?.reset(); // clear the "new" form after adding
  }, [msg, cat]);
  return (
    <form
      ref={form}
      action={action}
      className="grid gap-4 rounded-3xl border border-line bg-card p-5 sm:grid-cols-[180px_1fr]"
    >
      <ImageField name="image" value={cat?.image ?? null} label="صورة القسم" aspect="aspect-[3/4]" />
      <div className="flex flex-col gap-3">
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_90px]">
          <label className="flex flex-col gap-1 text-[14px]">
            الاسم *
            <input name="name" required defaultValue={cat?.name} className="field" />
          </label>
          <label className="flex flex-col gap-1 text-[14px]">
            الرابط <span className="text-[12px] text-muted">(اختياري)</span>
            <input name="slug" defaultValue={cat?.slug} className="field" dir="ltr" placeholder="candles" />
          </label>
          <label className="flex flex-col gap-1 text-[14px]">
            الترتيب
            <input name="sortOrder" type="number" defaultValue={cat?.sortOrder ?? 0} className="field" />
          </label>
        </div>
        <label className="flex flex-col gap-1 text-[14px]">
          وصف قصير
          <input name="description" defaultValue={cat?.description ?? ""} className="field" />
        </label>
        <div className="mt-auto flex flex-wrap items-center gap-3">
          <button className="btn btn-primary" disabled={pending}>{pending ? "…" : cat ? "احفظي" : "أضيفي القسم"}</button>
          {msg && <span className={msg.includes("✓") ? "text-emerald-700" : "text-danger"}>{msg}</span>}
          {cat && (
            <>
              <span className="text-[14px] text-muted">{cat.count} منتج</span>
              <a href={`/shop?cat=${cat.slug}`} target="_blank" className="text-[14px] text-wine underline">شوفيه</a>
              <button
                type="button"
                className="ms-auto text-[14px] text-danger"
                onClick={async () => {
                  if (confirm(`حذف قسم «${cat.name}»؟ المنتجات اللي فيه بتضل بس بدون قسم.`)) await deleteCategory(cat.id);
                }}
              >
                حذف القسم
              </button>
            </>
          )}
        </div>
      </div>
    </form>
  );
}
