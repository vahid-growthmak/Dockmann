import type { Swatch } from "@/data/content";

/** Maps a swatch name to the template's soft-tile palette (light bg + dark accent text). */
export const SWATCH: Record<Swatch, { bg: string; text: string; dot: string; grad: string }> = {
  blue:   { bg: "var(--accent-blue-light)",   text: "var(--accent-blue-text)",   dot: "var(--accent-blue)",   grad: "linear-gradient(135deg,#ebf4ff,#cfe3ff)" },
  purple: { bg: "var(--accent-purple-light)", text: "var(--accent-purple-text)", dot: "var(--accent-purple)", grad: "linear-gradient(135deg,#f6ecfd,#e8d0fa)" },
  green:  { bg: "var(--accent-green-light)",  text: "var(--accent-green-text)",  dot: "var(--accent-green)",  grad: "linear-gradient(135deg,#eff9eb,#d8f1cc)" },
  pink:   { bg: "var(--accent-pink-light)",   text: "var(--accent-pink-text)",   dot: "var(--accent-pink)",   grad: "linear-gradient(135deg,#feebf0,#ffd6e0)" },
  yellow: { bg: "var(--accent-yellow-light)", text: "var(--accent-yellow-text)", dot: "var(--accent-yellow)", grad: "linear-gradient(135deg,#fefaee,#fdeecb)" },
  dark:   { bg: "#181818",                     text: "#ffffff",                   dot: "#ffffff",              grad: "linear-gradient(135deg,#2c2d2e,#000000)" },
};
