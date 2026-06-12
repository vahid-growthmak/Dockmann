import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { SWATCH } from "@/components/ui/swatch";
import { ArrowUpRight } from "@/components/icons";

export function ProductCard({ product }: { product: Product }) {
  const s = SWATCH[product.swatch];
  return (
    <Link
      href={`/produkt/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--light-3)] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.10)]"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden" style={{ background: s.bg }}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 80vw"
          className="object-contain p-5 transition-transform duration-500 ease-out group-hover:scale-105 mix-blend-multiply"
        />
        <span className="absolute top-3 right-3 grid place-items-center size-9 rounded-full bg-white/90 text-[var(--primary)] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-sm">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--light-5)]">{product.category}</p>
        <h3 className="font-display text-[15px] font-bold leading-snug text-[var(--primary)] line-clamp-2">
          {product.name}
        </h3>
        <p className="mt-auto pt-2 text-[15px] font-semibold text-[var(--primary)]">{product.price}</p>
      </div>
    </Link>
  );
}
