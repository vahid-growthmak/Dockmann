import { STATS } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/Reveal";
import { GlobeIcon } from "@/components/icons";

export function Stats() {
  return (
    <section className="py-16 md:py-24 bg-[var(--dark-2)] text-white">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="eyebrow text-white/55 mb-4">{STATS.eyebrow}</p>
            <p className="font-display font-bold leading-none text-[clamp(64px,11vw,140px)] tracking-tight">
              {STATS.bigNumber}
            </p>
            <p className="font-display text-[clamp(20px,3vw,32px)] text-white/80 -mt-1">{STATS.bigLabel}</p>
            <div className="mt-8">
              <Button href="#katalog" variant="outlineLight" size="lg" arrow>{STATS.cta}</Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex items-center gap-3 text-white/70 mb-6">
              <GlobeIcon className="size-5" />
              <span className="text-[15px]">{STATS.subtitle}</span>
            </div>
            <h3 className="font-display font-bold text-[clamp(22px,3vw,30px)] mb-8 max-w-md">{STATS.title}</h3>
            <div className="grid grid-cols-2 gap-px bg-white/15 rounded-[var(--radius-lg)] overflow-hidden">
              {STATS.items.map((it) => (
                <div key={it.label} className="bg-[var(--dark-2)] p-6">
                  <p className="font-display font-bold text-[28px] text-white">{it.value}</p>
                  <p className="text-[14px] text-white/60 mt-1">{it.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
