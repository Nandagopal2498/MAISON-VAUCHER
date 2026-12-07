import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { CompareProvider } from "@/components/product/CompareProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Toast } from "@/components/ui/Toast";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "Maison Vaucher | Luxury Timepieces & Haute Horlogerie",
    template: "%s | Maison Vaucher",
  },
  description:
    "Discover curated luxury watches from Patek Philippe, Vacheron Constantin, Audemars Piguet, A. Lange & Söhne, Omega, and Jaeger-LeCoultre. Authenticated provenance and insured delivery.",
  openGraph: {
    title: "Maison Vaucher | Luxury Timepieces & Haute Horlogerie",
    description:
      "Curated luxury watches with 100% genuine provenance, 5-year warranty, and free insured shipping.",
    type: "website",
    locale: "en_IN",
    siteName: "Maison Vaucher",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-[100dvh] flex-col bg-surface text-neutral-100">
        <CartProvider>
          <CompareProvider>
            <Suspense fallback={<div className="h-24 border-b border-outline-subtle bg-surface" />}>
              <Navbar />
            </Suspense>
            <main className="flex-1">{children}</main>
            <Footer />
            <Suspense fallback={null}>
              <FloatingWhatsApp />
            </Suspense>
            <CartDrawer />
            <Toast />
          </CompareProvider>
        </CartProvider>
      </body>
    </html>
  );
}
