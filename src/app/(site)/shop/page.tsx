import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "@/components/site/shop-view";
import { isAdmin } from "@/lib/auth";
import { getCategories, getProducts } from "@/lib/data";

export const metadata: Metadata = { title: "المتجر" };

// All products are sent once and filtered in the browser, so the page also works as a static file.
export default async function ShopPage() {
  const [cats, products, admin] = await Promise.all([getCategories(), getProducts(), isAdmin()]);
  return (
    <Suspense>
      <ShopView cats={cats} products={products} admin={admin} />
    </Suspense>
  );
}
