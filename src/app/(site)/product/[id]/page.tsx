import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductCard } from "@/components/site/product-card";
import { BuyBox, Gallery } from "@/components/site/buy-box";
import { EditLink } from "@/components/site/edit-link";
import { isAdmin } from "@/lib/auth";
import { getContent, getProduct, getProducts } from "@/lib/data";
import { whatsappLink } from "@/lib/content";

type P = Promise<{ id: string }>;

// Pre-build every product page (needed for the static site; new products still work locally).
export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const p = await getProduct((await params).id);
  return { title: p?.name ?? "منتج" };
}

export default async function ProductPage({ params }: { params: P }) {
  const p = await getProduct((await params).id);
  if (!p) notFound();
  const [admin, content, related] = await Promise.all([
    isAdmin(),
    getContent(),
    p.categoryId ? getProducts({ categoryId: p.categoryId, take: 5 }) : Promise.resolve([]),
  ]);
  const wa = whatsappLink(content, `مرحبا، بدي أسأل عن: ${p.name}`);

  return (
    <div className="mx-auto max-w-[1240px] px-4 pt-6 pb-10">
      <nav className="flex flex-wrap items-center gap-2 text-[14px] text-muted" aria-label="مسار الصفحة">
        <Link href="/" className="hover:text-wine">الرئيسية</Link>
        <span>›</span>
        <Link href="/shop" className="hover:text-wine">المتجر</Link>
        {p.categorySlug && (
          <>
            <span>›</span>
            <Link href={`/shop?cat=${p.categorySlug}`} className="hover:text-wine">{p.categoryName}</Link>
          </>
        )}
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Gallery images={p.images} name={p.name} />
        <div className="flex flex-col gap-5">
          {admin && <EditLink href={`/admin/products/${p.id}`} label="تعديل المنتج" className="self-start" />}
          {p.categoryName && <p className="text-[14px] text-wine">{p.categoryName}</p>}
          <h1 className="title-script text-[clamp(32px,3.6vw,48px)] leading-[1.25]">{p.name}</h1>
          <BuyBox
            product={{ id: p.id, name: p.name, image: p.image, price: p.price, salePrice: p.salePrice, pay: p.pay, personalizable: p.personalizable }}
            whatsapp={wa}
          />
          {p.description && <div className="border-t border-line pt-5 leading-8 whitespace-pre-line text-muted">{p.description}</div>}
        </div>
      </div>

      {related.filter((r) => r.id !== p.id).length > 0 && (
        <section className="mt-20">
          <h2 className="title-script text-center text-[36px]">من نفس القسم</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6">
            {related.filter((r) => r.id !== p.id).slice(0, 4).map((r) => (
              <ProductCard key={r.id} p={r} admin={admin} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
