import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CategoryShowcase } from "@/components/sections/CategoryShowcase";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { CarouselSection } from "@/components/sections/CarouselSection";
import { StyleShowcase } from "@/components/sections/StyleShowcase";
import { Automation } from "@/components/sections/Automation";
import { Stats } from "@/components/sections/Stats";
import { CatalogPreview } from "@/components/sections/CatalogPreview";
import { Testimonial } from "@/components/sections/Testimonial";
import { ProductSpotlight } from "@/components/sections/ProductSpotlight";
import { Sustainability } from "@/components/sections/Sustainability";
import { BrandsMarquee } from "@/components/sections/BrandsMarquee";
import { Finishes } from "@/components/sections/Finishes";
import { Footer } from "@/components/sections/Footer";
import { INDUSTRIES, OCCASIONS } from "@/data/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        {/* Real product categories */}
        <CategoryShowcase />

        {/* Real bestseller products */}
        <FeaturedProducts className="bg-[var(--light-2)]" />

        <CarouselSection
          eyebrow="FÜR JEDEN ANLASS"
          title="Werbeartikel für jede Branche"
          linkLabel="Alle ansehen"
          tiles={INDUSTRIES}
        />

        <StyleShowcase />
        <Automation />
        <Stats />

        {/* Real catalog categories with product rows */}
        <CatalogPreview count={3} className="bg-[var(--light-2)]" />

        <Testimonial />
        <ProductSpotlight />
        <Sustainability />

        <CarouselSection
          eyebrow="WERBEARTIKEL FÜR JEDEN ANLASS"
          title="Passend zu jedem Moment"
          linkLabel="Alle ansehen"
          tiles={OCCASIONS}
          offset={40}
        />

        <BrandsMarquee />
        <Finishes />
      </main>
      <Footer />
    </>
  );
}
