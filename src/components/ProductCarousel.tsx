"use client";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ProductCard } from "@/components/ProductCard";
import { ChevronLeft, ChevronRight } from "@/components/icons";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

export function ProductCarousel({ products }: { products: Product[] }) {
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", dragFree: true, containScroll: "trimSnaps" });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
  }, [embla, onSelect]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 md:gap-5">
          {products.map((p) => (
            <div key={p.id} className="shrink-0 basis-[72%] sm:basis-[45%] md:basis-[31%] lg:basis-[23%]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-7 flex justify-end gap-2.5">
        <CarBtn disabled={!canPrev} onClick={() => embla?.scrollPrev()}><ChevronLeft className="size-5" /></CarBtn>
        <CarBtn disabled={!canNext} onClick={() => embla?.scrollNext()}><ChevronRight className="size-5" /></CarBtn>
      </div>
    </div>
  );
}

function CarBtn({ children, disabled, onClick }: { children: React.ReactNode; disabled?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "grid place-items-center size-11 rounded-full border border-[var(--light-4)] text-[var(--primary)] transition-all duration-200",
        "hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] disabled:opacity-30"
      )}
    >
      {children}
    </button>
  );
}
