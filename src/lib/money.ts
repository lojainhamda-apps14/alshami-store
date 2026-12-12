export function money(v: number): string {
  return `${Number.isInteger(v) ? v : v.toFixed(2)}₪`;
}

/** The price a customer pays (sale price when it is lower), or null = on request. */
export function unitPrice(p: { price: number | null; salePrice: number | null }): number | null {
  if (p.price == null) return p.salePrice ?? null;
  return p.salePrice != null && p.salePrice < p.price ? p.salePrice : p.price;
}

export function parseImages(json: string): string[] {
  try {
    const v = JSON.parse(json);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}
