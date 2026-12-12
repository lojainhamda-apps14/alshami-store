"use client";

// "Names on every piece": the visitor types the couple's names and sees them on a towel, tarboush,
// candle, groom's abaya or hanging sign. The button sends the names to the shop (WhatsApp link gets
// the names as the message).

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { asset } from "@/lib/paths";

const PIECES = ["towel", "tarboush", "candle", "abaya", "sign"] as const;
type Piece = (typeof PIECES)[number];
const PIECE_NAMES: Record<Piece, string> = { towel: "منشفة", tarboush: "طربوش", candle: "شمعة", abaya: "عباية العريس", sign: "تعليقة" };
const SAMPLE = "محمد & آية";

export type StudioExample = { key: string; image: string; title: string };

export function NamesStudio({
  title,
  text,
  note,
  cta,
  examples,
}: {
  title: string;
  text?: string;
  /** Price or short note next to the button. */
  note?: string;
  cta?: { label: string; href: string };
  examples: StudioExample[];
}) {
  const [names, setNames] = useState(SAMPLE);
  const [piece, setPiece] = useState<Piece>("towel");
  const shown = names.trim() || SAMPLE;

  const href = cta ? withNames(cta.href, `مرحبا، بدي الأسماء «${shown}» على ${PIECE_NAMES[piece]}.`) : null;

  return (
    <section id="studio" className="mx-auto mt-16 max-w-[1240px] scroll-mt-28 px-4 md:mt-24">
      <div className="flex flex-wrap items-center gap-10 md:gap-12">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col items-center gap-4 rounded-3xl bg-[var(--blush)] px-4 py-10">
          <div className="grid aspect-[5/4] w-full max-w-[460px] place-items-center">
            <Preview piece={piece} names={shown} />
          </div>
          <p className="text-[13px] text-muted">معاينة حيّة · {PIECE_NAMES[piece]}</p>
          {examples.length > 0 && (
            <>
              <div className="flex flex-wrap justify-center gap-2.5">
                {examples.map((e) => (
                   
                  <img key={e.key} src={asset(e.image)} alt={e.title} title={e.title} className="h-[88px] w-[88px] rounded-2xl border-2 border-card object-cover" />
                ))}
              </div>
              <p className="text-[12px] text-muted">نماذج حقيقية من شغلنا</p>
            </>
          )}
        </div>

        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
          <h2 className="wedding-title text-[clamp(34px,4vw,48px)] leading-[1.25]">{title}</h2>
          {text && <p className="whitespace-pre-line text-muted">{text}</p>}
          <label className="flex flex-col gap-2 text-[14px] text-muted">
            الأسماء
            <input
              value={names}
              onChange={(e) => setNames(e.target.value.slice(0, 40))}
              className="h-14 rounded-full border border-line bg-card px-6 text-[17px] text-ink outline-none focus:border-wine"
            />
          </label>
          <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="القطعة">
            {PIECES.map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={piece === p}
                onClick={() => setPiece(p)}
                className={cn(
                  "h-11 rounded-full px-5 text-[15px] transition-colors",
                  piece === p ? "bg-wine text-on-wine" : "border border-line bg-card text-ink hover:border-wine",
                )}
              >
                {PIECE_NAMES[p]}
              </button>
            ))}
          </div>
          {(note || href) && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              {note && <span className="text-[22px] font-bold">{note}</span>}
              {href && cta && (
                <Link href={href} className="ms-auto rounded-full bg-wine px-8 py-3.5 text-[16px] font-medium text-on-wine hover:bg-wine-hover">
                  {cta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** WhatsApp links get the order as their message; other links are left alone. */
function withNames(href: string, message: string): string {
  if (!/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return href;
  const url = new URL(href);
  url.searchParams.set("text", message);
  return url.toString();
}

const SCRIPT = { fontFamily: "var(--font-aref-ruqaa), serif" } as const;

function Preview({ piece, names }: { piece: Piece; names: string }) {
  if (piece === "towel")
    return (
      <div className="w-[min(360px,90%)] overflow-hidden rounded-[10px] bg-white shadow-[0_18px_40px_rgba(110,74,138,0.14)]">
        <div className="h-3.5 bg-[color-mix(in_srgb,var(--wine)_18%,white)]" />
        <div className="px-5 pt-10 pb-8 text-center">
          <div className="text-[clamp(30px,4vw,46px)] leading-tight text-wine" style={SCRIPT}>
            {names}
          </div>
        </div>
        <svg width="100%" height="24" aria-hidden className="block">
          <defs>
            <pattern id="studio-tz" width="16" height="24" patternUnits="userSpaceOnUse">
              <rect width="16" height="24" style={{ fill: "color-mix(in srgb, var(--wine) 14%, white)" }} />
              <path d="M4 7 l8 8 M12 7 l-8 8" style={{ stroke: "var(--wine)" }} strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="100%" height="24" fill="url(#studio-tz)" />
        </svg>
        <div className="flex h-4 justify-around px-1">
          {Array.from({ length: 34 }, (_, i) => (
            <span key={i} className="h-full w-0.5 rounded-full bg-[color-mix(in_srgb,var(--wine)_30%,white)]" />
          ))}
        </div>
      </div>
    );
  if (piece === "tarboush")
    return (
      <svg viewBox="0 0 320 260" className="w-[min(340px,90%)]" aria-hidden>
        <defs>
          <linearGradient id="studio-fez" x1="0" x2="1">
            <stop offset="0" stopColor="#7E0E20" />
            <stop offset="0.45" stopColor="#D0213A" />
            <stop offset="1" stopColor="#6A0A19" />
          </linearGradient>
        </defs>
        <ellipse cx="160" cy="238" rx="120" ry="12" fill="#2E0E16" opacity="0.12" />
        <path d="M58 232 L84 56 L236 56 L262 232 Z" fill="url(#studio-fez)" />
        <ellipse cx="160" cy="56" rx="76" ry="14" fill="#B81D33" />
        <path d="M160 52 q60 4 66 70 l3 60" fill="none" stroke="#1E1416" strokeWidth="4" />
        <path d="M222 176 l-8 40 M228 176 l0 42 M234 176 l8 40" stroke="#1E1416" strokeWidth="2.5" />
        <text x="152" y="160" textAnchor="middle" fill="#F2CF7E" fontSize="30" style={SCRIPT}>
          {names}
        </text>
      </svg>
    );
  if (piece === "candle")
    return (
      <svg viewBox="0 0 320 260" className="w-[min(380px,95%)]" aria-hidden>
        <defs>
          <linearGradient id="studio-wax" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFDF8" />
            <stop offset="1" stopColor="#E3D9CC" />
          </linearGradient>
          <pattern id="studio-band" width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#9E1A2E" />
            <path d="M8 1 L15 8 L8 15 L1 8 Z" fill="none" stroke="#F6E3D8" strokeWidth="1.4" />
          </pattern>
        </defs>
        <rect x="16" y="104" width="288" height="52" rx="14" fill="url(#studio-wax)" stroke="#E6DCEE" />
        <rect x="40" y="104" width="54" height="52" fill="url(#studio-band)" />
        <path d="M304 130 q14 -4 14 -10" stroke="#4A3B3B" strokeWidth="2" fill="none" />
        <text x="200" y="140" textAnchor="middle" fontSize="28" style={{ ...SCRIPT, fill: "var(--wine)" }}>
          {names}
        </text>
        <g fill="#E2B04A" stroke="#8E6118" strokeWidth="0.7">
          {[110, 140, 170, 230, 260, 290].map((x) => (
            <circle key={x} cx={x} cy={166} r={5} />
          ))}
        </g>
      </svg>
    );
  if (piece === "abaya")
    return (
      <svg viewBox="0 0 320 280" className="w-[min(340px,90%)]" aria-hidden>
        <path d="M110 20 L210 20 L300 90 L270 260 L50 260 L20 90 Z" fill="#191416" />
        <path d="M110 20 L210 20 L205 50 L115 50 Z" fill="#D9A93A" />
        <path d="M20 90 L300 90" stroke="#D9A93A" strokeWidth="2" opacity="0.5" />
        <text x="160" y="140" textAnchor="middle" fill="#E9C27A" fontSize="22" style={SCRIPT}>
          زفاف مبارك
        </text>
        <text x="160" y="186" textAnchor="middle" fill="#F2CF7E" fontSize="32" style={SCRIPT}>
          {names}
        </text>
      </svg>
    );
  return (
    <svg viewBox="0 0 300 300" className="w-[min(300px,85%)]" aria-hidden>
      <path d="M150 0 V36" stroke="#A88C6A" strokeWidth="2" />
      <circle cx="150" cy="160" r="122" fill="#E2B04A" />
      <circle cx="150" cy="160" r="108" fill="#FFFFFF" />
      <text x="150" y="140" textAnchor="middle" fill="#C99A2E" fontSize="34" style={SCRIPT}>
        في بيتنا عرس
      </text>
      <text x="150" y="192" textAnchor="middle" fontSize="28" style={{ ...SCRIPT, fill: "var(--wine)" }}>
        {names}
      </text>
    </svg>
  );
}
