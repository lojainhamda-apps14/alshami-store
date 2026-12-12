import type { Metadata } from "next";
import { getContent } from "@/lib/data";
import { PageHead } from "@/components/admin/ui";
import { ContentEditor } from "@/components/admin/content-editor";

export const metadata: Metadata = { title: "محتوى الصفحة الرئيسية" };

export default async function ContentPage() {
  const content = await getContent();
  return (
    <>
      <PageHead title="محتوى الصفحة الرئيسية" text="غيّري النصوص والصور والروابط، وأخفي أو أظهري أي قسم. اكبسي «احفظي» والتعديل بيطلع فوراً." />
      <ContentEditor initial={content} />
    </>
  );
}
