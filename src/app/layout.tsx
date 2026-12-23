import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { RESTAURANT } from "@/data/restaurant";
import { OrderingShell } from "@/components/ordering/OrderingShell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${RESTAURANT.name} — Wood-Fired Dum Biryani & Family Dining in Pallikaranai`,
  description: RESTAURANT.seoDescription,
  keywords: [
    "AR Minar Family Restaurant",
    "Pallikaranai Biryani",
    "Chennai Family Restaurant",
    "Mutton Dum Biryani",
    "Late Night Dining Pallikaranai",
    "Velachery Main Road Restaurant",
  ],
  openGraph: {
    title: `${RESTAURANT.name} — Pallikaranai, Chennai`,
    description: RESTAURANT.seoDescription,
    type: "website",
    locale: "en_IN",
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
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-transparent text-[#F4EEE5] font-sans relative">
        {/* Global Black & Gold Marble Project Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/bg-black-gold-marble.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-[#0C0908]/32" />
        </div>
        <div className="relative z-10">
          <OrderingShell>{children}</OrderingShell>
        </div>
      </body>
    </html>
  );
}
