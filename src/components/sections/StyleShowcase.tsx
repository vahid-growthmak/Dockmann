import { STYLE_TABS } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";
import { SWATCH } from "@/components/ui/swatch";
import type { Swatch } from "@/data/content";

const ORDER: Swatch[] = ["green", "blue", "pink", "purple", "yellow"];

function PillRow({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...STYLE_TABS].reverse() : STYLE_TABS;
  return (
    <div className="marquee-track flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div
        className="flex gap-3 pr-3 animate-marquee shrink-0"
        style={{ animationDuration: reverse ? "38s" : "32s", animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[...items, ...items].map((label, i) => {
          const s = SWATCH[ORDER[i % ORDER.length]];
          return (
            <span
              key={label + i}
              className="shrink-0 rounded-[var(--radius-pill)] px-6 py-3 text-[14px] font-semibold uppercase tracking-wide"
              style={{ background: s.bg, color: s.text }}
            >
              {label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function StyleShowcase() {
  return (
    <section id="shop" className="py-16 md:py-24 bg-[var(--light-2)]">
      <div className="flex flex-col gap-4">
        <PillRow />
        <PillRow reverse />
      </div>
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center mt-14 md:mt-20">
          <p className="eyebrow text-[var(--light-5)] mb-4">WERBEARTIKEL FÜR ALLE</p>
          <h2 className="font-display font-bold tracking-tight text-[clamp(30px,5vw,56px)] leading-[1.08] text-[var(--primary)]">
            Wählen Sie Ihren{" "}
            <span className="italic text-[var(--accent-purple)]">Stil</span>{" "}
            aus dem größten Werbeartikel-Sortiment
          </h2>
          <p className="mt-6 text-[18px] leading-relaxed text-[var(--secondary)] max-w-xl mx-auto">
            Lassen Sie Ihre Marke sprechen – mit Premium-Produkten aus einem der größten Kataloge Europas.
          </p>
          <div className="mt-9 flex justify-center">
            <Button href="#katalog" variant="primary" size="lg" arrow>Sortiment durchstöbern</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
