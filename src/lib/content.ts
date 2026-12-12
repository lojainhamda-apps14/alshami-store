// Everything on the home page that the admin edits (texts, links, photos, which sections show),
// stored as one JSON setting. Missing or broken values fall back to the defaults below.

import { z } from "zod";

export const KOSHA_SLOTS = ["backdrop", "sign", "drapes", "roses", "candles", "cushions", "tarboush", "trays", "basket", "umbrella"] as const;
export type KoshaSlot = (typeof KOSHA_SLOTS)[number];

export const SLOT_NAMES: Record<KoshaSlot, string> = {
  backdrop: "خلفيات التطريز",
  sign: "التعليقات",
  drapes: "الستائر والأقمشة",
  roses: "الورود",
  candles: "الشموع",
  cushions: "المخدات المطرّزة",
  tarboush: "الطرابيش والجرار",
  trays: "صواني الحنّة",
  basket: "سلال الحنّة",
  umbrella: "شمسيات الزفّة",
};

const text = (max: number) => z.string().trim().max(max);
const link = z
  .string()
  .trim()
  .max(300)
  .refine((v) => v === "" || v.startsWith("/") || v.startsWith("#") || v.startsWith("https://"), "الرابط لازم يبدأ بـ / أو https://");
const image = z.string().trim().max(500).nullable();

export const contentSchema = z.object({
  store: z.object({
    name: text(60),
    tagline: text(120),
    phone: text(30),
    /** International digits for wa.me, e.g. 970598646664. */
    whatsapp: z.string().trim().regex(/^\d{0,15}$/, "رقم الواتساب أرقام فقط بالصيغة الدولية"),
    instagram: text(60),
    addresses: z.array(text(160)).max(4),
  }),
  hero: z.object({
    title: text(80),
    text: text(240),
    cta: text(40),
    ctaHref: link,
    cta2: text(40),
    cta2Href: link,
    /** Real kosha photo instead of the drawing. */
    photo: image,
    pieces: z
      .array(z.object({ slot: z.enum(KOSHA_SLOTS), label: text(40), href: link, visible: z.boolean() }))
      .max(KOSHA_SLOTS.length),
  }),
  perks: z.object({ visible: z.boolean(), items: z.array(text(60)).max(6) }),
  categories: z.object({ visible: z.boolean(), title: text(60), text: text(200) }),
  best: z.object({ visible: z.boolean(), title: text(60), count: z.number().int().min(4).max(24) }),
  packages: z.object({
    visible: z.boolean(),
    title: text(60),
    text: text(200),
    items: z
      .array(z.object({ id: z.string().max(40), title: text(60), text: text(200), price: text(30), image, href: link }))
      .max(6),
  }),
  studio: z.object({ visible: z.boolean(), title: text(80), text: text(240), note: text(40), examples: z.array(z.string().max(500)).max(6) }),
  closing: z.object({ visible: z.boolean(), title: text(80), text: text(200), cta: text(40) }),
});

export type SiteContent = z.infer<typeof contentSchema>;

export const DEFAULT_CONTENT: SiteContent = {
  store: {
    name: "الشامي",
    tagline: "للوازم الأفراح والهدايا",
    phone: "0598-646664",
    whatsapp: "970598646664",
    instagram: "alshami_afrah_gifts",
    addresses: ["جنين – شارع أبو بكر – كراج أبو داوود", "جنين – شارع الناصرة – مقابل شوادر اليموني"],
  },
  hero: {
    title: "لكلّ فرحٍ تفاصيله",
    text: "كل لوازم الحنّة والزفّة والتوزيعات، وبنكتب أسامي العرسان على كل قطعة.",
    cta: "تسوّقي لوازم الفرح",
    ctaHref: "/shop",
    cta2: "اطلبي باسم العرسان",
    cta2Href: "#studio",
    photo: null,
    pieces: KOSHA_SLOTS.map((slot) => ({ slot, label: "", href: "", visible: true })),
  },
  perks: { visible: true, items: ["تطريز وطباعة بالاسم", "توصيل لكل المناطق", "دفع عند الاستلام", "طلبات خاصة على واتساب"] },
  categories: { visible: true, title: "لوازم فرحكم", text: "" },
  best: { visible: true, title: "الأكثر طلباً", count: 8 },
  packages: {
    visible: true,
    title: "باقات جاهزة",
    text: "اختاري الباقة بكبسة وحدة بدل ما تجمعي القطع لحالك.",
    items: [
      { id: "henna", title: "باقة الحنّة", text: "سلة حنّة · شمعتين مطرّزات · طوق مطرّز", price: "", image: "/uploads/seed/p11.jpg", href: "" },
      { id: "zaffa", title: "باقة الزفّة", text: "عصا ليرات · طربوش العريس · شمعتين زفّة", price: "", image: "/uploads/seed/p9.jpg", href: "" },
      { id: "favors", title: "باقة التوزيعات", text: "سلال صغيرة · أكياس · بطاقات بالاسم", price: "", image: "/uploads/seed/p20.jpg", href: "" },
    ],
  },
  studio: {
    visible: true,
    title: "أسامي العرسان على كل قطعة",
    text: "اكتبي الأسماء وشوفيها قبل ما تطلبي: على المنشفة، الطربوش، الشمعة، عباية العريس أو التعليقة.",
    note: "",
    examples: ["/uploads/seed/p27.jpg", "/uploads/seed/p21.jpg", "/uploads/seed/p22.jpg"],
  },
  closing: { visible: true, title: "نحضّر تفاصيلكم… وأنتم عيشوا فرحتكم", text: "", cta: "اطلبي عبر واتساب" },
};

/** Saved JSON → content, filling anything missing or invalid from the defaults (section by section). */
export function parseContent(raw: string | null | undefined): SiteContent {
  if (!raw) return DEFAULT_CONTENT;
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch {
    return DEFAULT_CONTENT;
  }
  const out = { ...DEFAULT_CONTENT } as Record<string, unknown>;
  for (const key of Object.keys(contentSchema.shape) as (keyof SiteContent)[]) {
    const r = contentSchema.shape[key].safeParse(data[key]);
    if (r.success) out[key] = r.data;
  }
  const c = out as SiteContent;
  // Every scene piece exists exactly once, in drawing order.
  c.hero = { ...c.hero, pieces: KOSHA_SLOTS.map((slot) => c.hero.pieces.find((p) => p.slot === slot) ?? { slot, label: "", href: "", visible: true }) };
  return c;
}

export function whatsappLink(c: SiteContent, message?: string): string | null {
  if (!c.store.whatsapp) return null;
  return `https://wa.me/${c.store.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
