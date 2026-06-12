import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { ProductDetail } from "@/components/ProductDetail";
import { PRODUCTS, getProductById, getRelatedProducts } from "@/data/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Produkt nicht gefunden | Dockmann Werbeartikel" };
  return {
    title: `${product.name} mit Logo bedrucken | Dockmann Werbeartikel`,
    description: `${product.name} als Werbeartikel mit Ihrem Logo – ${product.price} pro Stück. Digitaler Korrekturabzug, nachhaltige Materialien, schnelle Lieferung in der DACH-Region.`,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const variants = getRelatedProducts(product.category, product.id, 14);
  const related = getRelatedProducts(product.category, product.id, 8).slice(0, 4);

  return (
    <>
      <Header />
      <main>
        <ProductDetail product={product} variants={variants} related={related} />
      </main>
      <Footer />
    </>
  );
}
