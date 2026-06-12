"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { SIZED_CATEGORIES } from "@/data/products";
import { SWATCH } from "@/components/ui/swatch";
import { ArrowRight, CheckIcon, ChevronRight } from "@/components/icons";

const SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];
const TIERS = [
  { qty: "25", off: "–" },
  { qty: "50", off: "6 %" },
  { qty: "100", off: "17 %" },
  { qty: "250", off: "25 %" },
];

export function ProductDetail({ product, variants, related }: { product: Product; variants: Product[]; related: Product[] }) {
  const s = SWATCH[product.swatch];
  const [activeImg, setActiveImg] = useState(product.image);
  const sized = SIZED_CATEGORIES.has(product.category);
  const gallery = [product.image, ...variants.slice(0, 4).map((v) => v.image)];

  return (
    <div className="container-x py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-[12px] text-[var(--light-5)] mb-6">
        <Link href="/" className="hover:text-[var(--primary)]">Home</Link>
        <ChevronRight className="size-3" />
        <Link href="/#katalog" className="hover:text-[var(--primary)]">Katalog</Link>
        <ChevronRight className="size-3" />
        <Link href="/#katalog" className="hover:text-[var(--primary)]">{product.category}</Link>
        <ChevronRight className="size-3" />
        <span className="text-[var(--secondary)] truncate max-w-[180px]">{product.name}</span>
      </nav>

      {/* Back link */}
      <Link href="/#katalog" className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.097em] text-[var(--primary)] mb-8 hover:opacity-60 transition-opacity">
        <ArrowRight className="size-4 rotate-180" /> Zurück zu allen Produkten
      </Link>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        {/* Gallery */}
        <div className="lg:sticky lg:top-24">
          <div className="relative aspect-square rounded-[var(--radius-lg)] overflow-hidden" style={{ background: s.bg }}>
            <Image src={activeImg} alt={product.name} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-contain p-10 mix-blend-multiply" />
          </div>
          <div className="mt-4 flex gap-3">
            {gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(img)}
                className={`relative size-[66px] shrink-0 overflow-hidden border-2 transition-colors ${activeImg === img ? "border-[var(--primary)]" : "border-[var(--light-3)] hover:border-[var(--light-4)]"}`}
                style={{ background: s.bg }}
              >
                <Image src={img} alt="" fill sizes="66px" className="object-contain p-1.5 mix-blend-multiply" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="eyebrow text-[var(--light-5)] mb-2">{product.category}</p>
          <h1 className="font-body font-extrabold text-[24px] leading-[1.33] text-[var(--primary)]">{product.name}</h1>
          <p className="mt-2 text-[16px] text-[var(--secondary)]">
            <span className="font-semibold text-[var(--primary)]">{product.price}</span> pro Stück <span className="text-[var(--light-5)]">(exkl. MwSt.)</span>
          </p>

          {/* Variants */}
          {variants.length > 0 && (
            <div className="mt-8">
              <p className="text-[13px] font-semibold uppercase tracking-wide text-[var(--primary)] mb-3">Ähnliche Varianten</p>
              <div className="flex flex-wrap gap-2.5">
                {variants.slice(0, 14).map((v) => (
                  <Link key={v.id} href={`/produkt/${v.id}`} title={v.name} className="relative size-[66px] overflow-hidden border border-[var(--light-3)] hover:border-[var(--primary)] transition-colors" style={{ background: SWATCH[v.swatch].bg }}>
                    <Image src={v.image} alt={v.name} fill sizes="66px" className="object-contain p-1.5 mix-blend-multiply" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Sizes (apparel) or quantity */}
          {sized ? (
            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[var(--primary)]">Größen <span className="text-[var(--light-5)] normal-case font-normal">(Mindestmenge 25)</span></p>
                <button className="text-[12px] font-semibold uppercase tracking-wide text-[var(--primary)] underline underline-offset-2">Größentabelle</button>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-9 gap-2">
                {SIZES.map((sz) => (
                  <div key={sz} className="text-center">
                    <label className="block text-[12px] font-semibold text-[var(--secondary)] mb-1">{sz}</label>
                    <input type="number" min={0} defaultValue={0} className="w-full h-11 rounded-[var(--radius-sm)] border border-[var(--light-4)] text-center text-[14px] outline-none focus:border-[var(--primary)]" />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-8 max-w-[180px]">
              <label className="block text-[13px] font-semibold uppercase tracking-wide text-[var(--primary)] mb-2">Menge</label>
              <input type="number" min={1} defaultValue={50} className="w-full h-12 rounded-[var(--radius-sm)] border border-[var(--light-4)] px-4 text-[15px] outline-none focus:border-[var(--primary)]" />
            </div>
          )}

          {/* Bulk pricing tiers */}
          <div className="mt-8 overflow-hidden rounded-[var(--radius-md)] border border-[var(--light-3)]">
            <table className="w-full text-[13px]">
              <tbody>
                <tr className="border-b border-[var(--light-3)]">
                  <td className="bg-[var(--light-2)] px-4 py-2.5 font-semibold text-[var(--primary)]">Menge</td>
                  {TIERS.map((t) => <td key={t.qty} className="px-4 py-2.5 text-center text-[var(--secondary)]">{t.qty}+</td>)}
                </tr>
                <tr>
                  <td className="bg-[var(--light-2)] px-4 py-2.5 font-semibold text-[var(--primary)]">Rabatt</td>
                  {TIERS.map((t) => <td key={t.qty} className="px-4 py-2.5 text-center font-semibold text-[var(--accent-green-text)]">{t.off}</td>)}
                </tr>
              </tbody>
            </table>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/#beratung" className="inline-flex items-center justify-center gap-2 h-[52px] px-8 rounded-[var(--radius-pill)] bg-[var(--primary)] text-white text-[14px] font-semibold uppercase tracking-wide hover:bg-[var(--primary-hover)] transition-colors">
              Angebot anfragen <ArrowRight className="size-4" />
            </Link>
            <Link href="/#beratung" className="inline-flex items-center justify-center gap-2 h-[52px] px-8 rounded-[var(--radius-pill)] border-2 border-[var(--primary)] text-[var(--primary)] text-[14px] font-semibold uppercase tracking-wide hover:bg-[var(--primary)] hover:text-white transition-colors">
              Muster anfordern
            </Link>
          </div>

          {/* Reassurance */}
          <ul className="mt-7 flex flex-col gap-2.5">
            {["Digitaler Korrekturabzug vor der Produktion", "Logo-Veredelung: Druck, Gravur & Stickerei", "Schnelle Lieferung in ganz Österreich & DACH"].map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-[14px] text-[var(--secondary)]">
                <span className="grid place-items-center size-5 rounded-full bg-[var(--accent-green-light)] text-[var(--accent-green-text)]"><CheckIcon className="size-3" /></span>
                {t}
              </li>
            ))}
          </ul>

          {/* Description */}
          <div className="mt-10 border-t border-[var(--light-3)] pt-8">
            <h2 className="font-display text-[18px] font-bold text-[var(--primary)] mb-3">Produktbeschreibung</h2>
            <p className="text-[15px] leading-[1.7] text-[var(--secondary)]">
              {product.name} aus dem Dockmann-Sortiment – ideal als Werbeartikel mit Ihrem Logo.
              Wählen Sie Ihre Wunschmenge, laden Sie Ihr Logo hoch und erhalten Sie vor der Produktion
              einen digitalen Korrekturabzug. Nachhaltige Materialien, faire Staffelpreise und
              persönliche Beratung – aus Ebergassing für die ganze DACH-Region.
            </p>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16 md:mt-24 border-t border-[var(--light-3)] pt-12">
          <h2 className="font-display text-[clamp(22px,3vw,30px)] font-bold text-[var(--primary)] mb-8">Das könnte Ihnen auch gefallen</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {related.slice(0, 4).map((p) => (
              <Link key={p.id} href={`/produkt/${p.id}`} className="group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--light-3)] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.10)]">
                <div className="relative aspect-square" style={{ background: SWATCH[p.swatch].bg }}>
                  <Image src={p.image} alt={p.name} fill sizes="25vw" className="object-contain p-4 mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--light-5)]">{p.category}</p>
                  <h3 className="font-display text-[15px] font-bold leading-snug text-[var(--primary)] line-clamp-2">{p.name}</h3>
                  <p className="mt-2 text-[15px] font-semibold text-[var(--primary)]">{p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
