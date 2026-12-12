"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { uploadImage } from "@/app/actions/admin";

async function send(file: File): Promise<string> {
  const fd = new FormData();
  fd.set("file", file);
  const r = await uploadImage(fd);
  if (!r.url) throw new Error(r.error ?? "فشل الرفع");
  return r.url;
}

/** One image: preview + replace + remove. */
export function ImageField({ value, onChange, name, label = "الصورة", aspect = "aspect-[4/3]" }: { value: string | null; onChange?: (v: string | null) => void; name?: string; label?: string; aspect?: string }) {
  const [url, setUrl] = useState(value);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const set = (v: string | null) => {
    setUrl(v);
    onChange?.(v);
  };
  return (
    <div className="flex flex-col gap-1.5 text-[14px]">
      <span>{label}</span>
      {name && <input type="hidden" name={name} value={url ?? ""} />}
      <div className={`relative w-full max-w-xs overflow-hidden rounded-2xl border border-dashed border-line-strong bg-blush ${aspect}`}>
        { }
        {url && <img src={url} alt="" className="size-full object-cover" />}
        <button
          type="button"
          onClick={() => input.current?.click()}
          className={`absolute inset-0 grid place-items-center text-wine ${url ? "bg-black/0 opacity-0 hover:bg-black/30 hover:text-white hover:opacity-100" : ""}`}
        >
          {busy ? <Loader2 className="animate-spin" /> : <span className="flex flex-col items-center gap-1"><ImagePlus /> {url ? "تغيير" : "رفع صورة"}</span>}
        </button>
        {url && (
          <button type="button" aria-label="شيل الصورة" onClick={() => set(null)} className="absolute top-2 left-2 rounded-full bg-white/90 p-1 text-danger">
            <X size={14} />
          </button>
        )}
      </div>
      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          setBusy(true);
          setErr("");
          try {
            set(await send(f));
          } catch (x) {
            setErr((x as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      />
      {err && <span className="text-danger">{err}</span>}
    </div>
  );
}

/** Several images, first one is the main photo. Value is kept as JSON in a hidden input. */
export function ImagesField({ initial, name }: { initial: string[]; name: string }) {
  const [list, setList] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="flex flex-col gap-2 text-[14px]">
      <span>الصور <span className="text-muted">(أول صورة هي الرئيسية)</span></span>
      <input type="hidden" name={name} value={JSON.stringify(list)} />
      <div className="flex flex-wrap gap-3">
        {list.map((src, i) => (
          <div key={src + i} className="relative size-28 overflow-hidden rounded-2xl border border-line">
            { }
            <img src={src} alt="" className="size-full object-cover" />
            {i === 0 && <span className="absolute right-1 bottom-1 rounded-full bg-wine px-2 text-[11px] text-on-wine">رئيسية</span>}
            <div className="absolute top-1 left-1 flex gap-1">
              {i > 0 && (
                <button type="button" title="خليها الرئيسية" onClick={() => setList((l) => [l[i], ...l.filter((_, k) => k !== i)])} className="rounded-full bg-white/90 px-1.5 text-[11px]">★</button>
              )}
              <button type="button" aria-label="حذف" onClick={() => setList((l) => l.filter((_, k) => k !== i))} className="rounded-full bg-white/90 p-1 text-danger"><X size={12} /></button>
            </div>
          </div>
        ))}
        <button type="button" onClick={() => input.current?.click()} className="grid size-28 place-items-center rounded-2xl border border-dashed border-line-strong bg-blush text-wine">
          {busy ? <Loader2 className="animate-spin" /> : <span className="flex flex-col items-center gap-1"><ImagePlus /> إضافة</span>}
        </button>
      </div>
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = "";
          if (!files.length) return;
          setBusy(true);
          setErr("");
          try {
            for (const f of files) {
              const url = await send(f);
              setList((l) => [...l, url]);
            }
          } catch (x) {
            setErr((x as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      />
      {err && <span className="text-danger">{err}</span>}
    </div>
  );
}
