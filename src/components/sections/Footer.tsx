"use client";
import Image from "next/image";
import Link from "next/link";
import { FOOTER } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight } from "@/components/icons";

export function Footer() {
  return (
    <footer id="beratung" className="bg-[var(--dark-2)] text-white">
      {/* Newsletter band */}
      <div className="container-x py-16 md:py-20 border-b border-white/10">
        <Reveal className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-display font-bold text-[clamp(26px,3.5vw,40px)] leading-tight">
              {FOOTER.newsletter.title}
            </h2>
            <p className="mt-3 text-white/70 text-[16px] max-w-md">{FOOTER.newsletter.sub}</p>
          </div>
          <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="nl-email" className="sr-only">E-Mail-Adresse</label>
            <input
              id="nl-email"
              type="email"
              placeholder={FOOTER.newsletter.placeholder}
              className="flex-1 h-[52px] rounded-[var(--radius-pill)] bg-white/10 border border-white/20 px-6 text-white placeholder:text-white/45 outline-none focus:border-white/60 transition-colors"
            />
            <button className="inline-flex items-center justify-center gap-2 h-[52px] px-8 rounded-[var(--radius-pill)] bg-white text-[var(--primary)] font-semibold uppercase text-[14px] tracking-wide hover:bg-white/90 transition-colors">
              {FOOTER.newsletter.button} <ArrowUpRight className="size-4" />
            </button>
          </form>
        </Reveal>
      </div>

      {/* Link columns */}
      <div className="container-x py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/brand/dockmann-logo.jpg"
            alt="Dockmann Werbeartikel"
            width={4142}
            height={481}
            className="h-8 w-auto bg-white rounded-md p-1.5"
          />
          <p className="mt-5 text-[14px] text-white/60 leading-relaxed">{FOOTER.contact.company}</p>
          <p className="mt-3 text-[14px] text-white/60 leading-relaxed">{FOOTER.contact.address}</p>
          <p className="mt-3 text-[14px] text-white/80">
            <a href={`mailto:${FOOTER.contact.email}`} className="hover:text-white">{FOOTER.contact.email}</a>
            <br />
            <a href={`tel:${FOOTER.contact.phone.replace(/\s/g, "")}`} className="hover:text-white">{FOOTER.contact.phone}</a>
          </p>
        </div>

        {FOOTER.columns.map((col) => (
          <div key={col.title}>
            <h3 className="font-display font-bold text-[15px] uppercase tracking-wide text-white/90">{col.title}</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {col.links.map((l) => (
                <li key={l}>
                  <Link href="#" className="text-[14px] text-white/60 hover:text-white transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Legal */}
      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-wrap items-center justify-between gap-4 text-[13px] text-white/50">
          <p>{FOOTER.legal}</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">AGB</Link>
            <Link href="#" className="hover:text-white">Datenschutz</Link>
            <Link href="#" className="hover:text-white">Impressum</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
