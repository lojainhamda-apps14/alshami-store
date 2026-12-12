import type { Metadata } from "next";
import { CartView } from "@/components/site/cart-view";

export const metadata: Metadata = { title: "السلة" };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 pt-10 pb-10">
      <h1 className="title-script text-center text-[clamp(36px,4vw,52px)]">سلة الفرح</h1>
      <CartView />
    </div>
  );
}
