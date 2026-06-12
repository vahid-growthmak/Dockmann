import Image from "next/image";
import { AUTOMATION } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";
import { CheckIcon } from "@/components/icons";

export function Automation() {
  return (
    <section id="loesungen" className="py-16 md:py-24">
      <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Visual */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative aspect-square rounded-[var(--radius-xl)] overflow-hidden bg-[var(--accent-purple-light)]">
            <Image
              src="/images/warum-wir.png"
              alt="Werbeartikel-Branding von Dockmann"
              fill
              sizes="(min-width:1024px) 600px, 100vw"
              loading="eager"
              className="object-cover"
            />
          </div>
        </Reveal>

        {/* Copy + features */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow text-[var(--light-5)] mb-3">{AUTOMATION.eyebrow}</p>
            <h2 className="font-display font-bold tracking-tight text-[clamp(28px,4vw,46px)] leading-[1.08] text-[var(--primary)]">
              {AUTOMATION.title}
            </h2>
          </Reveal>
          <ul className="mt-8 flex flex-col divide-y divide-[var(--light-3)]">
            {AUTOMATION.features.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 70} className="flex gap-4 py-5">
                <span className="mt-0.5 grid place-items-center size-7 shrink-0 rounded-full bg-[var(--accent-green-light)] text-[var(--accent-green-text)]">
                  <CheckIcon className="size-4" />
                </span>
                <div>
                  <h3 className="font-display text-[18px] font-bold text-[var(--primary)]">{f.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-[var(--secondary)]">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={120}>
            <div className="mt-8">
              <Button href="#beratung" variant="primary" size="lg" arrow>{AUTOMATION.cta}</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
