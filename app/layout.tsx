import type { Metadata, Viewport } from "next";
import { Caveat, Cormorant_Garamond, Manrope } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { loveConfig } from "@/data/loveConfig";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-caveat",
  display: "swap",
});

// Full site address, used for link previews (WhatsApp, Instagram...).
// On Vercel this is filled in automatically; set NEXT_PUBLIC_SITE_URL to use a custom domain.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `Our Little Universe · for ${loveConfig.partnerName}`,
  description: loveConfig.hero.subtitle,
  // This is a private love letter, keep it out of search engines.
  robots: { index: false, follow: false },
  openGraph: {
    title: "Our Little Universe",
    description: loveConfig.hero.subtitle,
    images: [loveConfig.hero.image],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF8F3",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} ${caveat.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
