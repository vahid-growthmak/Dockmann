"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS_BY_CATEGORY } from "@/data/products";
import { SWATCH } from "@/components/ui/swatch";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/icons";
import { cn } from "@/lib/utils";

const CATS = PRODUCTS_BY_CATEGORY;

export function ProductSpotlight() {
  const [active, setActive] = useState(0);
  const cat = CATS[active] ?? CATS[0];
  const s = SWATCH[cat.swatch];
  const featured = cat.items[0];
  const rest = cat.items.slice(1, 5);

  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <Reveal className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <p className="eyebrow text-[var(--light-5)] mb-3">DER WERBEARTIKEL-SPOTLIGHT</p>
          <h2 className="font-display font-bold tracking-tight text-[clamp(28px,4vw,46px)] leading-[1.1] text-[var(--primary)]">
            Produkte, die auffallen
          </h2>
          <p className="mt-4 text-[17px] text-[var(--secondary)]">Eine Plattform. Alle Ihre Lieblingsprodukte.</p>
        </Reveal>

        {/* Tabs = real categories */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {CATS.map((c, i) => (
            <button
              key={c.category}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-[var(--radius-pill)] px-5 py-2.5 text-[13px] font-semibold uppercase tracking-wide transition-all duration-200",
                i === active ? "bg-[var(--primary)] text-white" : "bg-[var(--light-3)] text-[var(--secondary)] hover:bg-[var(--light-4)]"
              )}
            >
              {c.category}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div key={active} className="grid lg:grid-cols-2 gap-6 animate-[fadeIn_0.4s_ease-out]">
          {/* Featured product */}
          {featured && (
            <div className="relative overflow-hidden rounded-[var(--radius-xl)] flex flex-col" style={{ background: s.grad }}>
              <div className="relative aspect-[16/12] lg:aspect-auto lg:flex-1 min-h-[280px]">
                <Image
                  src={featured.image}
                  alt={featured.name}
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-contain p-10 mix-blend-multiply"
                />
              </div>
              <div className="p-8 pt-0">
                <p className="eyebrow mb-2" style={{ color: s.text }}>{cat.category}</p>
                <h3 className="font-display font-bold text-[clamp(22px,3vw,32px)] leading-tight" style={{ color: s.text }}>
                  {featured.name}
                </h3>
                <p className="mt-2 text-[18px] font-semibold" style={{ color: s.text }}>{featured.price}</p>
                <div className="mt-6">
                  <Button href={`/produkt/${featured.id}`} variant="primary" size="md" arrow>Jetzt entdecken</Button>
                </div>
              </div>
            </div>
          )}

          {/* Grid of more products */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {rest.map((p) => (
              <Link
                key={p.id}
                href={`/produkt/${p.id}`}
                className="group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--light-3)] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.10)]"
              >
                <div className="relative aspect-square" style={{ background: SWATCH[cat.swatch].bg }}>
                  <Image src={p.image} alt={p.name} fill sizes="25vw" className="object-contain p-4 mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute top-2.5 right-2.5 grid place-items-center size-8 rounded-full bg-white/90 text-[var(--primary)] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
                <div className="p-3">
                  <h4 className="font-display text-[13px] font-bold leading-snug text-[var(--primary)] line-clamp-1">{p.name}</h4>
                  <p className="text-[13px] font-semibold text-[var(--secondary)] mt-0.5">{p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
