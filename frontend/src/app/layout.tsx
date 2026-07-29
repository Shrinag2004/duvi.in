import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatBot } from "@/components/chatbot/ChatBot";
import { SITE_URL } from "@/lib/utils";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "SDV Ventures",
  description:
    "India's trusted partner for premium corporate gifting, new joiner kits, luxury CXO gifts, swag packs, and event merchandise.",
  url: SITE_URL,
  // NOTE: `logo` is omitted deliberately — there is no logo asset in public/
  // yet, and pointing Google's structured-data crawler at a 404 is worse than
  // leaving the field out. Add public/logo.png, then restore it here.
  telephone: "+91-88840-00789",
  email: "design@duvi.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "#132, 1st Floor, Kantha Court, Lalbag Main Road, Sudhama Nagar",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    postalCode: "560027",
    addressCountry: "IN",
  },
  areaServed: "IN",
  priceRange: "₹₹₹",
  sameAs: [
    "https://linkedin.com",
    "https://instagram.com",
    "https://facebook.com",
  ],
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SDV Ventures — Corporate Gifting & Event Management",
    template: "%s | SDV Ventures",
  },
  description:
    "SDV Ventures is India's trusted partner for premium corporate gifting, new joiner kits, luxury CXO gifts, and event merchandise. Serving 100+ brands.",
  openGraph: {
    siteName: "SDV Ventures",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-background text-text-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <TopBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  );
}
