"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { NAV } from "@/data/content";
import { SearchIcon, UserIcon, CartIcon, ArrowUpRight, ChevronDown } from "@/components/icons";
import { MegaMenu } from "@/components/MegaMenu";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), 140);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white transition-shadow duration-300",
        scrolled || mega ? "shadow-[0_2px_16px_rgba(0,0,0,0.08)]" : "shadow-none"
      )}
      onMouseLeave={closeMega}
    >
      <div className="container-x flex items-center justify-between h-[72px] gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/brand/dockmann-logo.jpg"
            alt="Dockmann Werbeartikel"
            width={4142}
            height={481}
            priority
            className="h-7 w-auto md:h-8"
          />
        </Link>

        {/* Center nav */}
        <nav className="hidden lg:flex items-center gap-9 text-[15px] font-medium text-[var(--primary)]">
          {NAV.links.map((l) =>
            l.hasMenu ? (
              <button
                key={l.label}
                onMouseEnter={openMega}
                onClick={openMega}
                aria-expanded={mega}
                className="inline-flex items-center gap-1 hover:opacity-70 transition-opacity"
              >
                {l.label}
                <ChevronDown className={cn("size-4 text-[var(--light-5)] transition-transform duration-200", mega && "rotate-180")} />
              </button>
            ) : (
              <Link key={l.label} href={l.href} onMouseEnter={closeMega} className="inline-flex items-center gap-1 hover:opacity-70 transition-opacity">
                {l.label}
                {l.external && <ArrowUpRight className="size-3.5 text-[var(--light-5)]" />}
              </Link>
            )
          )}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3 md:gap-4">
          <Link
            href="#beratung"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-5 rounded-[var(--radius-pill)] bg-[var(--primary)] text-white text-[13px] font-semibold uppercase tracking-wide hover:bg-[var(--primary-hover)] transition-colors"
          >
            {NAV.cta} <ArrowUpRight className="size-3.5" />
          </Link>
          <div className="flex items-center gap-3 text-[var(--primary)]">
            <button aria-label="Suche" className="hover:opacity-60 transition-opacity"><SearchIcon className="size-5" /></button>
            <button aria-label="Konto" className="hover:opacity-60 transition-opacity"><UserIcon className="size-5" /></button>
            <button aria-label="Warenkorb" className="hover:opacity-60 transition-opacity"><CartIcon className="size-5" /></button>
          </div>
          {/* Mobile menu toggle */}
          <button
            aria-label="Menü"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid place-items-center size-9 -mr-1"
          >
            <span className="relative block w-5 h-[2px] bg-[var(--primary)] before:absolute before:-top-1.5 before:left-0 before:w-5 before:h-[2px] before:bg-[var(--primary)] after:absolute after:top-1.5 after:left-0 after:w-5 after:h-[2px] after:bg-[var(--primary)]" />
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      <div
        onMouseEnter={openMega}
        onMouseLeave={closeMega}
        className={cn(
          "hidden lg:block absolute inset-x-0 top-full border-t border-[var(--light-3)] bg-white shadow-[0_24px_40px_-12px_rgba(0,0,0,0.14)] origin-top transition-all duration-200",
          mega ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2 pointer-events-none"
        )}
      >
        <div className="container-x">
          <MegaMenu onNavigate={() => setMega(false)} />
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="lg:hidden border-t border-[var(--light-3)] bg-white px-6 py-5 flex flex-col gap-1 text-[var(--primary)]">
          {NAV.links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-3 border-b border-[var(--light-3)] text-[16px] font-medium"
            >
              {l.label}
              {l.external ? <ArrowUpRight className="size-4 text-[var(--light-5)]" /> : <ChevronDown className="size-4 -rotate-90 text-[var(--light-5)]" />}
            </Link>
          ))}
          <Link
            href="#beratung"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex items-center justify-center gap-2 h-12 rounded-[var(--radius-pill)] bg-[var(--primary)] text-white text-[14px] font-semibold uppercase tracking-wide"
          >
            {NAV.cta} <ArrowUpRight className="size-4" />
          </Link>
        </nav>
      )}
    </header>
  );
}
