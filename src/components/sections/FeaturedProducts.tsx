import { SectionHeading } from "@/components/SectionHeading";
import { ProductCarousel } from "@/components/ProductCarousel";
import { FEATURED_PRODUCTS } from "@/data/products";
import { cn } from "@/lib/utils";

export function FeaturedProducts({ className }: { className?: string }) {
  return (
    <section className={cn("py-16 md:py-24", className)}>
      <div className="container-x">
        <SectionHeading
          eyebrow="BELIEBT BEI TEAMS"
          title="Bestseller mit Ihrem Logo"
          linkLabel="Alle Produkte"
          className="mb-10 md:mb-12"
        />
        <ProductCarousel products={FEATURED_PRODUCTS} />
      </div>
    </section>
  );
}
