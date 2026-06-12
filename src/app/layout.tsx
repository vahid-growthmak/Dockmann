import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dockmann Werbeartikel | Premium Werbeartikel mit Logo bedrucken",
  description:
    "Werbung zum Anfassen. Tausende nachhaltige Werbeartikel mit Ihrem Logo – schnelle Lieferung, persönliche Beratung, faire Preise. Aus Österreich für die ganze DACH-Region.",
  icons: { icon: "/brand/dockmann-logo.jpg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
