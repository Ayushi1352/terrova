import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import rawData from "@/data/templates.json";
import type { TerrovaTemplateData } from "@/types/templates.types";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import "./globals.css";

// Archivo (a sturdy grotesque; its width axis gives the titles their wide, built look) and Manrope for everything else.
// Both are variable fonts, so they carry every weight.
const manrope = Manrope({ subsets: ["latin"], fallback: ["Arial", "sans-serif"], variable: "--font-manrope" });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], fallback: ["Arial", "sans-serif"], variable: "--font-archivo" });

const templateData: TerrovaTemplateData = rawData;
const sectionData = templateData.categories.Construction.sections;
const commonData = templateData.common;
const headerData = sectionData.Header?.variants?.ConstructionHeader1;
// The footer lists the header menu's links and its "Contact Us" button (whose id is the button's link, "#contact").
const footerLinks = headerData ? [...headerData.navLinks, { id: headerData.buttonUrl, label: headerData.buttonText, url: headerData.buttonUrl }] : [];

const fontVariables = {
  "--font-primary": commonData.theme.fonts.primary,
  "--font-display": commonData.theme.fonts.display,
} as CSSProperties;

export const metadata: Metadata = {
  title: commonData.metadata.title,
  description: commonData.metadata.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={commonData.metadata.lang}
      style={fontVariables}
      data-scroll-behavior="smooth"
      // Root font size: 16px, and from 1024px up it follows a 1920px canvas (1rem = 1/120 of the screen, at most 16px),
      // so 1920px, 1440px and 1024px screens show exactly the same layout, only scaled.
      // Every size on the page is in rem, so it all scales together. Menu links scroll smoothly to their section.
      className={`${manrope.variable} ${archivo.variable} h-full text-[16px] lg:text-[length:min(16px,calc(100vw/120))] scroll-smooth antialiased [&_:where(a[href],button:not(:disabled),select,summary,[role=button])]:cursor-pointer motion-reduce:scroll-auto motion-reduce:[&_*]:!duration-[0.01ms]`}
    >
      <body className="min-h-full bg-[var(--color-bg-backdrop)] font-sans text-[var(--color-text)] selection:bg-[var(--color-terracotta)] selection:text-[var(--color-white)]">
        {/*
          The whole site sits in one frame, at most 1920px wide and centred. Up to 1920px it fills the screen, so
          nothing changes; on wider screens or when the browser is zoomed out the page stays in the middle with
          equal space on both sides instead of stretching.
        */}
        <div className="mx-auto flex min-h-screen w-full max-w-[120rem] flex-col overflow-x-clip bg-[var(--color-bg-main)]">
          <Header data={headerData} company={commonData.company} />
          {children}
          <ScrollReveal />
          <Footer data={commonData.Footer} company={commonData.company} links={footerLinks} />
        </div>
      </body>
    </html>
  );
}
