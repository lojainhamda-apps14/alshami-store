import type { Metadata } from "next";
import { Almarai, Aref_Ruqaa } from "next/font/google";
import "./globals.css";
import { getContent } from "@/lib/data";

const almarai = Almarai({ subsets: ["arabic"], weight: ["400", "700", "800"], variable: "--font-almarai" });
const arefRuqaa = Aref_Ruqaa({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-aref-ruqaa" });

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  const name = `${c.store.name} ${c.store.tagline}`.trim();
  return { title: { default: name, template: `%s · ${c.store.name}` }, description: c.hero.text || name };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${almarai.variable} ${arefRuqaa.variable}`}>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
