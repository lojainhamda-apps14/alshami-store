import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { db } from "@/lib/db";
import { getContent } from "@/lib/data";
import { whatsappLink } from "@/lib/content";
import { money } from "@/lib/money";

type Item = { name: string; qty: number; names: string; price: number | null };

export default async function OrderDone({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const [order, content] = await Promise.all([db.order.findUnique({ where: { id } }), getContent()]);
  if (!order) notFound();
  const items: Item[] = JSON.parse(order.items);
  const msg = [
    `مرحبا، طلب رقم ${order.number}`,
    ...items.map((i) => `• ${i.name} × ${i.qty}${i.names ? ` (الأسماء: ${i.names})` : ""}`),
    order.total != null ? `المجموع: ${money(order.total)}` : "",
    `الاسم: ${order.name} · ${order.city}`,
  ].filter(Boolean).join("\n");
  const wa = whatsappLink(content, msg);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 pt-16 pb-10 text-center">
      <CheckCircle2 size={56} className="text-wine" />
      <h1 className="title-script text-[44px]">ألف مبروك!</h1>
      <p className="text-muted">وصلنا طلبك رقم <b className="text-ink">{order.number}</b>. رح نتواصل معك على {order.phone} لتأكيده.</p>
      <ul className="w-full rounded-3xl border border-line bg-card p-5 text-start">
        {items.map((i, k) => (
          <li key={k} className="flex justify-between py-1.5">
            <span>{i.name} × {i.qty}{i.names && <span className="text-wine"> · {i.names}</span>}</span>
            <span>{i.price != null ? money(i.price * i.qty) : "عند الطلب"}</span>
          </li>
        ))}
      </ul>
      {wa && (
        <a href={wa} target="_blank" rel="noopener" className="btn btn-primary">
          <MessageCircle size={18} /> ابعتي الطلب على واتساب لتسريعه
        </a>
      )}
      <Link href="/shop" className="text-wine underline">رجوع للمتجر</Link>
    </div>
  );
}
