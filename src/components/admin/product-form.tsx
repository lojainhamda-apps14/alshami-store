"use client";

import { useActionState } from "react";
import Link from "next/link";
import { saveProduct, deleteProduct } from "@/app/actions/admin";
import { ImagesField } from "./image-field";

type P = {
  id: string;
  name: string;
  description: string | null;
  price: number | null;
  salePrice: number | null;
  categoryId: string | null;
  images: string[];
  featured: boolean;
  personalizable: boolean;
  active: boolean;
  sortOrder: number;
};

export function ProductForm({ product, categories }: { product: P | null; categories: { id: string; name: string }[] }) {
  const [error, action, pending] = useActionState(saveProduct.bind(null, product?.id ?? null), null);
  const p = product;
  return (
    <form action={action} className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <div className="flex flex-col gap-4 rounded-3xl border border-line bg-card p-6">
        <label className="flex flex-col gap-1 text-[14px]">
          اسم المنتج *
          <input name="name" required defaultValue={p?.name} className="field" placeholder="مثلاً: سلة حنّة مطرّزة" />
        </label>
        <label className="flex flex-col gap-1 text-[14px]">
          الوصف
          <textarea name="description" defaultValue={p?.description ?? ""} className="field min-h-36" placeholder="المقاس، الألوان المتوفرة، مدة التجهيز…" />
        </label>
        <ImagesField name="images" initial={p?.images ?? []} />
      </div>

      <div className="flex flex-col gap-4 self-start rounded-3xl border border-line bg-card p-6">
        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1 text-[14px]">
            السعر ₪
            <input name="price" type="number" min="0" step="0.5" defaultValue={p?.price ?? ""} className="field" placeholder="فاضي = عند الطلب" />
          </label>
          <label className="flex flex-col gap-1 text-[14px]">
            سعر التخفيض ₪
            <input name="salePrice" type="number" min="0" step="0.5" defaultValue={p?.salePrice ?? ""} className="field" />
          </label>
        </div>
        <label className="flex flex-col gap-1 text-[14px]">
          القسم
          <select name="categoryId" defaultValue={p?.categoryId ?? ""} className="field">
            <option value="">بدون قسم</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-[14px]">
          الترتيب <span className="text-[12px] text-muted">(الرقم الأصغر بيطلع أول)</span>
          <input name="sortOrder" type="number" defaultValue={p?.sortOrder ?? 0} className="field" />
        </label>
        <Check name="active" label="ظاهر بالموقع" on={p?.active ?? true} />
        <Check name="featured" label="من «الأكثر طلباً» بالرئيسية" on={p?.featured ?? false} />
        <Check name="personalizable" label="بينكتب عليه اسم (الزبون بيكتب الأسماء)" on={p?.personalizable ?? false} />
        {error && <p className="rounded-xl bg-danger/10 px-3 py-2 text-[14px] text-danger" role="alert">{error}</p>}
        <button className="btn btn-primary justify-center" disabled={pending}>{pending ? "عم يحفظ…" : p ? "احفظي التعديلات" : "أضيفي المنتج"}</button>
        <div className="flex items-center justify-between text-[14px]">
          <Link href="/admin/products" className="text-muted hover:text-wine">رجوع</Link>
          {p && (
            <>
              <Link href={`/product/${p.id}`} target="_blank" className="text-wine underline">شوفيه بالموقع</Link>
              <button
                type="button"
                className="text-danger"
                onClick={async () => {
                  if (confirm(`حذف «${p.name}» نهائياً؟`)) await deleteProduct(p.id);
                }}
              >
                حذف
              </button>
            </>
          )}
        </div>
      </div>
    </form>
  );
}

function Check({ name, label, on }: { name: string; label: string; on: boolean }) {
  return (
    <label className="flex items-center gap-2 text-[15px]">
      <input type="checkbox" name={name} defaultChecked={on} className="size-4 accent-[var(--wine)]" />
      {label}
    </label>
  );
}
