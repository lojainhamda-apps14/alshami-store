import "server-only";
import { cache } from "react";
import { db } from "./db";
import { parseContent, type SiteContent } from "./content";
import { parseImages, unitPrice } from "./money";

export const getContent = cache(async (): Promise<SiteContent> => {
  const row = await db.setting.findUnique({ where: { key: "site" } });
  return parseContent(row?.value);
});

export const getCategories = cache(async () => {
  const cats = await db.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: { _count: { select: { products: { where: { active: true } } } } },
  });
  return cats.map((c) => ({ id: c.id, name: c.name, slug: c.slug, description: c.description, image: c.image, count: c._count.products }));
});

export type CardProduct = {
  id: string;
  name: string;
  price: number | null;
  salePrice: number | null;
  pay: number | null;
  image: string | null;
  images: string[];
  categoryName: string | null;
  personalizable: boolean;
};

type Row = {
  id: string;
  name: string;
  price: number | null;
  salePrice: number | null;
  images: string;
  personalizable: boolean;
  category: { name: string } | null;
};

export function toCard(p: Row): CardProduct {
  const images = parseImages(p.images);
  return {
    id: p.id,
    name: p.name,
    price: p.price,
    salePrice: p.salePrice,
    pay: unitPrice(p),
    image: images[0] ?? null,
    images,
    categoryName: p.category?.name ?? null,
    personalizable: p.personalizable,
  };
}

export const SORTS = { new: "الأحدث", "price-asc": "السعر: من الأقل", "price-desc": "السعر: من الأعلى", name: "الاسم" } as const;
export type Sort = keyof typeof SORTS;

export async function getProducts(opts: { categoryId?: string; q?: string; featured?: boolean; sort?: Sort; take?: number } = {}) {
  const rows = await db.product.findMany({
    where: {
      active: true,
      ...(opts.categoryId ? { categoryId: opts.categoryId } : {}),
      ...(opts.featured ? { featured: true } : {}),
      ...(opts.q ? { OR: [{ name: { contains: opts.q } }, { description: { contains: opts.q } }] } : {}),
    },
    include: { category: { select: { name: true } } },
    orderBy: opts.sort === "name" ? { name: "asc" } : [{ sortOrder: "asc" }, { createdAt: "desc" }],
    take: opts.take,
  });
  const cards = rows.map(toCard);
  if (opts.sort === "price-asc" || opts.sort === "price-desc") {
    const dir = opts.sort === "price-asc" ? 1 : -1;
    // Products without a price go last either way.
    cards.sort((a, b) => (a.pay == null ? 1 : b.pay == null ? -1 : (a.pay - b.pay) * dir));
  }
  return cards;
}

export async function getProduct(id: string) {
  const p = await db.product.findFirst({ where: { id, active: true }, include: { category: { select: { name: true, slug: true } } } });
  if (!p) return null;
  return { ...toCard(p), description: p.description, categorySlug: p.category?.slug ?? null, categoryId: p.categoryId };
}
