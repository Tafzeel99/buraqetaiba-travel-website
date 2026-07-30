import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Amiri } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import "flag-icons/css/flag-icons.min.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ScrollProgress from "@/components/ScrollProgress";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});
const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});
const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});
const brand = localFont({
  src: "./fonts/FelixTitling.ttf",
  variable: "--font-brand",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://buraqetaiba.com"),
  title: {
    default: "Buraq e Taiba — Travel & Tours | Umrah, Visas & Tours from Karachi",
    template: "%s | Buraq e Taiba Travel & Tours",
  },
  description:
    "Premium Umrah packages, worldwide visa services, international tours, flights and hotels from Karachi. Karachi's trusted travel partner for Pakistani families.",
  keywords: [
    "Umrah packages Karachi",
    "Umrah packages from Pakistan",
    "travel agency Karachi",
    "visa services Pakistan",
    "Saudi visa from Pakistan",
    "Dubai visit visa",
    "Schengen visa Pakistan",
    "international tours from Pakistan",
    "hotels in Makkah and Madinah",
    "travel insurance Pakistan",
    "Buraq e Taiba",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Buraq e Taiba — Travel & Tours",
    description:
      "Premium Umrah, worldwide visas and curated international tours from Karachi.",
    type: "website",
    locale: "en_PK",
    siteName: "Buraq e Taiba Travel & Tours",
    images: [{ url: "/images/logo.png", width: 512, height: 512, alt: "Buraq e Taiba Travel & Tours" }],
  },
  twitter: {
    card: "summary",
    title: "Buraq e Taiba — Travel & Tours",
    description:
      "Premium Umrah, worldwide visas and curated international tours from Karachi.",
    images: ["/images/logo.png"],
  },
  robots: { index: true, follow: true },
};

/** Organization schema — helps Google show business info in search results. */
const orgSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Buraq e Taiba Travel & Tours (Pvt) Ltd",
  url: "https://buraqetaiba.com",
  logo: "https://buraqetaiba.com/images/logo.png",
  description:
    "Karachi-based travel agency offering Umrah packages, worldwide visa services, international tours, hotels and travel insurance.",
  telephone: "+923318881035",
  email: "buraqetaibatt@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office # 25, Hanif Center, SF-10, Block-B, North Nazimabad",
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK",
  },
  openingHours: "Mo-Sa 10:00-20:00",
  sameAs: [
    "https://www.facebook.com/buraqetaibatravels",
    "https://www.instagram.com/buraqetaiba_travels",
  ],
  areaServed: "Pakistan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${amiri.variable} ${brand.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
