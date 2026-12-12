"use server";

import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { contentSchema, KOSHA_SLOTS } from "@/lib/content";

function refreshSite() {
  revalidatePath("/", "layout");
}

// ---------- uploads ----------
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif", "image/avif": "avif" };
const MAX_BYTES = 8 * 1024 * 1024;

export async function uploadImage(form: FormData): Promise<{ url?: string; error?: string }> {
  await requireAdmin();
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "اختاري صورة" };
  const ext = TYPES[file.type];
  if (!ext) return { error: "الصورة لازم تكون JPG أو PNG أو WEBP" };
  if (file.size > MAX_BYTES) return { error: "الصورة أكبر من 8MB" };
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const name = `${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.${ext}`;
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return { url: `/uploads/${name}` };
}

// ---------- products ----------
const img = z.string().regex(/^(\/uploads\/[\w./-]+|https:\/\/\S+)$/).max(500);
const money = z.preprocess((v) => (v === "" || v == null ? null : Number(v)), z.number().min(0).max(1_000_000).nullable());

const productInput = z.object({
  name: z.string().trim().min(2, "اكتبي اسم المنتج").max(120),
  description: z.string().trim().max(4000),
  price: money,
  salePrice: money,
  categoryId: z.string().max(40),
  images: z.array(img).max(12),
  featured: z.boolean(),
  personalizable: z.boolean(),
  active: z.boolean(),
  sortOrder: z.preprocess((v) => Number(v || 0), z.number().int().min(-9999).max(9999)),
});

export async function saveProduct(id: string | null, _: string | null, form: FormData): Promise<string | null> {
  await requireAdmin();
  let images: unknown = [];
  try {
    images = JSON.parse(String(form.get("images") ?? "[]"));
  } catch {}
  const r = productInput.safeParse({
    name: form.get("name"),
    description: form.get("description") ?? "",
    price: form.get("price"),
    salePrice: form.get("salePrice"),
    categoryId: form.get("categoryId") ?? "",
    images,
    featured: form.get("featured") === "on",
    personalizable: form.get("personalizable") === "on",
    active: form.get("active") === "on",
    sortOrder: form.get("sortOrder"),
  });
  if (!r.success) return r.error.issues[0]?.message ?? "في حقل غلط";
  const d = r.data;
  const data = {
    name: d.name,
    description: d.description || null,
    price: d.price,
    salePrice: d.salePrice,
    categoryId: d.categoryId || null,
    images: JSON.stringify(d.images),
    featured: d.featured,
    personalizable: d.personalizable,
    active: d.active,
    sortOrder: d.sortOrder,
  };
  if (id) await db.product.update({ where: { id }, data });
  else await db.product.create({ data });
  refreshSite();
  redirect("/admin/products?saved=1");
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  await db.product.delete({ where: { id } }).catch(() => null);
  refreshSite();
  redirect("/admin/products");
}

export async function toggleProduct(id: string, field: "active" | "featured") {
  await requireAdmin();
  const p = await db.product.findUnique({ where: { id }, select: { active: true, featured: true } });
  if (!p) return;
  await db.product.update({ where: { id }, data: { [field]: !p[field] } });
  refreshSite();
  revalidatePath("/admin/products");
}

// ---------- categories ----------
function slugify(s: string) {
  const base = s.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
  return base || `cat-${randomBytes(3).toString("hex")}`;
}

const categoryInput = z.object({
  name: z.string().trim().min(2, "اكتبي اسم القسم").max(60),
  slug: z.string().trim().max(60),
  description: z.string().trim().max(300),
  image: z.union([img, z.literal("")]),
  sortOrder: z.preprocess((v) => Number(v || 0), z.number().int().min(-9999).max(9999)),
});

export async function saveCategory(id: string | null, _: string | null, form: FormData): Promise<string | null> {
  await requireAdmin();
  const r = categoryInput.safeParse({
    name: form.get("name"),
    slug: form.get("slug") ?? "",
    description: form.get("description") ?? "",
    image: form.get("image") ?? "",
    sortOrder: form.get("sortOrder"),
  });
  if (!r.success) return r.error.issues[0]?.message ?? "في حقل غلط";
  const d = r.data;
  const slug = slugify(d.slug || d.name);
  const clash = await db.category.findFirst({ where: { slug, NOT: id ? { id } : undefined } });
  if (clash) return "في قسم ثاني بنفس الرابط، غيّري الاسم أو الرابط";
  const data = { name: d.name, slug, description: d.description || null, image: d.image || null, sortOrder: d.sortOrder };
  if (id) await db.category.update({ where: { id }, data });
  else await db.category.create({ data });
  refreshSite();
  revalidatePath("/admin/categories");
  return id ? "تم الحفظ ✓" : "تمت الإضافة ✓";
}

export async function deleteCategory(id: string) {
  await requireAdmin();
  // Products stay, they just become uncategorised (onDelete: SetNull).
  await db.category.delete({ where: { id } }).catch(() => null);
  refreshSite();
  revalidatePath("/admin/categories");
}

// ---------- home page content ----------
export async function saveContent(json: string): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin();
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return { ok: false, error: "البيانات تالفة" };
  }
  const r = contentSchema.safeParse(data);
  if (!r.success) {
    const i = r.error.issues[0];
    return { ok: false, error: `${i?.path.join(" › ")}: ${i?.message}` };
  }
  const value = { ...r.data, hero: { ...r.data.hero, pieces: r.data.hero.pieces.filter((p) => KOSHA_SLOTS.includes(p.slot)) } };
  await db.setting.upsert({ where: { key: "site" }, update: { value: JSON.stringify(value) }, create: { key: "site", value: JSON.stringify(value) } });
  refreshSite();
  return { ok: true };
}

// ---------- orders ----------
const STATUSES = ["NEW", "CONFIRMED", "DELIVERED", "CANCELLED"] as const;

export async function setOrderStatus(id: string, status: string) {
  await requireAdmin();
  if (!STATUSES.includes(status as (typeof STATUSES)[number])) return;
  await db.order.update({ where: { id }, data: { status } });
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
}
