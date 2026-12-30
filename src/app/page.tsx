import type { Metadata } from "next";
import { content } from "@/content/content";
import HomePageClient from "@/components/HomePageClient";

export const metadata: Metadata = {
  title: content.seo.title,
  description: content.seo.description,
  keywords: content.seo.keywords,
  alternates: {
    canonical: "https://dinamica.pe/",
  },
  openGraph: {
    title: content.seo.title,
    description: content.seo.description,
    url: "https://dinamica.pe/",
    siteName: content.company.legalName,
    images: [{ url: content.seo.ogImage, width: 1200, height: 630 }],
    locale: "es_PE",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/hero-image.webp"
        type="image/webp"
        fetchPriority="high"
      />
      <HomePageClient />
    </>
  );
}
