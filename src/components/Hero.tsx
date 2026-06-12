import Image from "next/image";
import { HERO } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-heading">
      {/* Sky-blue gradient backdrop (matches template hero) */}
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg,#6f9fd6 0%,#7ba6da 38%,#9cc0e8 78%,#c4dbf2 100%)" }}
      />
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center lg:min-h-[clamp(480px,52vw,580px)] pt-10 pb-12 sm:pt-12 lg:py-16">
          {/* Copy */}
          <div className="max-w-xl text-white">
            <Reveal>
              <p className="eyebrow text-white/85 mb-4 sm:mb-5 text-[12px] sm:text-[13px]">{HERO.eyebrow}</p>
            </Reveal>
            <Reveal delay={80}>
              <h1
                id="hero-heading"
                className="font-display font-bold leading-[1.05] tracking-tight text-[clamp(34px,9vw,72px)]"
              >
                {HERO.titleLines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 sm:mt-6 text-[16px] sm:text-[18px] leading-[1.6] text-white/90 max-w-md">
                {HERO.subtitle}
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <Button href="#katalog" variant="primary" size="lg" className="w-full sm:w-auto">{HERO.primaryCta}</Button>
                <Button href="#beratung" variant="outlineLight" size="lg" arrow className="w-full sm:w-auto">{HERO.secondaryCta}</Button>
              </div>
            </Reveal>
          </div>

          {/* Visual — shown on all breakpoints; stacks below copy on mobile/tablet */}
          <Reveal delay={120} className="relative w-full">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[clamp(440px,46vw,540px)] rounded-[var(--radius-lg)] lg:rounded-none overflow-hidden lg:overflow-visible">
              <Image
                src="/images/senang.png"
                alt="Werbeartikel mit Logo von Dockmann"
                fill
                priority
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover lg:object-contain object-center lg:object-bottom lg:drop-shadow-2xl"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
