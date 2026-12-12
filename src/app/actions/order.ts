"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { unitPrice } from "@/lib/money";

const input = z.object({
  name: z.string().trim().min(2, "اكتبي الاسم").max(80),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,20}$/, "رقم الجوال مش صحيح"),
  city: z.string().trim().min(2, "اكتبي المدينة").max(60),
  address: z.string().trim().min(3, "اكتبي العنوان").max(200),
  note: z.string().trim().max(500).optional(),
  lines: z
    .array(z.object({ productId: z.string().max(40), qty: z.number().int().min(1).max(99), names: z.string().trim().max(60) }))
    .min(1, "السلة فاضية")
    .max(50),
});

export type OrderResult = { ok: true; id: string } | { ok: false; error: string };

export async function placeOrder(raw: unknown): Promise<OrderResult> {
  const parsed = input.safeParse(raw);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "البيانات ناقصة" };
  const d = parsed.data;

  // Prices come from the database, never from the browser.
  const products = await db.product.findMany({ where: { id: { in: d.lines.map((l) => l.productId) }, active: true } });
  const byId = new Map(products.map((p) => [p.id, p]));
  const items = d.lines
    .filter((l) => byId.has(l.productId))
    .map((l) => {
      const p = byId.get(l.productId)!;
      return { productId: p.id, name: p.name, qty: l.qty, names: l.names, price: unitPrice(p) };
    });
  if (!items.length) return { ok: false, error: "المنتجات اللي بالسلة ما عادت متوفرة" };
  const total = items.some((i) => i.price == null) ? null : items.reduce((n, i) => n + (i.price ?? 0) * i.qty, 0);

  for (let attempt = 0; attempt < 3; attempt++) {
    const last = await db.order.findFirst({ orderBy: { number: "desc" }, select: { number: true } });
    try {
      const order = await db.order.create({
        data: { number: (last?.number ?? 1000) + 1, name: d.name, phone: d.phone, city: d.city, address: d.address, note: d.note || null, items: JSON.stringify(items), total },
      });
      return { ok: true, id: order.id };
    } catch {
      // Another order took this number at the same moment: try the next one.
    }
  }
  return { ok: false, error: "صار خطأ، جربي كمان مرة" };
}
