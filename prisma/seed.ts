// Starter data for Al-Shami: categories, products with the shop's own photos, and the home page content.
// Safe to re-run: it only fills an empty database.
import { PrismaClient } from "@prisma/client";
import { DEFAULT_CONTENT } from "../src/lib/content";

const db = new PrismaClient();
const img = (n: number) => `/uploads/seed/p${n}.jpg`;

const CATS = [
  { slug: "zaffa", name: "عصي وشمسيات الزفّة", image: img(9), description: "شمسيات وعصي مزيّنة بالليرات لزفّة العرسان" },
  { slug: "tarboush", name: "الطرابيش", image: img(10), description: "طرابيش بكل الألوان، وبنكتب عليها الاسم" },
  { slug: "candles", name: "شموع الزفّة", image: img(12), description: "شموع طويلة مطرّزة ومزيّنة بالورد" },
  { slug: "henna-baskets", name: "سلال الحنّة", image: img(11), description: "سلال مخمل بشراشيب ذهبية لليلة الحنّة" },
  { slug: "signs", name: "التعليقات", image: img(15), description: "تعليقات «في بيتنا عرس» للباب والبيت" },
  { slug: "towels", name: "المناشف المطرّزة", image: img(21), description: "مناشف مطرّزة بالاسم أو «ألف مبروك»" },
  { slug: "abayas", name: "عبايات وطرابيش بالاسم", image: img(27), description: "عباية العريس مطرّزة بالاسم" },
  { slug: "favors", name: "سلال التوزيعات", image: img(20), description: "سلال وأكياس توزيعات مطرّزة" },
  { slug: "gifts", name: "هدايا العرسان", image: img(14), description: "هدايا وستاندات ولمسات للعرسان" },
];

type P = { cat: string; name: string; images: number[]; description: string; featured?: boolean; personalizable?: boolean };
const PRODUCTS: P[] = [
  { cat: "zaffa", name: "شمسية زفّة مخمل أحمر بالليرات", images: [9], description: "شمسية مخمل أحمر بكشكش ذهبي وليرات، لزفّة العريس والعروس.", featured: true },
  { cat: "tarboush", name: "طربوش العريس", images: [10], description: "متوفر أبيض، خمري، أحمر وكحلي. بنطبع أو بنطرّز الاسم عليه.", featured: true, personalizable: true },
  { cat: "candles", name: "شمعتين زفّة مطرّزات بالورد", images: [12], description: "زوج شموع طويلة، تطريز أحمر وورد جوري.", featured: true },
  { cat: "henna-baskets", name: "سلة حنّة مخمل بشراشيب ذهبية", images: [11], description: "متوفرة أبيض، خمري وكحلي، بيد مقوّسة وشراشيب ذهبية.", featured: true },
  { cat: "signs", name: "تعليقة «في بيتنا عريس»", images: [15], description: "تعليقة دائرية بإطار ذهبي وورد، بتنكتب «عريس» أو «عروس» أو الاسم.", featured: true, personalizable: true },
  { cat: "towels", name: "منشفة «ألف مبروك» مطرّزة ذهبي", images: [21], description: "منشفة بيضا بتطريز ذهبي، وبتنكتب عليها الأسماء.", featured: true, personalizable: true },
  { cat: "towels", name: "منشفة «ألف مبروك» بنفسجي", images: [22], description: "منشفة بتطريز ورد بنفسجي.", personalizable: true },
  { cat: "abayas", name: "عباية العريس مطرّزة بالاسم", images: [27], description: "عباية سودا بتطريز ذهبي: «عريسنا الغالي» والاسم.", featured: true, personalizable: true },
  { cat: "favors", name: "سلة توزيعات مطرّزة صغيرة", images: [20, 17], description: "سلال صغيرة بقماش التطريز والحطّة، لتوزيعات الحنّة والعرس.", featured: true },
  { cat: "favors", name: "سلة توزيعات بالحطّة", images: [16], description: "سلة صغيرة بنقشة الحطّة وإطار ذهبي." },
  { cat: "favors", name: "سلة توزيعات بيد خرز", images: [18], description: "سلة مطرّزة بيد من الخرز الأحمر." },
  { cat: "favors", name: "أكياس توزيعات قماش", images: [19], description: "أكياس قماش بألوان مختلفة، منها نقشة الحطّة." },
  { cat: "favors", name: "أكياس كرافت بشباك", images: [26], description: "أكياس كرافت بأحجام مختلفة لتغليف التوزيعات." },
  { cat: "favors", name: "مراوح توزيعات بيضا", images: [23], description: "مراوح دانتيل بيضا للتوزيع على المعازيم." },
  { cat: "gifts", name: "كاسات العرسان بالعلبة", images: [14], description: "كاستين بلباس العريس والعروس داخل علبة هدية.", featured: true },
  { cat: "gifts", name: "ستاند ذهب مع لوحة «ألف مبروك»", images: [13], description: "ستاند لعرض الذهب والخواتم يوم الخطبة أو العرس." },
  { cat: "gifts", name: "ورد صابون بالعلبة", images: [24], description: "ورد صابون بألوان مختلفة، للتوزيعات والهدايا." },
  { cat: "gifts", name: "زجاجات عطر كريستال", images: [29], description: "زجاجات عطر كريستال بغطاء ذهبي للتوزيعات." },
  { cat: "gifts", name: "صواني خشب للتقديم", images: [25], description: "صواني خشب بأحجام لتقديم الحلو والتوزيعات." },
];

async function main() {
  if ((await db.category.count()) === 0) {
    const ids: Record<string, string> = {};
    for (const [i, c] of CATS.entries()) ids[c.slug] = (await db.category.create({ data: { ...c, sortOrder: i } })).id;
    for (const [i, p] of PRODUCTS.entries()) {
      await db.product.create({
        data: {
          name: p.name,
          description: p.description,
          images: JSON.stringify(p.images.map(img)),
          categoryId: ids[p.cat],
          featured: !!p.featured,
          personalizable: !!p.personalizable,
          sortOrder: i,
        },
      });
    }
    console.log(`seeded ${CATS.length} categories, ${PRODUCTS.length} products`);
  } else console.log("categories exist, skipped catalog");

  await db.setting.upsert({ where: { key: "site" }, update: {}, create: { key: "site", value: JSON.stringify(DEFAULT_CONTENT) } });
}

main().finally(() => db.$disconnect());
