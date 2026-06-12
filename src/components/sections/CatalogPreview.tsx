import { SectionHeading } from "@/components/SectionHeading";
import { ProductCarousel } from "@/components/ProductCarousel";
import { PRODUCTS_BY_CATEGORY } from "@/data/products";
import { cn } from "@/lib/utils";

/** Shows the first N catalog categories, each as a labelled product row. */
export function CatalogPreview({ count = 3, className }: { count?: number; className?: string }) {
  const cats = PRODUCTS_BY_CATEGORY.slice(0, count);
  return (
    <section id="catalog-preview" className={cn("py-16 md:py-24", className)}>
      <div className="container-x">
        <SectionHeading
          eyebrow="DIREKT AUS DEM KATALOG"
          title="Stöbern Sie nach Kategorie"
          linkLabel="Ganzen Katalog ansehen"
          className="mb-12 md:mb-16"
        />
        <div className="flex flex-col gap-16 md:gap-20">
          {cats.map((c) => (
            <div key={c.category}>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-display text-[20px] md:text-[24px] font-bold text-[var(--primary)]">{c.category}</h3>
                <span className="text-[13px] font-medium text-[var(--light-5)]">{c.items.length} Produkte</span>
              </div>
              <ProductCarousel products={c.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
