import Link from "next/link";
import { AtSign, MapPin, Phone } from "lucide-react";
import { CartProvider } from "@/components/site/cart";
import { SiteHeader } from "@/components/site/header";
import { isAdmin } from "@/lib/auth";
import { whatsappLink } from "@/lib/content";
import { getCategories, getContent } from "@/lib/data";

// Prices, stock and content change from the admin, so always render fresh.
export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [c, cats, admin] = await Promise.all([getContent(), getCategories(), isAdmin()]);
  const wa = whatsappLink(c);
  return (
    <CartProvider>
      {admin && (
        <div className="bg-ink text-white">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-5 gap-y-1 px-4 py-2 text-[13px]">
            <span className="font-bold">وضع الأدمن · أي تعديل بيطلع على الموقع فوراً</span>
            <Link href="/admin" className="underline-offset-4 hover:underline">لوحة التحكم</Link>
            <Link href="/admin/content" className="underline-offset-4 hover:underline">تعديل الصفحة الرئيسية</Link>
            <Link href="/admin/products/new" className="underline-offset-4 hover:underline">إضافة منتج</Link>
            <Link href="/admin/orders" className="underline-offset-4 hover:underline">الطلبات</Link>
          </div>
        </div>
      )}
      <SiteHeader name={c.store.name} tagline={c.store.tagline} categories={cats.map(({ id, name, slug }) => ({ id, name, slug }))} />
      <main className="min-h-[60vh]">{children}</main>
      <footer className="mt-20 border-t border-line bg-blush">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="title-script text-[40px] leading-none text-wine">{c.store.name}</div>
            <p className="mt-2 text-muted">{c.store.tagline}</p>
          </div>
          <nav className="flex flex-col gap-2.5 text-[15px]" aria-label="الأقسام">
            <span className="font-bold text-wine">تسوّقي</span>
            <Link href="/shop" className="hover:text-wine">كل المنتجات</Link>
            {cats.slice(0, 5).map((cat) => (
              <Link key={cat.id} href={`/shop?cat=${cat.slug}`} className="hover:text-wine">{cat.name}</Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2.5 text-[15px]">
            <span className="font-bold text-wine">زورونا</span>
            {c.store.addresses.map((a) => (
              <span key={a} className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-wine" /> {a}</span>
            ))}
            {c.store.phone && (
              <a href={wa ?? `tel:${c.store.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 hover:text-wine">
                <Phone className="h-4 w-4 text-wine" /> <span dir="ltr">{c.store.phone}</span>
              </a>
            )}
            {c.store.instagram && (
              <a href={`https://instagram.com/${c.store.instagram}`} className="flex items-center gap-2 hover:text-wine">
                <AtSign className="h-4 w-4 text-wine" /> <span dir="ltr">@{c.store.instagram}</span>
              </a>
            )}
          </div>
        </div>
        <div className="border-t border-line py-5 text-center text-[13px] text-muted">
          © {new Date().getFullYear()} {c.store.name} {c.store.tagline}
        </div>
      </footer>
    </CartProvider>
  );
}
