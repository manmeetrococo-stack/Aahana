import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist_Mono, Jost } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/components/cart/cart-provider";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Aahana — Artificial Jewellery",
    template: "%s · Aahana",
  },
  description:
    "Shop gold-plated Indian artificial jewellery — kundan sets, American diamond rings, mangalsutra, jhumkas and bangles. Skin-safe, nickel-free and made for every day in Jaipur.",
  keywords: [
    "artificial jewellery",
    "gold plated jewellery",
    "American diamond rings",
    "kundan necklace",
    "mangalsutra",
    "jhumka earrings",
    "fashion jewellery online",
    "Aahana Jaipur",
  ],
  openGraph: {
    title: "Aahana — Artificial Jewellery",
    description:
      "Gold-plated Indian artificial jewellery — kundan, American diamonds and everyday sparkle, made in Jaipur.",
    type: "website",
    siteName: "Aahana",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aahana — Artificial Jewellery",
    description:
      "Gold-plated Indian artificial jewellery — kundan, American diamonds and everyday sparkle, made in Jaipur.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f3ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jost.variable} ${cormorant.variable} ${geistMono.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <TooltipProvider>
          <CartProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
            >
              Skip to content
            </a>
            <SiteHeader />
            <main id="main" className="min-h-[60vh]">
              {children}
            </main>
            <SiteFooter />
          </CartProvider>
          <Toaster />
        </TooltipProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
