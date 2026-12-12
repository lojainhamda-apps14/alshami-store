import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = { title: "دخول الأدمن" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <main className="grid min-h-dvh place-items-center bg-blush px-4">
      <div className="w-full max-w-sm rounded-3xl border border-line bg-card p-8 shadow-sm">
        <p className="title-script text-center text-[44px] text-wine">الشامي</p>
        <p className="mb-6 text-center text-muted">لوحة التحكم</p>
        <LoginForm next={next ?? ""} />
      </div>
    </main>
  );
}
