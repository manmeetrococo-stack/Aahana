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
    default: "Aahana — Fine Jewellery",
    template: "%s · Aahana",
  },
  description:
    "Handcrafted Indian fine jewellery in BIS-hallmarked gold, kundan, polki and responsibly sourced stones. Rings, mangalsutra, jhumkas and bangles, made slowly in Jaipur.",
  keywords: [
    "fine jewellery",
    "gold rings",
    "diamond necklaces",
    "pearl earrings",
    "BIS-hallmarked gold",
    "kundan jewellery",
    "mangalsutra",
    "jhumka earrings",
    "Aahana Jaipur",
  ],
  openGraph: {
    title: "Aahana — Fine Jewellery",
    description:
      "Handcrafted Indian fine jewellery in BIS-hallmarked gold, kundan and responsibly sourced stones.",
    type: "website",
    siteName: "Aahana",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aahana — Fine Jewellery",
    description:
      "Handcrafted Indian fine jewellery in BIS-hallmarked gold, kundan and responsibly sourced stones.",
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
