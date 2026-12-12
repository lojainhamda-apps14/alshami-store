import Link from "next/link";

export function PageHead({ title, text, action }: { title: string; text?: string; action?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[26px] font-extrabold">{title}</h1>
        {text && <p className="mt-1 text-muted">{text}</p>}
      </div>
      {action && <Link href={action.href} className="btn btn-primary">{action.label}</Link>}
    </div>
  );
}

export function Card({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`scroll-mt-6 rounded-3xl border border-line bg-card p-5 lg:p-7 ${className}`}>{children}</section>;
}

export const STATUS: Record<string, { label: string; cls: string }> = {
  NEW: { label: "جديد", cls: "bg-wine/10 text-wine" },
  CONFIRMED: { label: "مؤكّد", cls: "bg-amber-100 text-amber-800" },
  DELIVERED: { label: "تم التوصيل", cls: "bg-emerald-100 text-emerald-800" },
  CANCELLED: { label: "ملغي", cls: "bg-gray-100 text-gray-600" },
};
