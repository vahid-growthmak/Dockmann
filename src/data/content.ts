// Dockmann Werbeartikel — site content. German-first, mapped onto the swagmagic layout.

export type Swatch = "blue" | "purple" | "green" | "pink" | "yellow" | "dark";

export const NAV = {
  cta: "Beratung anfragen",
  links: [
    { label: "Katalog", href: "#katalog" },
    { label: "Shop nach", href: "#shop", hasMenu: true },
    { label: "Lösungen", href: "#loesungen", external: true },
  ],
};

// "Shop nach" mega menu — left tabs -> link columns -> promo image
export const MEGA_MENU = {
  tabs: [
    {
      label: "Anwendungsfälle",
      links: [
        "Mitarbeiter-Anerkennung", "Messen & Events", "Kundengeschenke",
        "Onboarding-Kits", "Markenbekanntheit", "Kundenbindung",
        "Teambuilding", "Vertriebs-Akquise", "Homeoffice", "VIP- & Executive-Geschenke",
      ],
    },
    {
      label: "Anlässe",
      links: [
        "Weihnachten", "Firmenjubiläum", "Mitarbeiter-Jubiläum", "Abschlussfeier",
        "Firmen-Retreats", "Messesaison", "Earth Day", "Sommerfest",
      ],
    },
    {
      label: "Teams & Rollen",
      links: ["Marketing", "Personal & HR", "Vertrieb", "Geschäftsführung", "Events", "Einkauf"],
    },
    {
      label: "Branchen",
      links: [
        "Vereine & Clubs", "Agenturen", "Gesundheitswesen", "Bildung", "Gastronomie",
        "IT & Technik", "Immobilien", "Finanzdienstleister", "Non-Profit & NGO", "Hotellerie",
      ],
    },
    {
      label: "Saison",
      links: ["Frühling", "Sommer", "Herbst", "Winter", "Weihnachtssaison", "Jahresende"],
    },
  ],
  promo: {
    title: "Werbeartikel, die verbinden",
    subtitle: "Premium-Merch mit Ihrem Logo – nachhaltig und DACH-weit geliefert.",
    cta: "Katalog ansehen",
    href: "#katalog",
  },
};

export const HERO = {
  eyebrow: "WERBUNG ZUM ANFASSEN",
  titleLines: ["Willkommen im", "Zentrum für Werbeartikel"],
  subtitle:
    "Tausende Werbeartikel mit Ihrem Logo. Nachhaltig produziert, schnell geliefert – in ganz Österreich und der DACH-Region.",
  primaryCta: "Katalog ansehen",
  secondaryCta: "Beratung anfragen",
};

export const CATEGORIES: { label: string; swatch: Swatch }[] = [
  { label: "TEXTILIEN", swatch: "blue" },
  { label: "TRINKFLASCHEN", swatch: "green" },
  { label: "TASCHEN", swatch: "purple" },
  { label: "BÜRO & SCHREIBEN", swatch: "yellow" },
  { label: "USB & ELEKTRONIK", swatch: "pink" },
  { label: "KÜCHE & ZUHAUSE", swatch: "blue" },
  { label: "WELLNESS & KOSMETIK", swatch: "green" },
  { label: "FREIZEIT & SPORT", swatch: "purple" },
  { label: "OUTDOOR & WERKZEUG", swatch: "yellow" },
  { label: "STREUARTIKEL", swatch: "pink" },
];

export const INDUSTRIES: { label: string; swatch: Swatch }[] = [
  { label: "VEREINE & CLUBS", swatch: "green" },
  { label: "AGENTUREN", swatch: "purple" },
  { label: "GESUNDHEITSWESEN", swatch: "blue" },
  { label: "BILDUNG", swatch: "yellow" },
  { label: "GASTRONOMIE", swatch: "pink" },
  { label: "IT & TECHNIK", swatch: "blue" },
  { label: "BAUGEWERBE", swatch: "yellow" },
  { label: "IMMOBILIEN", swatch: "green" },
  { label: "FINANZDIENSTLEISTER", swatch: "purple" },
  { label: "NON-PROFIT & NGO", swatch: "pink" },
  { label: "HOTELLERIE", swatch: "blue" },
  { label: "EVENTS & MESSEN", swatch: "purple" },
];

export const STYLE_TABS = [
  "NACHHALTIG",
  "T-SHIRTS",
  "STREUARTIKEL",
  "GESCHENKSETS",
  "UNTER 5 €",
  "EVENT-GIVEAWAYS",
  "BÜROARTIKEL",
  "NEUHEITEN",
  "TRINKFLASCHEN",
];

export const AUTOMATION = {
  eyebrow: "EINFACH BESTELLEN",
  title: "Branding auf Autopilot",
  features: [
    { title: "Digitaler Korrekturabzug", desc: "Sehen Sie Ihr Logo auf dem Produkt, bevor wir drucken." },
    { title: "Persönliche Beratung", desc: "Ein fester Ansprechpartner – kein anonymer Massenkatalog." },
    { title: "Nachhaltige Materialien", desc: "RPET und recycelte Werkstoffe als Standard, nicht als Aufpreis." },
    { title: "Schnelle Lieferung", desc: "Produktion und Versand in kürzester Zeit, DACH-weit." },
    { title: "Faire, transparente Preise", desc: "Staffelpreise ohne versteckte Kosten." },
  ],
  cta: "Beratung anfragen",
};

