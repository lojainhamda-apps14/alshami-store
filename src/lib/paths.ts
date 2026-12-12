// When the store is exported as a static site under a sub-path (GitHub Pages: /alshami-store),
// plain <img src> and <a href> need that prefix. next/link adds it by itself.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset<T extends string | null | undefined>(src: T): T {
  if (typeof src === "string" && src.startsWith("/") && !src.startsWith("//")) return (BASE_PATH + src) as T;
  return src;
}
