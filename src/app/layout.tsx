import Link from "next/link";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";
import { brand } from "@/studio/catalog";
import { Header } from "@/studio/ui";
export const metadata = {
  title: {
    default: brand + " Beauty & Makeover Studio",
    template: "%s | " + brand,
  },
  description:
    "Discover your look. Design your beauty. Own your moment. Explore bridal styling, virtual makeup and sample appointments.",
  robots: { index: false },
  openGraph: { images: ["/bride.webp"] },
  twitter: { card: "summary_large_image" },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ),
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <strong>{brand} · Beauty & Makeover Studio</strong>
          <p>
            Demonstration only · All portraits are AI-generated. No live
            bookings or messaging.
          </p>
          {[
            "faq",
            "artists",
            "blog",
            "dashboard",
            "testimonials",
            "privacy",
            "terms",
            "cancellation",
            "refund-policy",
            "ai-disclaimer",
          ].map((k) => (
            <Link prefetch={false} key={k} href={"/" + k}>
              {k.replaceAll("-", " ")}
            </Link>
          ))}
          <p>Powered by XALVERIQ</p>
        </footer>
      </body>
    </html>
  );
}
