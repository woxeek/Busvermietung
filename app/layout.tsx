import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: `${site.name} – ${site.claim}`,
  description: `${site.van} mieten in Mistelbach und im Weinviertel. Ideal für Umzug, Baustelle und Transporte. Einfach online reservieren.`,
};

export const viewport: Viewport = { themeColor: "#0e1620", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
