import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { content } from "@/content/content";
import AmazonClickTracker from "./AmazonClickTracker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: content.seo.title,
  description: content.seo.description,
  keywords: content.seo.keywords,
  metadataBase: new URL(content.company.website),
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/favicon-512.png",
  },
  openGraph: {
    title: content.seo.title,
    description: content.seo.description,
    url: content.company.website,
    siteName: content.company.legalName,
    images: [{ url: content.seo.ogImage, width: 1200, height: 630 }],
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: content.seo.title,
    description: content.seo.description,
    images: [content.seo.ogImage],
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
  const organizationGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": "https://dinamica.pe/#organization",
        name: content.company.name,
        legalName: content.company.legalName,
        description: content.seo.description,
        url: "https://dinamica.pe/",
        telephone: "+51981561681",
        email: content.company.email,
        logo: "https://dinamica.pe/logo-dinamica.png",
        image: "https://dinamica.pe/hero-image.png",
        taxID: content.company.ruc,
        foundingDate: "2015",
        sameAs: [
          "https://proflimsa.pe/",
          "https://carloslingan.pe/",
          "https://charlielingan.com/es",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Calle Los Antares 320, Oficina 602, Torre B, Urbanización La Arbolada",
          addressLocality: "Santiago de Surco",
          addressRegion: "Lima",
          postalCode: "15038",
          addressCountry: "PE",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -12.1068,
          longitude: -76.9774,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "08:00",
          closes: "18:00",
        },
        areaServed: {
          "@type": "Country",
          name: "Perú",
        },
        priceRange: "$$",
      },
      {
        "@type": "WebSite",
        "@id": "https://dinamica.pe/#website",
        url: "https://dinamica.pe/",
        name: "DINÁMICA — Servicio de Limpieza para Oficinas y Empresas",
        inLanguage: "es-PE",
        publisher: { "@id": "https://dinamica.pe/#organization" },
      },
    ],
  };

  return (
    <html lang="es" className={inter.variable}>
      <head>
        {/* Google AdSense verification & script in <head> */}
        <meta name="google-adsense-account" content="ca-pub-1070738569472471" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1070738569472471"
          crossOrigin="anonymous"
        ></script>

        {/* Preconnect to third-party origins */}
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link
          rel="preconnect"
          href="https://fundingchoicesmessages.google.com"
          crossOrigin="anonymous"
        />

        {/* Schema: Organization/LocalBusiness + WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationGraph),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <AmazonClickTracker />
      </body>
    </html>
  );
}
