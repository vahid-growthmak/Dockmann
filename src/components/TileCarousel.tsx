"use client";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { SWATCH } from "@/components/ui/swatch";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "@/components/icons";
import type { Swatch } from "@/data/content";
import { PRODUCTS } from "@/data/products";
import { cn } from "@/lib/utils";

export type Tile = { label: string; swatch: Swatch };

export function TileCarousel({ tiles, offset = 0 }: { tiles: Tile[]; offset?: number }) {
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", dragFree: true, containScroll: "trimSnaps" });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [snaps, setSnaps] = useState<number[]>([]);
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
    setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    setSnaps(embla.scrollSnapList());
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
  }, [embla, onSelect]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-5 md:gap-6">
          {tiles.map((t, i) => {
            const s = SWATCH[t.swatch];
            const prod = PRODUCTS[(offset + i * 3) % PRODUCTS.length];
            return (
              <Link
                key={t.label}
                href="#katalog"
                className="group relative shrink-0 basis-[80%] sm:basis-[44%] md:basis-[31%] lg:basis-[23.5%] overflow-hidden rounded-[var(--radius-lg)]"
                style={{ background: s.grad }}
              >
                <div className="aspect-[4/5] flex flex-col">
                  <div className="relative flex-1">
                    {prod?.image && (
                      <Image
                        src={prod.image}
                        alt={t.label}
                        fill
                        sizes="(min-width:1024px) 24vw, (min-width:640px) 44vw, 80vw"
                        className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-105 mix-blend-multiply"
                      />
                    )}
                    <span
                      className="absolute top-4 right-4 grid place-items-center size-9 rounded-full bg-white/70 backdrop-blur opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                      style={{ color: s.text }}
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <h3
                    className="px-5 pb-5 font-display text-[15px] font-bold tracking-wide leading-tight"
                    style={{ color: s.text }}
                  >
                    {t.label}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-7 flex items-center justify-between">
        <div className="flex gap-1.5">
          {snaps.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => embla?.scrollTo(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === selected ? "w-7 bg-[var(--primary)]" : "w-1.5 bg-[var(--light-4)]"
              )}
            />
          ))}
        </div>
        <div className="flex gap-2.5">
          <CarBtn disabled={!canPrev} onClick={() => embla?.scrollPrev()}>
            <ChevronLeft className="size-5" />
          </CarBtn>
          <CarBtn disabled={!canNext} onClick={() => embla?.scrollNext()}>
            <ChevronRight className="size-5" />
          </CarBtn>
        </div>
      </div>
    </div>
  );
}

function CarBtn({ children, disabled, onClick }: { children: React.ReactNode; disabled?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="grid place-items-center size-11 rounded-full border border-[var(--light-4)] text-[var(--primary)] transition-all duration-200 hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[var(--primary)]"
    >
      {children}
    </button>
  );
}
