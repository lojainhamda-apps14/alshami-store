"use client";

import { useState, useTransition } from "react";
import { ExternalLink, Plus, Trash2 } from "lucide-react";
import { saveContent } from "@/app/actions/admin";
import { SLOT_NAMES, type SiteContent } from "@/lib/content";
import { ImageField } from "./image-field";

type Sec<K extends keyof SiteContent> = SiteContent[K];

export function ContentEditor({ initial }: { initial: SiteContent }) {
  const [c, setC] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  function patch<K extends keyof SiteContent>(key: K, v: Partial<Sec<K>>) {
    setC((cur) => ({ ...cur, [key]: { ...cur[key], ...v } }));
    setDirty(true);
    setMsg(null);
  }

  function save() {
    start(async () => {
      const r = await saveContent(JSON.stringify(c));
      setMsg(r.ok ? { ok: true, text: "تم الحفظ ✓ والتعديل ظاهر بالموقع" } : { ok: false, text: r.error ?? "صار خطأ" });
      if (r.ok) setDirty(false);
    });
  }

  return (
    <div className="flex flex-col gap-6 pb-28">
      <nav className="flex flex-wrap gap-2 text-[14px]">
        {[["store", "معلومات المحل"], ["hero", "الكوشة"], ["perks", "شريط الخدمات"], ["categories", "الأقسام"], ["best", "الأكثر طلباً"], ["packages", "الباقات"], ["studio", "الأسماء"], ["closing", "الختام"]].map(([id, l]) => (
          <a key={id} href={`#${id}`} className="rounded-full bg-card px-3 py-1.5 hover:bg-wine hover:text-on-wine">{l}</a>
        ))}
      </nav>

      <Box id="store" title="معلومات المحل" hint="بتطلع بالهيدر والفوتر وزر الواتساب">
        <Grid>
          <Text label="اسم المحل" value={c.store.name} onChange={(v) => patch("store", { name: v })} />
          <Text label="الجملة تحت الاسم" value={c.store.tagline} onChange={(v) => patch("store", { tagline: v })} />
          <Text label="رقم الهاتف (للعرض)" value={c.store.phone} onChange={(v) => patch("store", { phone: v })} ltr />
          <Text label="رقم الواتساب دولي بدون + (مثلاً 970598646664)" value={c.store.whatsapp} onChange={(v) => patch("store", { whatsapp: v.replace(/\D/g, "") })} ltr />
          <Text label="إنستغرام (بدون @)" value={c.store.instagram} onChange={(v) => patch("store", { instagram: v.replace(/^@/, "") })} ltr />
        </Grid>
        <List label="العناوين" items={c.store.addresses} max={4} onChange={(v) => patch("store", { addresses: v })} />
      </Box>

      <Box id="hero" title="الكوشة (أول الصفحة)" hint="كل قطعة بالرسمة إلها اسم ورابط، وبتقدري تخفيها">
        <Grid>
          <Text label="العنوان" value={c.hero.title} onChange={(v) => patch("hero", { title: v })} />
          <Text label="النص" value={c.hero.text} onChange={(v) => patch("hero", { text: v })} area />
          <Text label="الزر الأول" value={c.hero.cta} onChange={(v) => patch("hero", { cta: v })} />
          <Text label="رابط الزر الأول" value={c.hero.ctaHref} onChange={(v) => patch("hero", { ctaHref: v })} ltr />
          <Text label="الزر الثاني" value={c.hero.cta2} onChange={(v) => patch("hero", { cta2: v })} />
          <Text label="رابط الزر الثاني" value={c.hero.cta2Href} onChange={(v) => patch("hero", { cta2Href: v })} ltr />
        </Grid>
        <ImageField label="صورة حقيقية للكوشة بدل الرسمة (اختياري)" value={c.hero.photo} onChange={(v) => patch("hero", { photo: v })} aspect="aspect-[16/9]" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-[14px]">
            <thead className="text-muted">
              <tr><th className="p-2 text-start">القطعة</th><th className="p-2 text-start">الاسم اللي بيطلع</th><th className="p-2 text-start">الرابط</th><th className="p-2">ظاهرة</th></tr>
            </thead>
            <tbody>
              {c.hero.pieces.map((p, i) => {
                const set = (v: Partial<typeof p>) => patch("hero", { pieces: c.hero.pieces.map((x, k) => (k === i ? { ...x, ...v } : x)) });
                return (
                  <tr key={p.slot} className="border-t border-line">
                    <td className="p-2 font-bold">{SLOT_NAMES[p.slot]}</td>
                    <td className="p-2"><input className="field" value={p.label} placeholder={SLOT_NAMES[p.slot]} onChange={(e) => set({ label: e.target.value })} /></td>
                    <td className="p-2"><input className="field" dir="ltr" value={p.href} placeholder="/shop?cat=…" onChange={(e) => set({ href: e.target.value })} /></td>
                    <td className="p-2 text-center"><input type="checkbox" className="size-4 accent-[var(--wine)]" checked={p.visible} onChange={(e) => set({ visible: e.target.checked })} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-[13px] text-muted">الرابط: انسخي رابط القسم من المتجر، مثلاً <span dir="ltr">/shop?cat=candles</span>. فاضي = صفحة المتجر.</p>
      </Box>

      <Box id="perks" title="شريط الخدمات" visible={c.perks.visible} onVisible={(v) => patch("perks", { visible: v })}>
        <List label="الجمل" items={c.perks.items} max={6} onChange={(v) => patch("perks", { items: v })} />
      </Box>

      <Box id="categories" title="الأقسام بالقناطر" hint="الصور والترتيب من صفحة «الأقسام»" visible={c.categories.visible} onVisible={(v) => patch("categories", { visible: v })}>
        <Grid>
          <Text label="العنوان" value={c.categories.title} onChange={(v) => patch("categories", { title: v })} />
          <Text label="النص" value={c.categories.text} onChange={(v) => patch("categories", { text: v })} />
        </Grid>
      </Box>

      <Box id="best" title="الأكثر طلباً" hint="المنتجات اللي معلّم عليها «الأكثر طلباً» من صفحة المنتجات" visible={c.best.visible} onVisible={(v) => patch("best", { visible: v })}>
        <Grid>
          <Text label="العنوان" value={c.best.title} onChange={(v) => patch("best", { title: v })} />
          <label className="flex flex-col gap-1 text-[14px]">
            عدد المنتجات
            <input type="number" min={4} max={24} className="field" value={c.best.count} onChange={(e) => patch("best", { count: Math.max(4, Math.min(24, Number(e.target.value) || 8)) })} />
          </label>
        </Grid>
      </Box>

      <Box id="packages" title="الباقات الجاهزة" visible={c.packages.visible} onVisible={(v) => patch("packages", { visible: v })}>
        <Grid>
          <Text label="العنوان" value={c.packages.title} onChange={(v) => patch("packages", { title: v })} />
          <Text label="النص" value={c.packages.text} onChange={(v) => patch("packages", { text: v })} />
        </Grid>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {c.packages.items.map((p, i) => {
            const set = (v: Partial<typeof p>) => patch("packages", { items: c.packages.items.map((x, k) => (k === i ? { ...x, ...v } : x)) });
            return (
              <div key={p.id} className="flex flex-col gap-3 rounded-2xl border border-line p-4">
                <ImageField value={p.image} onChange={(v) => set({ image: v })} />
                <Text label="الاسم" value={p.title} onChange={(v) => set({ title: v })} />
                <Text label="المحتوى" value={p.text} onChange={(v) => set({ text: v })} area />
                <Text label="السعر (نص، مثلاً 120₪)" value={p.price} onChange={(v) => set({ price: v })} />
                <Text label="رابط الزر (فاضي = واتساب)" value={p.href} onChange={(v) => set({ href: v })} ltr />
                <button type="button" className="flex items-center gap-1 self-start text-[14px] text-danger" onClick={() => patch("packages", { items: c.packages.items.filter((_, k) => k !== i) })}>
                  <Trash2 size={14} /> حذف الباقة
                </button>
              </div>
            );
          })}
          {c.packages.items.length < 6 && (
            <button
              type="button"
              className="grid min-h-40 place-items-center rounded-2xl border border-dashed border-line-strong text-wine"
              onClick={() => patch("packages", { items: [...c.packages.items, { id: `p${Date.now().toString(36)}`, title: "باقة جديدة", text: "", price: "", image: null, href: "" }] })}
            >
              <span className="flex items-center gap-1"><Plus size={16} /> باقة جديدة</span>
            </button>
          )}
        </div>
      </Box>

      <Box id="studio" title="الأسماء على القطع" visible={c.studio.visible} onVisible={(v) => patch("studio", { visible: v })}>
        <Grid>
          <Text label="العنوان" value={c.studio.title} onChange={(v) => patch("studio", { title: v })} />
          <Text label="النص" value={c.studio.text} onChange={(v) => patch("studio", { text: v })} area />
          <Text label="ملاحظة السعر (مثلاً: من 15₪)" value={c.studio.note} onChange={(v) => patch("studio", { note: v })} />
        </Grid>
        <p className="text-[14px]">صور من شغلكم (لحد 6)</p>
        <div className="flex flex-wrap gap-4">
          {c.studio.examples.map((src, i) => (
            <div key={src + i} className="w-40">
              <ImageField label="" value={src} aspect="aspect-[3/4]" onChange={(v) => patch("studio", { examples: v ? c.studio.examples.map((x, k) => (k === i ? v : x)) : c.studio.examples.filter((_, k) => k !== i) })} />
            </div>
          ))}
          {c.studio.examples.length < 6 && (
            <div className="w-40" key={`new-${c.studio.examples.length}`}>
              <ImageField label="" value={null} aspect="aspect-[3/4]" onChange={(v) => v && patch("studio", { examples: [...c.studio.examples, v] })} />
            </div>
          )}
        </div>
      </Box>

      <Box id="closing" title="الختام" visible={c.closing.visible} onVisible={(v) => patch("closing", { visible: v })}>
        <Grid>
          <Text label="العنوان" value={c.closing.title} onChange={(v) => patch("closing", { title: v })} />
          <Text label="النص" value={c.closing.text} onChange={(v) => patch("closing", { text: v })} />
          <Text label="الزر" value={c.closing.cta} onChange={(v) => patch("closing", { cta: v })} />
        </Grid>
      </Box>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card/95 px-4 py-3 backdrop-blur lg:right-[240px]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3">
          <button type="button" onClick={save} disabled={pending || !dirty} className="btn btn-primary disabled:opacity-50">
            {pending ? "عم يحفظ…" : "احفظي"}
          </button>
          {msg ? <span className={msg.ok ? "text-emerald-700" : "text-danger"}>{msg.text}</span> : dirty && <span className="text-muted">في تعديلات ما انحفظت</span>}
          <a href="/" target="_blank" className="ms-auto flex items-center gap-1 text-[14px] text-wine">شوفي الصفحة <ExternalLink size={14} /></a>
        </div>
      </div>
    </div>
  );
}

function Box({ id, title, hint, visible, onVisible, children }: { id: string; title: string; hint?: string; visible?: boolean; onVisible?: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <section id={id} className={`flex scroll-mt-6 flex-col gap-4 rounded-3xl border border-line bg-card p-5 lg:p-7 ${visible === false ? "opacity-60" : ""}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-[18px] font-extrabold">{title}</h2>
          {hint && <p className="text-[13px] text-muted">{hint}</p>}
        </div>
        {onVisible && (
          <label className="flex items-center gap-2 text-[14px]">
            <input type="checkbox" className="size-4 accent-[var(--wine)]" checked={visible} onChange={(e) => onVisible(e.target.checked)} />
            ظاهر بالموقع
          </label>
        )}
      </div>
      {children}
    </section>
  );
}

const Grid = ({ children }: { children: React.ReactNode }) => <div className="grid gap-4 md:grid-cols-2">{children}</div>;

function Text({ label, value, onChange, ltr, area }: { label: string; value: string; onChange: (v: string) => void; ltr?: boolean; area?: boolean }) {
  return (
    <label className="flex flex-col gap-1 text-[14px]">
      {label}
      {area ? (
        <textarea className="field min-h-20" value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className="field" value={value} dir={ltr ? "ltr" : undefined} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function List({ label, items, max, onChange }: { label: string; items: string[]; max: number; onChange: (v: string[]) => void }) {
  return (
    <div className="flex flex-col gap-2 text-[14px]">
      <span>{label}</span>
      {items.map((v, i) => (
        <div key={i} className="flex gap-2">
          <input className="field" value={v} onChange={(e) => onChange(items.map((x, k) => (k === i ? e.target.value : x)))} />
          <button type="button" aria-label="حذف" className="px-2 text-danger" onClick={() => onChange(items.filter((_, k) => k !== i))}><Trash2 size={16} /></button>
        </div>
      ))}
      {items.length < max && (
        <button type="button" className="flex items-center gap-1 self-start text-wine" onClick={() => onChange([...items, ""])}>
          <Plus size={14} /> إضافة
        </button>
      )}
    </div>
  );
}
