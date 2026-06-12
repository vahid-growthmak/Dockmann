import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  linkLabel,
  linkHref = "#katalog",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  linkLabel?: string;
  linkHref?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <Reveal className="max-w-2xl">
        {eyebrow && <p className="eyebrow text-[var(--light-5)] mb-3">{eyebrow}</p>}
        <h2 className="font-display font-bold tracking-tight text-[clamp(28px,4vw,44px)] leading-[1.1] text-[var(--primary)]">
          {title}
        </h2>
      </Reveal>
      {linkLabel && (
        <Link
          href={linkHref}
          className="group inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-wider text-[var(--primary)] hover:opacity-60 transition-opacity"
        >
          {linkLabel}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      )}
    </div>
  );
}
