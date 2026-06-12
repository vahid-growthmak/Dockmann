import Image from "next/image";
import { SUSTAINABILITY } from "@/data/content";
import { SWATCH } from "@/components/ui/swatch";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";
import { LeafIcon } from "@/components/icons";

export function Sustainability() {
  return (
    <section className="py-16 md:py-24 bg-[var(--light-2)]">
      <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal>
          <div className="relative aspect-[4/3] rounded-[var(--radius-xl)] overflow-hidden">
            <Image
              src="/images/banner-farben.png"
              alt="Nachhaltige Werbeartikel von Dockmann"
              fill
              sizes="(min-width:1024px) 600px, 100vw"
              loading="eager"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--accent-green-light)] px-4 py-2 text-[13px] font-semibold uppercase tracking-wide text-[var(--accent-green-text)]">
              <LeafIcon className="size-4" /> Nachhaltigkeit
            </span>
            <p className="mt-6 font-display font-bold text-[clamp(22px,3vw,34px)] leading-[1.25] tracking-tight text-[var(--primary)]">
              {SUSTAINABILITY.text}
            </p>
          </Reveal>
          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            {SUSTAINABILITY.pillars.map((p, i) => {
              const s = SWATCH[p.swatch];
              return (
                <Reveal as="div" key={p.label} delay={i * 70}>
                  <div
                    className="rounded-[var(--radius-md)] px-5 py-4 text-[13px] font-semibold uppercase tracking-wide"
                    style={{ background: s.bg, color: s.text }}
                  >
                    {p.label}
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={120}>
            <div className="mt-8">
              <Button href="#ueber-uns" variant="outline" size="lg" arrow>{SUSTAINABILITY.cta}</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
