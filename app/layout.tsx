import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/env";
import "./globals.css";

const titular = localFont({
  src: "./fonts/mona-sans-latin-wdth-normal.woff2",
  weight: "200 900", variable: "--font-titular", display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});
const lectura = localFont({
  src: [
    { path: "./fonts/literata-latin-wght-normal.woff2", style: "normal" },
    { path: "./fonts/literata-latin-wght-italic.woff2", style: "italic" },
  ],
  weight: "200 900", variable: "--font-lectura", display: "swap", preload: false,
});

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };
export const viewport: Viewport = { themeColor: "#072325" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={`${titular.variable} ${lectura.variable}`}>
      <body>{children}</body>
    </html>
  );
}
