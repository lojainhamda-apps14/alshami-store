// Wedding storefront home sections (server components): services strip, category arches and packages.
// Text, photos and links all come from the shop layout, so the admin edits them in the live editor.

import Link from "next/link";
import { cn } from "@/lib/cn";
import { asset } from "@/lib/paths";

/** Thin strip of short promises under the hero ("✦ Names embroidered · Delivery · …"). */
export function PerksStrip({ lines }: { lines: string[] }) {
  if (lines.length === 0) return null;
  return (
    <div className="border-y border-line bg-card">
      <ul className="mx-auto flex max-w-[1240px] flex-wrap justify-center gap-x-9 gap-y-2 px-4 py-4 text-[15px] text-wine">
        {lines.map((l, i) => (
          <li key={i} className="flex items-center gap-2">
            <span aria-hidden>✦</span>
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WeddingHead({ title, text, link }: { title: string; text?: string; link?: { href: string; label: string } }) {
  return (
    <div className={cn("mb-8 flex flex-col gap-2", link ? "md:flex-row md:items-end md:justify-between" : "items-center text-center")}>
      <div>
        <h2 className="wedding-title text-[clamp(34px,4vw,52px)] leading-[1.2]">{title}</h2>
        {text && <p className="mt-2 max-w-[60ch] whitespace-pre-line text-muted">{text}</p>}
      </div>
      {link && (
        <Link href={link.href} className="shrink-0 text-[15px] text-wine hover:underline">
          {link.label}
        </Link>
      )}
    </div>
  );
}

export type ArchTile = { key: string; href: string; name: string; desc?: string; image: string | null };

/** Category cards shaped like arches: photo, name in the script face, short line. */
export function ArchesGrid({ id, title, text, tiles }: { id?: string; title: string; text?: string; tiles: ArchTile[] }) {
  if (tiles.length === 0) return null;
  return (
    <section id={id} className="mx-auto mt-16 max-w-[1240px] scroll-mt-32 px-4 md:mt-24">
      <WeddingHead title={title} text={text} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {tiles.map((c) => (
          <Link key={c.key} href={c.href} className="group block text-center text-ink">
            <span className="relative block aspect-[4/5] overflow-hidden rounded-t-full rounded-b-2xl border-2 border-line bg-card">
              {c.image ? (
                 
                <img src={asset(c.image)} alt={c.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <span className="wedding-title absolute inset-0 grid place-items-center bg-[var(--blush)] text-6xl text-wine/40">{c.name.slice(0, 1)}</span>
              )}
            </span>
            <span className="wedding-title mt-3 block text-[clamp(22px,2.4vw,28px)] leading-tight">{c.name}</span>
            {c.desc && <span className="mt-1 block text-[14px] text-wine">{c.desc}</span>}
          </Link>
        ))}
      </div>
    </section>
  );
}

export type PackCard = { key: string; title: string; text?: string; note?: string; image: string | null; cta?: { label: string; href: string } };

/** Ready-made package cards; the middle one is highlighted. */
export function PackagesGrid({ title, text, packs }: { title: string; text?: string; packs: PackCard[] }) {
  if (packs.length === 0) return null;
  const featured = packs.length >= 3 ? 1 : -1;
  return (
    <section className="mt-16 bg-[var(--blush)] px-4 py-16 md:mt-24 md:py-20">
      <div className="mx-auto max-w-[1240px]">
        <WeddingHead title={title} text={text} />
        <div className={cn("grid gap-6", packs.length === 1 ? "mx-auto max-w-md" : packs.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>
          {packs.map((p, i) => (
            <div
              key={p.key}
              className={cn("flex flex-col gap-3 rounded-3xl bg-card p-4 pb-6", i === featured ? "border-2 border-wine shadow-lg" : "border border-line")}
            >
              {p.image && (
                 
                <img src={asset(p.image)} alt={p.title} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
              )}
              <div className="wedding-title px-2 text-[30px] leading-tight text-wine">{p.title}</div>
              {p.text && <p className="whitespace-pre-line px-2 text-[15px] leading-[1.9] text-muted">{p.text}</p>}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 px-2 pt-2">
                {p.note && <span className="text-[22px] font-bold text-wine">{p.note}</span>}
                {p.cta && (
                  <Link href={p.cta.href} className="ms-auto rounded-full bg-wine px-6 py-3 text-[15px] font-medium text-on-wine hover:bg-wine-hover">
                    {p.cta.label}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
