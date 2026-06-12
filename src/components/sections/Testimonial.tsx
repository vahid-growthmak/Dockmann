import { TESTIMONIAL } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { FlowerMark } from "@/components/icons";

export function Testimonial() {
  return (
    <section className="py-16 md:py-24 bg-[var(--accent-blue-light)]">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <FlowerMark className="mx-auto size-12 mb-8" />
          <blockquote className="font-display font-medium text-[clamp(22px,3.2vw,34px)] leading-[1.3] tracking-tight text-[var(--primary)]">
            “{TESTIMONIAL.quote}”
          </blockquote>
          <div className="mt-8">
            <p className="font-display font-bold text-[17px] text-[var(--primary)]">{TESTIMONIAL.name}</p>
            <p className="text-[14px] text-[var(--secondary)] mt-0.5">{TESTIMONIAL.role}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
