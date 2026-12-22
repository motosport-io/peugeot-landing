import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionProvider } from "@/components/MotionProvider";
import { StageTransitionListener } from "@/components/StageTransition";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { assertReleasable } from "@/config/release";
import { isLive, site, siteUrl } from "@/config/site";
import "./globals.css";

assertReleasable();

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  title: { default: `אולם התצוגה | ${site.titleSuffix}`, template: `%s | ${site.titleSuffix}` },
  description: "שבעת דגמי Peugeot Motocycles בישראל באולם תצוגה דיגיטלי אחד.",
  openGraph: { type: "website", locale: "he_IL", siteName: site.titleSuffix },
  robots: isLive ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0d0e10" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="he" dir="rtl" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/heebo-hebrew-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/temp-archivo-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <a href="#main" className="sr-only z-50 bg-white p-3 text-black focus:not-sr-only focus:fixed focus:top-2 focus:right-2">
          דילוג לתוכן
        </a>
        <StageTransitionListener />
        <Header />
        <MotionProvider>
          <main id="main">{children}</main>
        </MotionProvider>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
