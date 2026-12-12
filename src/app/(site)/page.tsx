import Link from "next/link";
import { KoshaScene, type KoshaPiece } from "@/components/wedding/kosha-scene";
import { ArchesGrid, PackagesGrid, PerksStrip, WeddingHead } from "@/components/wedding/sections";
import { NamesStudio } from "@/components/wedding/studio";
import { ProductCard } from "@/components/site/product-card";
import { Editable } from "@/components/site/edit-link";
import { isAdmin } from "@/lib/auth";
import { SLOT_NAMES, whatsappLink, type KoshaSlot } from "@/lib/content";
import { getCategories, getContent, getProducts } from "@/lib/data";

export default async function HomePage() {
  const [c, cats, admin] = await Promise.all([getContent(), getCategories(), isAdmin()]);
  // "Most wanted" = featured products, topped up with the newest ones.
  const featured = await getProducts({ featured: true, take: c.best.count });
  const best = featured.length >= c.best.count ? featured : [...featured, ...(await getProducts({ take: c.best.count * 2 })).filter((p) => !featured.some((f) => f.id === p.id))].slice(0, c.best.count);

  const catBySlug = new Map(cats.map((x) => [x.slug, x]));
  const pieces: Partial<Record<KoshaSlot, KoshaPiece>> = {};
  for (const p of c.hero.pieces) {
    if (!p.visible) continue;
    pieces[p.slot] = { label: p.label || SLOT_NAMES[p.slot], href: p.href || "/shop" };
  }
  const wa = whatsappLink(c);

  return (
    <div>
      <Editable admin={admin} href="/admin/content#hero">
        <KoshaScene
          pieces={pieces}
          title={c.hero.title}
          text={c.hero.text || undefined}
          cta={c.hero.cta ? { label: c.hero.cta, href: c.hero.ctaHref || "/shop" } : undefined}
          cta2={c.hero.cta2 ? { label: c.hero.cta2, href: c.hero.cta2Href || "#studio" } : undefined}
          photo={c.hero.photo}
          dir="rtl"
          ariaLabel="كوشة ليلة حنّة مزيّنة"
        />
      </Editable>

      {c.perks.visible && (
        <Editable admin={admin} href="/admin/content#perks">
          <PerksStrip lines={c.perks.items.filter(Boolean)} />
        </Editable>
      )}

      {c.categories.visible && (
        <Editable admin={admin} href="/admin/categories">
          <ArchesGrid
            title={c.categories.title}
            text={c.categories.text || undefined}
            tiles={cats.map((x) => ({
              key: x.id,
              href: `/shop?cat=${x.slug}`,
              name: x.name,
              desc: x.description || (x.count > 0 ? `${x.count} منتج` : undefined),
              image: x.image,
            }))}
          />
        </Editable>
      )}

      {c.best.visible && best.length > 0 && (
        <Editable admin={admin} href="/admin/content#best">
          <section className="mx-auto mt-16 max-w-[1240px] px-4 md:mt-24">
            <WeddingHead title={c.best.title} link={{ href: "/shop", label: "كل المنتجات ←" }} />
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
              {best.map((p) => (
                <ProductCard key={p.id} p={p} admin={admin} />
              ))}
            </div>
          </section>
        </Editable>
      )}

      {c.packages.visible && c.packages.items.length > 0 && (
        <Editable admin={admin} href="/admin/content#packages">
          <PackagesGrid
            title={c.packages.title}
            text={c.packages.text || undefined}
            packs={c.packages.items.map((p) => ({
              key: p.id,
              title: p.title,
              text: p.text || undefined,
              note: p.price || undefined,
              image: p.image,
              cta: { label: "اطلبي الباقة", href: p.href || whatsappLink(c, `مرحبا، بدي أطلب ${p.title}`) || "/shop" },
            }))}
          />
        </Editable>
      )}

      {c.studio.visible && (
        <Editable admin={admin} href="/admin/content#studio">
          <NamesStudio
            title={c.studio.title}
            text={c.studio.text || undefined}
            note={c.studio.note || undefined}
            cta={wa ? { label: "اطلبي عبر واتساب", href: wa } : { label: "تسوّقي القطع بالاسم", href: "/shop" }}
            examples={c.studio.examples.map((image, i) => ({ key: `${i}`, image, title: "نموذج من شغلنا" }))}
          />
        </Editable>
      )}

      {c.closing.visible && (
        <Editable admin={admin} href="/admin/content#closing">
          <section className="mt-16 bg-blush px-4 py-20 text-center md:mt-24">
            <h2 className="title-script mx-auto max-w-[22ch] text-[clamp(34px,4.6vw,60px)] leading-[1.3]">{c.closing.title}</h2>
            {c.closing.text && <p className="mx-auto mt-3 max-w-[56ch] text-muted">{c.closing.text}</p>}
            {c.store.addresses[0] && <p className="mt-3 text-muted">{c.store.addresses[0]}</p>}
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {wa && c.closing.cta && (
                <a href={wa} className="btn btn-primary !px-8">
                  {c.closing.cta}
                </a>
              )}
              <Link href="/shop" className="btn btn-ghost !px-8">
                تصفّحي المنتجات
              </Link>
            </div>
          </section>
        </Editable>
      )}

      {catBySlug.size === 0 && admin && (
        <p className="mx-auto mt-10 max-w-xl rounded-2xl border border-dashed border-line-strong p-6 text-center text-muted">
          ما في أقسام لسا. <Link href="/admin/categories" className="text-wine underline">أضيفي أول قسم</Link>
        </p>
      )}
    </div>
  );
}
