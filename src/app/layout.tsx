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
        alternateName: [
          "Empresa Dinámica",
          "Dinámica Limpieza Corporativa",
          "DINAMICA SERVICIO DE LIMPIEZA S.A.C.",
          "Dinámica Perú",
        ],
        legalName: content.company.legalName,
        slogan: content.company.slogan,
        description: content.seo.description,
        url: "https://dinamica.pe/",
        telephone: "+51981561681",
        email: content.company.email,
        logo: "https://dinamica.pe/logo-dinamica.png",
        image: "https://dinamica.pe/hero-image.png",
        taxID: content.company.ruc,
        foundingDate: "2015",
        hasMap: "https://maps.google.com/?q=-12.1068,-76.9774",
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
        areaServed: [
          { "@type": "City", name: "Lima" },
          { "@type": "AdministrativeArea", name: "Callao" },
          { "@type": "City", name: "Arequipa" },
          { "@type": "City", name: "Trujillo" },
          { "@type": "City", name: "Piura" },
          { "@type": "City", name: "Ica" },
          { "@type": "City", name: "Huaraz" },
          { "@type": "Country", name: "Perú" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios Corporativos de Limpieza, Saneamiento y Mantenimiento",
          itemListElement: [
            { "@type": "Offer", url: "https://dinamica.pe/servicios/limpieza-para-empresas/" },
            { "@type": "Offer", url: "https://dinamica.pe/servicios/saneamiento-ambiental/" },
            { "@type": "Offer", url: "https://dinamica.pe/servicios/mantenimiento-integral/" },
            { "@type": "Offer", url: "https://dinamica.pe/servicios/fumigacion-y-desinfeccion-de-oficinas/" },
            { "@type": "Offer", url: "https://dinamica.pe/servicios/limpieza-y-desinfeccion-de-cisternas-y-reservorios/" },
            { "@type": "Offer", url: "https://dinamica.pe/servicios/lavado-de-alfombras-y-sillas-de-oficina/" },
            { "@type": "Offer", url: "https://dinamica.pe/servicios/limpieza-de-vidrios-y-fachadas-en-altura/" },
            { "@type": "Offer", url: "https://dinamica.pe/servicios/outsourcing-personal-de-limpieza-empresas/" },
            { "@type": "Offer", url: "https://dinamica.pe/servicios/mantenimiento-de-locales-comerciales-y-retail/" },
          ],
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