export const STATS = {
  eyebrow: "IHR LOGO, ÜBERALL",
  bigNumber: "10.000+",
  bigLabel: "Wege, es zu zeigen",
  title: "Werbeartikel-Profis seit Tag eins",
  subtitle: "Aus Ebergassing für ganz Österreich und die DACH-Region.",
  cta: "Katalog ansehen",
  items: [
    { value: "10.000+", label: "Produkte im Sortiment" },
    { value: "DACH", label: "Österreich & Deutschland" },
    { value: "100 %", label: "Persönliche Betreuung" },
    { value: "RPET", label: "Nachhaltige Linien" },
  ],
};

export const TESTIMONIAL = {
  quote:
    "Vom ersten Entwurf bis zur Lieferung lief alles persönlich und reibungslos. Die Werbeartikel kamen pünktlich und in einer Qualität, die unsere Mitglieder begeistert hat.",
  name: "Ihr Name hier",
  role: "Platzhalter – ersetzen Sie dies durch eine echte Kundenstimme",
};

export const SPOTLIGHT_TABS = [
  "TRINKFLASCHEN",
  "TASCHEN",
  "T-SHIRTS",
  "KUGELSCHREIBER",
  "TASSEN",
  "USB-STICKS",
];

export const SUSTAINABILITY = {
  text: "Wir setzen auf Nachhaltigkeit, achten auf Qualität, kuratieren mutige Kollektionen und liefern zuverlässig – damit Ihre Marke überall bestmöglich auftritt.",
  cta: "Über uns",
  pillars: [
    { label: "NACHHALTIG IM KERN", swatch: "green" as Swatch },
    { label: "VIELFÄLTIGES SORTIMENT", swatch: "purple" as Swatch },
    { label: "QUALITÄT IM FOKUS", swatch: "blue" as Swatch },
    { label: "DACH-WEITE LIEFERUNG", swatch: "pink" as Swatch },
  ],
};

export const OCCASIONS: { label: string; swatch: Swatch }[] = [
  { label: "MESSEN & EVENTS", swatch: "purple" },
  { label: "MITARBEITER-ONBOARDING", swatch: "blue" },
  { label: "KUNDENBINDUNG", swatch: "pink" },
  { label: "FIRMENJUBILÄUM", swatch: "yellow" },
  { label: "WEIHNACHTEN", swatch: "green" },
  { label: "PRODUKTLAUNCH", swatch: "purple" },
  { label: "EARTH DAY", swatch: "green" },
  { label: "SOMMERFEST", swatch: "yellow" },
];

export const BRANDS = [
  "Mid Ocean", "yourChoice", "RPET Collection", "Senang", "more than gifts",
  "ISJFORDEN", "RUBY", "Clothing Guide", "EOY Selection", "Outlet",
];

export const FINISHES = [
  {
    name: "Lasergravur",
    headline: "Edel, dauerhaft.",
    desc: "Die Gravur brennt Ihr Logo dauerhaft ins Material – für hochwertige Tassen, Flaschen und Metallartikel.",
    swatch: "dark" as Swatch,
  },
  {
    name: "Siebdruck",
    headline: "Farbstark, präzise.",
    desc: "Kräftige, deckende Farben auf Textilien und Taschen – ideal für große Auflagen mit klarem Markenauftritt.",
    swatch: "blue" as Swatch,
  },
  {
    name: "Stickerei",
    headline: "Hochwertig, fühlbar.",
    desc: "Gestickte Logos geben Polos, Caps und Workwear eine premium Haptik, die jeder sofort erkennt.",
    swatch: "green" as Swatch,
  },
];

export const FOOTER = {
  newsletter: {
    title: "Newsletter abonnieren",
    sub: "20 € Willkommensgutschein mit Code START20 – plus Inspiration und Aktionen.",
    placeholder: "Ihre E-Mail-Adresse",
    button: "Katalog ansehen",
  },
  columns: [
    { title: "Das Wichtigste", links: ["Beratung anfragen", "Referenzen", "Hilfe-Center", "Kontakt"] },
    { title: "Sortiment", links: ["Alle Produkte", "Katalog", "Anlässe", "Anwendungsfälle", "Branchen", "Saison"] },
    { title: "Unternehmen", links: ["Über uns", "Blog", "Karriere", "Sicherheit", "Cookie-Einstellungen"] },
  ],
  contact: {
    company: "DOCKMANN Digital Solutions · Zlatan Panic e.U.",
    address: "Dr.-Fred-Sinowatz-Straße 4A/19, 2435 Ebergassing, Österreich",
    email: "office@dockmann.com",
    phone: "+43 667 7653802",
  },
  legal: "Dockmann Werbeartikel – Alle Rechte vorbehalten © 2026",
};
