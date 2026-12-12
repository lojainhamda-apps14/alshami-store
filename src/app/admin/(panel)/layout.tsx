import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { AdminNav } from "@/components/admin/nav";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: { default: "لوحة التحكم", template: "%s · لوحة التحكم" } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="min-h-dvh bg-blush/50 lg:grid lg:grid-cols-[240px_1fr]">
      <AdminNav />
      <main className="min-w-0 px-4 py-6 lg:px-10 lg:py-10">{children}</main>
    </div>
  );
}
