// Rose clusters and garlands for the kosha drawing. Deterministic (fixed seed), so the server
// and every visitor get the same picture. Output is SVG markup built from FLOWER_TEMPLATES.

import { FLOWER_TEMPLATES } from "./kosha-art";

type Rose = { x: number; y: number; r: number; ic: number; c: string; s: string; o: string; d: string };
type Leaf = { x: number; y: number; a: number; c: string };
type Plume = { x: number; y: number; a: number };
type Dot = { x: number; y: number; r: number };
type Bunch = { roses: Rose[]; leaves: Leaf[]; plumes: Plume[]; dots: Dot[] };

const PAL = [
  { c: "url(#k-rg0)", s: "#BFB0A8" },
  { c: "url(#k-rg1)", s: "#B76F87" },
  { c: "url(#k-rg2)", s: "#5E0716" },
  { c: "url(#k-rg3)", s: "#4A0410" },
  { c: "url(#k-rg0)", s: "#BFB0A8" },
  { c: "url(#k-rg2)", s: "#5E0716" },
  { c: "url(#k-rg4)", s: "#6E4A8A" },
];
const GREENS = ["#7E9C79", "#5F7F5C", "#9DB592"];
const f1 = (v: number) => Math.round(v * 10) / 10;

function rose(x: number, y: number, r: number, p: { c: string; s: string }): Rose {
  const a = r * 0.55;
  const b = r * 0.28;
  const o = r * 0.82;
  return {
    x: f1(x),
    y: f1(y),
    r: f1(r),
    ic: f1(r * 0.3),
    c: p.c,
    s: p.s,
    o: `M${f1(x - o)} ${f1(y + o * 0.2)} q${f1(o)} ${f1(o * 1.1)} ${f1(o * 2)} 0 M${f1(x - o * 0.7)} ${f1(y - o * 0.5)} q${f1(o * 0.7)} ${f1(-o * 0.6)} ${f1(o * 1.4)} 0`,
    d: `M${f1(x - a)} ${f1(y)} a${f1(a)} ${f1(a)} 0 1 1 ${f1(a)} ${f1(a)} M${f1(x - b)} ${f1(y)} a${f1(b)} ${f1(b)} 0 1 1 ${f1(b)} ${f1(b)}`,
  };
}

function makeBunches() {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const cluster = (cx: number, cy: number, n: number, sp: number, r0: number, r1: number, pn: number, px: number, py: number): Bunch => {
    const roses: Rose[] = [];
    const leaves: Leaf[] = [];
    const plumes: Plume[] = [];
    for (let i = 0; i < pn; i++) plumes.push({ x: px + (i - pn / 2) * 14, y: py - rnd() * 20, a: -40 + i * (70 / Math.max(1, pn - 1)) });
    for (let i = 0; i < n * 2; i++) {
      const t = rnd() * 6.283;
      const d = sp * (0.8 + rnd() * 0.45);
      leaves.push({ x: f1(cx + Math.cos(t) * d * 1.25), y: f1(cy + Math.sin(t) * d * 0.8), a: Math.round(t * 57.3), c: GREENS[i % 3] });
    }
    for (let i = 0; i < n; i++) {
      const t = rnd() * 6.283;
      const d = Math.sqrt(rnd()) * sp;
      const x = cx + Math.cos(t) * d * 1.25;
      const y = cy + Math.sin(t) * d * 0.8;
      const r = r0 + rnd() * (r1 - r0);
      roses.push(rose(x, y, r, PAL[Math.floor(rnd() * PAL.length)]));
    }
    roses.sort((u, v) => u.y - v.y);
    return { roses, leaves, plumes, dots: [] };
  };

  const garland = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, n: number, r0: number, r1: number, pn: number, px: number, py: number): Bunch => {
    const roses: Rose[] = [];
    const leaves: Leaf[] = [];
    const plumes: Plume[] = [];
    const dots: Dot[] = [];
    const pt = (t: number) => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1];
    for (let i = 0; i < pn; i++) plumes.push({ x: px + (i - pn / 2) * 13, y: py - rnd() * 18, a: -45 + i * (80 / Math.max(1, pn - 1)) });
    for (let i = 0; i < n * 2.2; i++) {
      const [x, y] = pt(rnd());
      const j = (rnd() - 0.5) * 70;
      leaves.push({ x: f1(x + j), y: f1(y + (rnd() - 0.5) * 40), a: Math.round(rnd() * 180), c: GREENS[i % 3] });
    }
    for (let i = 0; i < n * 2; i++) {
      const [x, y] = pt(rnd());
      dots.push({ x: f1(x + (rnd() - 0.5) * 60), y: f1(y + (rnd() - 0.5) * 50), r: f1(1.6 + rnd() * 1.8) });
    }
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const [bx, by] = pt(t);
      const w = Math.sin(Math.PI * Math.min(1, t * 1.25 + 0.08));
      const x = bx + (rnd() - 0.5) * 36 * w;
      const y = by + (rnd() - 0.5) * 28 * w;
      const r = (r0 + (r1 - r0) * w) * (0.8 + rnd() * 0.35);
      roses.push(rose(x, y, r, PAL[Math.floor(rnd() * PAL.length)]));
    }
    roses.sort((u, v) => u.y - v.y);
    return { roses, leaves, plumes, dots };
  };

  // Same call order as the design, so the random sequence (and the picture) matches it.
  return {
    fA: garland(450, 204, 305, 196, 296, 470, 18, 7, 22, 5, 338, 185),
    fB: garland(810, 204, 955, 196, 964, 470, 18, 7, 22, 5, 922, 185),
    fC: cluster(382, 694, 6, 24, 7, 12, 0, 0, 0),
    fHoop: cluster(588, 352, 6, 20, 6, 11, 3, 668, 262),
  } satisfies Record<string, Bunch>;
}

/** `%%fA.roses%%` → markup, computed once per server process. */
let cache: Map<string, string> | null = null;
export function flowerMarkup(): Map<string, string> {
  if (cache) return cache;
  const bunches = makeBunches();
  cache = new Map();
  for (const [key, tpl] of Object.entries(FLOWER_TEMPLATES)) {
    const [name, part] = key.split(".") as [keyof typeof bunches, keyof Bunch];
    const list = bunches[name][part] as Record<string, string | number>[];
    cache.set(key, list.map((item) => tpl.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(item[k] ?? ""))).join(""));
  }
  return cache;
}

export function withFlowers(svg: string): string {
  const flowers = flowerMarkup();
  return svg.replace(/%%(\w+\.\w+)%%/g, (_, key: string) => flowers.get(key) ?? "");
}
