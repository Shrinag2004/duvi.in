import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatBot } from "@/components/chatbot/ChatBot";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "SDV Ventures",
  description:
    "India's trusted partner for premium corporate gifting, new joiner kits, luxury CXO gifts, swag packs, and event merchandise.",
  url: "https://sdvventures.com",
  logo: "https://sdvventures.com/logo.png",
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
  title: {
    default: "SDV Ventures — Corporate Gifting & Event Management",
    template: "%s | SDV Ventures",
  },
  description:
    "SDV Ventures is India's trusted partner for premium corporate gifting, new joiner kits, luxury CXO gifts, and event merchandise. Serving 200+ brands.",
  openGraph: {
    siteName: "SDV Ventures",
    type: "website",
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
