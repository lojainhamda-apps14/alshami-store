// Henna-night kosha hero: the drawn scene (or the admin's own photo) with a clickable label on each
// piece, then the headline and buttons. Pieces fly in from the edges on load (CSS only, globals.css .kosha).

import Link from "next/link";
import type { KoshaSlot } from "@/lib/content";
import { KOSHA_DEFS, KOSHA_LAYERS } from "./kosha-art";
import { withFlowers } from "./kosha-flowers";
import { asset } from "@/lib/paths";

export type KoshaPiece = { label: string; href: string };

const ARROW = { ltr: "→", rtl: "←" } as const;

export function KoshaScene({
  pieces,
  title,
  text,
  cta,
  cta2,
  photo,
  dir,
  ariaLabel,
}: {
  /** Shown pieces by slot; a missing slot is drawn but not clickable. */
  pieces: Partial<Record<KoshaSlot, KoshaPiece>>;
  title: string;
  text?: string;
  cta?: { label: string; href: string };
  cta2?: { label: string; href: string };
  /** The admin's own kosha photo, shown instead of the drawing. */
  photo?: string | null;
  dir: "ltr" | "rtl";
  ariaLabel: string;
}) {
  const arrow = ARROW[dir];
  const labelled = new Set<KoshaSlot>();

  return (
    <section className="kosha bg-[var(--blush)] px-4 pt-6 pb-14 text-center md:pt-8 md:pb-20">
      <div className="mx-auto max-w-[1240px]">
        {photo ? (
          <div className="relative mx-auto aspect-[16/9] max-w-[1200px] overflow-hidden rounded-[28px] shadow-[0_24px_60px_-30px_rgba(46,14,22,0.45)]">
            { }
            <img src={asset(photo)} alt={ariaLabel} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-2 bg-gradient-to-t from-black/45 to-transparent p-4 pt-16">
              {Object.entries(pieces).map(([slot, p]) => (
                <Link key={slot} href={p!.href} className="kosha-chip">
                  {p!.label} {arrow}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <svg viewBox="0 0 1260 720" role="img" aria-label={ariaLabel} className="kosha-svg mx-auto block h-auto w-full max-w-[1200px] rounded-[24px]">
            <defs dangerouslySetInnerHTML={{ __html: KOSHA_DEFS }} />
            {KOSHA_LAYERS.map((layer, i) => {
              if (layer.kind === "static") return <g key={i} dangerouslySetInnerHTML={{ __html: layer.svg }} />;
              const piece = pieces[layer.slot];
              const art = (
                <g
                  className={`k-${layer.cls}`}
                  style={{ animationDelay: `${layer.delay}s` }}
                  filter={layer.filter ?? undefined}
                  dangerouslySetInnerHTML={{ __html: withFlowers(layer.svg) }}
                />
              );
              if (!piece) return <g key={i}>{art}</g>;
              // Only the first drawing of a slot carries its label (both candles share one).
              const showLabel = layer.label && !labelled.has(layer.slot);
              if (showLabel) labelled.add(layer.slot);
              return (
                <a key={i} href={asset(piece.href)} aria-label={piece.label} className="kosha-piece">
                  {art}
                  {showLabel && layer.label && <PieceLabel {...layer.label} text={`${piece.label} ${arrow}`} delay={layer.delay} cls={layer.cls} />}
                </a>
              );
            })}
          </svg>
        )}

        <h1 className="kosha-title mx-auto mt-8 max-w-[22ch] text-[clamp(34px,5vw,64px)] leading-[1.25] text-ink md:mt-10">{title}</h1>
        {text && <p className="mx-auto mt-3 max-w-[56ch] whitespace-pre-line text-[17px] text-muted">{text}</p>}
        {(cta || cta2) && (
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {cta && (
              <Link href={cta.href} className="rounded-full bg-wine px-8 py-3.5 text-[16px] font-medium text-on-wine transition-colors hover:bg-wine-hover">
                {cta.label}
              </Link>
            )}
            {cta2 && (
              <Link
                href={cta2.href}
                className="rounded-full border border-wine/30 bg-card px-8 py-3.5 text-[16px] font-medium text-wine transition-colors hover:border-wine"
              >
                {cta2.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/** White pill label drawn inside the SVG, centred where the design put it, widened to fit the text. */
function PieceLabel({ x, y, w, text, delay, cls }: { x: number; y: number; w: number; text: string; delay: number; cls: string }) {
  const width = Math.max(w, Math.min(260, text.length * 8.6 + 34));
  const cx = x + w / 2;
  return (
    <g className={`k-${cls} kosha-label`} style={{ animationDelay: `${delay}s` }}>
      <rect x={cx - width / 2} y={y} width={width} height={28} rx={14} fill="#FFFFFF" opacity={0.96} stroke="#E6DCEE" strokeWidth={1} />
      <text x={cx} y={y + 19} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: "var(--wine)", fontFamily: "var(--font-almarai), var(--font-tajawal), sans-serif" }}>
        {text}
      </text>
    </g>
  );
}
