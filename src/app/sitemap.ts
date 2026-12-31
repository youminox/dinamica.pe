import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/content/blog-posts";

const SITE_UPDATED_AT = new Date("2026-12-30");
const BROCHURE_UPDATED_AT = new Date("2026-11-01");

export default function sitemap(): MetadataRoute.Sitemap {
  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => {
    const isGeoSeo =
      post.categorySlug === "distritos-de-lima" ||
      post.categorySlug === "ciudades-del-peru";
    return {
      url: `https://dinamica.pe/blog/${post.slug}/`,
      lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: isGeoSeo ? "weekly" : "monthly",
      priority: isGeoSeo ? 0.85 : 0.7,
      images: [`https://dinamica.pe${post.imageUrl}`],
    };
  });

  return [
    {
      url: "https://dinamica.pe/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        "https://dinamica.pe/hero-image.png",
        "https://dinamica.pe/servicio-limpieza.jpg",
        "https://dinamica.pe/servicio-saneamiento.jpg",
        "https://dinamica.pe/servicio-mantenimiento.jpg",
      ],
    },
    {
      url: "https://dinamica.pe/servicios/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        "https://dinamica.pe/servicio-limpieza.jpg",
        "https://dinamica.pe/servicio-saneamiento.jpg",
        "https://dinamica.pe/servicio-mantenimiento.jpg",
      ],
    },
    {
      url: "https://dinamica.pe/servicios/limpieza-para-empresas/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["https://dinamica.pe/servicio-limpieza.jpg"],
    },
    {
      url: "https://dinamica.pe/servicios/saneamiento-ambiental/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["https://dinamica.pe/servicio-saneamiento.jpg"],
    },
    {
      url: "https://dinamica.pe/servicios/mantenimiento-integral/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["https://dinamica.pe/servicio-mantenimiento.jpg"],
    },
    {
      url: "https://dinamica.pe/servicios/fumigacion-y-desinfeccion-de-oficinas/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["https://dinamica.pe/servicio-saneamiento.jpg"],
    },
    {
      url: "https://dinamica.pe/servicios/limpieza-y-desinfeccion-de-cisternas-y-reservorios/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["https://dinamica.pe/proceso-ejecucion.jpg"],
    },
    {
      url: "https://dinamica.pe/servicios/lavado-de-alfombras-y-sillas-de-oficina/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["https://dinamica.pe/sector-oficinas.jpg"],
    },
    {
      url: "https://dinamica.pe/servicios/limpieza-de-vidrios-y-fachadas-en-altura/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["https://dinamica.pe/sector-comercio.jpg"],
    },
    {
      url: "https://dinamica.pe/servicios/outsourcing-personal-de-limpieza-empresas/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["https://dinamica.pe/proceso-supervision.jpg"],
    },
    {
      url: "https://dinamica.pe/servicios/mantenimiento-de-locales-comerciales-y-retail/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.9,
      images: ["https://dinamica.pe/sector-comercio.jpg"],
    },
    {
      url: "https://dinamica.pe/nosotros/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        "https://dinamica.pe/logo-dinamica.png",
        "https://dinamica.pe/proceso-supervision.jpg",
      ],
    },
    {
      url: "https://dinamica.pe/brochure/",
      lastModified: BROCHURE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
      images: ["https://dinamica.pe/hero-image.png"],
    },
    {
      url: "https://dinamica.pe/contacto/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://dinamica.pe/blog/",
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...blogEntries,
  ];
}
