import type { Metadata } from "next";

import React from "react";
import Script from "next/script";
import { Instrument_Sans, Inter, Italiana } from "next/font/google";
import { cn } from "@/utilities/ui";
import { AdminBar } from "@/components/AdminBar";
import { draftMode } from "next/headers";
import { Footer } from "@/globals/Footer/Component";
import { Header } from "@/globals/Header/Component";
import { getServerSideURL } from "@/utilities/getURL";

import "./styles.css";
import { Providers } from "@/providers";

export const metadata: Metadata = {
  description: "ELLA'FÉ handbag hooks. Elevating every detail.",
  metadataBase: new URL(getServerSideURL()),
  title: {
    default: "ELLA'FÉ | Elevating every detail",
    template: "%s | ELLA'FÉ",
  },
};

const italiana = Italiana({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-italiana",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: "500",
  display: "swap",
  variable: "--font-instrument",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isEnabled } = await draftMode();

  return (
    <html
      className={cn(italiana.variable, inter.variable, instrumentSans.variable)}
      data-theme="light"
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        <Script id="homepage-intro-boot" strategy="beforeInteractive">
          {`(function(){try{if(location.pathname!=='/')return;var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var conn=navigator.connection||{};var save=conn.saveData;var slow=/(^|-)2g$/.test(conn.effectiveType||'');var seen=sessionStorage.getItem('ellafe:intro-played');document.documentElement.dataset.intro=(reduce||save||slow||seen)?'skip':'active';}catch(e){}})();`}
        </Script>
      </head>
      <body>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
