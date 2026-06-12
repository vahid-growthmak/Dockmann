import { SectionHeading } from "@/components/SectionHeading";
import { TileCarousel, type Tile } from "@/components/TileCarousel";
import { cn } from "@/lib/utils";

export function CarouselSection({
  id,
  eyebrow,
  title,
  linkLabel,
  tiles,
  offset = 0,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  linkLabel?: string;
  tiles: Tile[];
  offset?: number;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-16 md:py-24", className)}>
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} linkLabel={linkLabel} className="mb-10 md:mb-12" />
        <TileCarousel tiles={tiles} offset={offset} />
      </div>
    </section>
  );
}
