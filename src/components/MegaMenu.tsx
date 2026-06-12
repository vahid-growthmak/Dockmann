"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MEGA_MENU } from "@/data/content";
import { FEATURED_PRODUCTS } from "@/data/products";
import { ArrowUpRight } from "@/components/icons";
import { cn } from "@/lib/utils";

export function MegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  const [active, setActive] = useState(0);
  const tab = MEGA_MENU.tabs[active];
  // a product-on-model image for the promo column
  const promoImg = FEATURED_PRODUCTS.find((p) => p.category === "Textilien")?.image ?? FEATURED_PRODUCTS[0]?.image;

  return (
    <div className="grid grid-cols-[200px_1fr_300px] gap-8 p-8 lg:p-10">
      {/* Left tabs */}
      <div className="flex flex-col gap-1 border-r border-[var(--light-3)] pr-6">
        {MEGA_MENU.tabs.map((t, i) => (
          <button
            key={t.label}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={cn(
              "text-left py-2.5 text-[16px] font-medium transition-colors",
              i === active
                ? "text-[var(--primary)] underline underline-offset-[6px] decoration-2"
                : "text-[var(--secondary)] hover:text-[var(--primary)]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Link columns */}
      <div className="columns-2 gap-8 [column-fill:balance] content-start">
        {tab.links.map((l) => (
          <Link
            key={l}
            href="#katalog"
            onClick={onNavigate}
            className="block break-inside-avoid py-2.5 text-[16px] leading-6 text-[var(--primary)] hover:text-[var(--accent-blue)] transition-colors"
          >
            {l}
          </Link>
        ))}
      </div>

      {/* Promo image */}
      <Link href={MEGA_MENU.promo.href} onClick={onNavigate} className="group relative overflow-hidden rounded-[var(--radius-lg)] bg-[var(--accent-blue-light)]">
        {promoImg && (
          <Image src={promoImg} alt={MEGA_MENU.promo.title} fill sizes="300px" className="object-contain p-8 mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
        )}
        <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/55 to-transparent">
          <p className="font-display text-[18px] font-bold leading-tight text-white">{MEGA_MENU.promo.title}</p>
          <p className="mt-1 text-[13px] text-white/85 line-clamp-2">{MEGA_MENU.promo.subtitle}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-white">
            {MEGA_MENU.promo.cta} <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </Link>
    </div>
  );
}
