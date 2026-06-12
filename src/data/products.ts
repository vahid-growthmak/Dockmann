// Real Dockmann catalog products, scraped from the live shop (dockmann-werbeartikel.com).
// Images are hotlinked from the Dockmann CDN (see next.config remotePatterns).
// This is interim seed data; the midocean API importer (scripts/fetch-midocean.mjs)
// replaces/extends it with the full live feed once an API key is configured.
import raw from "./products.raw.json";
import type { Swatch } from "./content";

export type Product = {
  id: string;
  name: string;
  price: string; // display string, e.g. "ab 4,26 €"
  image: string; // absolute URL
  category: string;
  swatch: Swatch;
};

const CDN = "https://dockmann-werbeartikel.com";

type Raw = { n: string; p: string; i: string; c: string; s: string };

function normalizePrice(p: string): string {
  const m = p.match(/([\d.,]+)\s*€/);
  if (!m) return p.replace(/\*/g, "").trim();
  return `ab ${m[1]} €`;
}

export const PRODUCTS: Product[] = (raw as Raw[]).map((r, idx) => ({
  id: `p${idx}`,
  name: r.n,
  price: normalizePrice(r.p),
  image: r.i.startsWith("http") ? r.i : CDN + r.i,
  category: r.c,
  swatch: (r.s as Swatch) || "blue",
}));

export const PRODUCTS_BY_CATEGORY: { category: string; swatch: Swatch; items: Product[] }[] =
  Object.values(
    PRODUCTS.reduce<Record<string, { category: string; swatch: Swatch; items: Product[] }>>(
      (acc, p) => {
        (acc[p.category] ??= { category: p.category, swatch: p.swatch, items: [] }).items.push(p);
        return acc;
      },
      {}
    )
  );

/** A curated cross-category set of bestsellers for the homepage grid. */
export const FEATURED_PRODUCTS: Product[] = PRODUCTS_BY_CATEGORY
  .flatMap((c) => c.items.slice(0, 2))
  .slice(0, 10);

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

/** Other products in the same category, for variants + related rows. */
export function getRelatedProducts(category: string, excludeId: string, limit = 8): Product[] {
  return PRODUCTS.filter((p) => p.category === category && p.id !== excludeId).slice(0, limit);
}

/** Categories that ship in apparel sizes (drives the size-grid UI on the product page). */
export const SIZED_CATEGORIES = new Set(["Textilien"]);
