import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  category: "furniture manufacturing",
  creator: siteConfig.name,
  keywords: [
    "Hacıoğulları Mebel Fabriki",
    "premium mebel",
    "fərdi mebel istehsalı",
    "mətbəx mebeli",
    "yataq otağı mebeli",
    "qonaq otağı mebeli",
    "Azerbaycan mebel fabriki",
  ],
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: false,
  },
  openGraph: {
    type: "website",
    locale: "az_AZ",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FAF9F6",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="az" className={manrope.variable}>
      <body className="font-sans antialiased">
        <a
          className="fixed left-4 top-4 z-[100] -translate-y-20 rounded-button bg-foreground px-5 py-3 text-sm font-semibold text-surface transition focus:translate-y-0"
          href="#main-content"
        >
          Əsas məzmuna keç
        </a>
        {children}
      </body>
    </html>
  );
}