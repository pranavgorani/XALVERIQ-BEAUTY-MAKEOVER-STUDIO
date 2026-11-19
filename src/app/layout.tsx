import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ELLARA STUDIO — Beauty, Style & Timeless Artistry",
  description: "Personalized makeup, elegant hairstyling, and beautiful experiences created around you.",
  metadataBase: new URL("https://ellara-studio.vercel.app"),
  openGraph: {
    title: "ELLARA STUDIO — Beauty, Style & Timeless Artistry",
    description: "Personalized makeup, elegant hairstyling, and beautiful experiences created around you.",
    url: "https://ellara-studio.vercel.app",
    siteName: "ELLARA STUDIO",
    images: [
      {
        url: "/media/hero-poster.jpg",
        width: 1200,
        height: 630,
        alt: "ELLARA STUDIO Luxury Beauty Atelier",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ELLARA STUDIO — Beauty, Style & Timeless Artistry",
    description: "Personalized makeup, elegant hairstyling, and beautiful experiences created around you.",
    images: ["/media/hero-poster.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} scroll-smooth`}>
      <body className="bg-cream-100 text-espresso-900 antialiased selection:bg-terracotta-100 selection:text-terracotta-700 min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
