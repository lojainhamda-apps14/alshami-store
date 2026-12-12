import type { Metadata } from "next";
import { db } from "@/lib/db";
import { PageHead } from "@/components/admin/ui";
import { CategoryForm } from "@/components/admin/category-form";

export const metadata: Metadata = { title: "الأقسام" };

export default async function CategoriesAdmin() {
  const cats = await db.category.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }], include: { _count: { select: { products: true } } } });
  return (
    <>
      <PageHead title="الأقسام" text="الأقسام بتطلع بالقناطر بالصفحة الرئيسية وبقائمة المتجر، بنفس الترتيب." />
      <h2 className="mb-3 font-extrabold">قسم جديد</h2>
      <CategoryForm cat={null} />
      <h2 className="mt-10 mb-3 font-extrabold">الأقسام الموجودة ({cats.length})</h2>
      <div className="flex flex-col gap-4">
        {cats.map((c) => (
          <CategoryForm key={c.id + c.slug + (c.image ?? "")} cat={{ ...c, count: c._count.products }} />
        ))}
      </div>
    </>
  );
}
