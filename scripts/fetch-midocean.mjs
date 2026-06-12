/**
 * SOLO midocean catalog importer.
 *
 * Pulls Products 2.0 (German), merges Pricelist 2.0 + Stock 2.0 by SKU, and writes
 * a normalized src/data/products.raw.json that the site renders.
 *
 * Usage:
 *   1. Get an API key (Test: email digitalsupport@midocean.com with your customer no.;
 *      Production: midocean account -> Customer API -> Register).
 *   2. Create .env.local in the project root with:
 *        MIDOCEAN_API_KEY=your-key
 *        MIDOCEAN_ENV=test            # "test" or "production"
 *        MIDOCEAN_LANG=de             # de, en, ...
 *        MIDOCEAN_MAX_PER_CATEGORY=18 # optional cap to keep it homepage-sized
 *   3. Run:  node scripts/fetch-midocean.mjs
 *
 * No key yet? The site already runs on scraped seed data — this just upgrades it
 * to the live feed when you're ready.
 */
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

// --- tiny .env.local loader (no dependency) ---
async function loadEnv() {
  const p = path.join(process.cwd(), ".env.local");
  if (!existsSync(p)) return;
  const txt = await readFile(p, "utf8");
  for (const line of txt.split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) process.env[m[1]] ??= m[2].replace(/^["']|["']$/g, "");
  }
}
await loadEnv();

const KEY = process.env.MIDOCEAN_API_KEY;
const ENV = (process.env.MIDOCEAN_ENV || "test").toLowerCase();
const LANG = process.env.MIDOCEAN_LANG || "de";
const CAP = Number(process.env.MIDOCEAN_MAX_PER_CATEGORY || 18);

if (!KEY) {
  console.error("\n✗ MIDOCEAN_API_KEY missing. Add it to .env.local (see header of this file).\n");
  process.exit(1);
}

const BASE = ENV === "production" ? "https://api.midocean.com" : "https://apitest.midocean.com";
const headers = { "x-Gateway-APIKey": KEY, Accept: "application/json" };

async function get(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json();
}

// Map midocean asset list -> best front image URL
function pickImage(variant) {
  const assets = variant?.digital_assets || [];
  const front = assets.find((a) => /front/i.test(a.type || "") && /image/i.test(a.url_type || a.type || ""));
  return (front || assets[0])?.url || "";
}

// Swatch rotation for category tinting
const SWATCHES = ["blue", "purple", "green", "pink", "yellow"];

async function main() {
  console.log(`→ midocean ${ENV} | lang=${LANG} | cap=${CAP}/category`);

  const [products, pricelist, stock] = await Promise.all([
    get(`${BASE}/gateway/products/2.0?language=${LANG}`),
    get(`${BASE}/gateway/pricelist/2.0/`).catch(() => ({ price: [] })),
    get(`${BASE}/gateway/stock/2.0`).catch(() => ({ stock: [] })),
  ]);

  const priceBySku = new Map((pricelist.price || pricelist || []).map((p) => [p.sku, p]));
  const stockBySku = new Map((stock.stock || stock || []).map((s) => [s.sku, s.qty]));

  const byCategory = new Map();
  let catIdx = 0;

  for (const prod of products) {
    const variant = (prod.variants || [])[0];
    if (!variant) continue;
    const sku = variant.sku;
    const qty = stockBySku.get(sku) ?? 0;
    if (qty <= 0) continue; // only in-stock
    const image = pickImage(variant);
    if (!image) continue;

    const category = variant.category_level1 || prod.category_code || "Werbeartikel";
    if (!byCategory.has(category)) {
      byCategory.set(category, { swatch: SWATCHES[catIdx++ % SWATCHES.length], items: [] });
    }
    const bucket = byCategory.get(category);
    if (bucket.items.length >= CAP) continue;

    const priceRec = priceBySku.get(sku);
    const price = priceRec ? `ab ${priceRec.price} ${priceRec.currency || "€"}` : "auf Anfrage";

    bucket.items.push({ n: prod.product_name, p: price, i: image, c: category, s: bucket.swatch });
  }

  const out = [...byCategory.values()].flatMap((b) => b.items);
  const dest = path.join(process.cwd(), "src", "data", "products.raw.json");
  await writeFile(dest, JSON.stringify(out), "utf8");
  console.log(`✓ wrote ${out.length} products across ${byCategory.size} categories -> ${dest}`);
}

main().catch((e) => {
  console.error("\n✗ import failed:", e.message, "\n");
  process.exit(1);
});
