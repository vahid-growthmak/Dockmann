import { BRANDS } from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";

function Row({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="marquee-track flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div
        className="flex gap-4 pr-4 animate-marquee shrink-0 items-center"
        style={{ animationDuration: "30s", animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[...BRANDS, ...BRANDS].map((b, i) => (
          <span
            key={b + i}
            className="shrink-0 grid place-items-center h-20 min-w-[180px] rounded-[var(--radius-lg)] border border-[var(--light-3)] bg-white px-8 font-display text-[20px] font-bold text-[var(--primary)]"
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}

export function BrandsMarquee() {
  return (
    <section className="py-16 md:py-24 bg-[var(--light-2)]">
      <div className="container-x mb-10 md:mb-12">
        <SectionHeading
          eyebrow="EINE PLATTFORM"
          title="Top-Marken & Kollektionen für Werbeartikel"
        />
      </div>
      <div className="flex flex-col gap-4">
        <Row />
        <Row reverse />
      </div>
    </section>
  );
}
