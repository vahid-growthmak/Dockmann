import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/icons";

type Variant = "primary" | "outline" | "outlineLight";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-[var(--radius-pill)] transition-all duration-150 ease-out whitespace-nowrap select-none";

const variants: Record<Variant, string> = {
  primary: "bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)]",
  outline: "border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white",
  outlineLight: "border border-white/70 text-white hover:bg-white hover:text-[var(--primary)]",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-[14px] tracking-wide",
  lg: "h-[52px] px-8 text-[15px] tracking-wide",
};

export function Button({
  children,
  href = "#",
  variant = "primary",
  size = "md",
  arrow = false,
  className,
}: {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)}>
      <span className="uppercase">{children}</span>
      {arrow && <ArrowUpRight className="size-4" />}
    </Link>
  );
}
