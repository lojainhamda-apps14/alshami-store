import { db } from "@/lib/db";
import { PageHead } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/product-form";

export const metadata = { title: "منتج جديد" };

export default async function NewProduct() {
  const categories = await db.category.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } });
  return (
    <>
      <PageHead title="منتج جديد" text="بعد الحفظ بيطلع بالمتجر فوراً." />
      <ProductForm product={null} categories={categories} />
    </>
  );
}
