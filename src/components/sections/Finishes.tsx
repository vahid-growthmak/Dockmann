import { FINISHES } from "@/data/content";
import { SWATCH } from "@/components/ui/swatch";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { SparkleIcon, ArrowUpRight } from "@/components/icons";

export function Finishes() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="VEREDELUNG"
          title="Drucktechniken, die für sich sprechen"
          className="mb-10 md:mb-14"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {FINISHES.map((f, i) => {
            const s = SWATCH[f.swatch];
            return (
              <Reveal as="article" key={f.name} delay={i * 90}>
                <div
                  className="group h-full rounded-[var(--radius-xl)] p-8 flex flex-col min-h-[340px] transition-transform duration-300 hover:-translate-y-1.5"
                  style={{ background: s.grad, color: s.text }}
                >
                  <div className="flex items-center justify-between">
                    <SparkleIcon className="size-7" />
                    <ArrowUpRight className="size-5 opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0" />
                  </div>
                  <p className="eyebrow mt-8 opacity-80">{f.name}</p>
                  <h3 className="font-display font-bold text-[26px] mt-2 leading-tight">{f.headline}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed opacity-85">{f.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
