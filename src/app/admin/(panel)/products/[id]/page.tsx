import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { parseImages } from "@/lib/money";
import { PageHead } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/product-form";

export const metadata = { title: "تعديل منتج" };

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [p, categories] = await Promise.all([
    db.product.findUnique({ where: { id } }),
    db.category.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } }),
  ]);
  if (!p) notFound();
  return (
    <>
      <PageHead title={p.name} text="تعديل المنتج" />
      <ProductForm product={{ ...p, images: parseImages(p.images) }} categories={categories} />
    </>
  );
}
