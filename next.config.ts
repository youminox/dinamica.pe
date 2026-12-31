import type { NextConfig } from "next";
import { BLOG_POSTS } from "./src/content/blog-posts";

const LEGACY_CATEGORIES = [
  "consejos-de-limpieza-para-oficinas",
  "importancia-de-la-desinfeccion-en-oficinas",
  "prevencion-de-plagas-en-oficinas",
  "mantenimiento-de-espacios-comerciales",
  "equipos-y-maquinaria-de-limpieza-industrial",
  "guias-de-limpieza-ecologica",
  "productos-de-limpieza-recomendados",
  "tendencias-en-limpieza-profesional",
  "casos-de-exito-y-buenas-practicas-de-limpieza",
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [128, 256, 384, 500],
  },
  trailingSlash: true,

  async redirects() {
    // 1-to-1 permanent redirects for the migrated WordPress articles
    const migratedPostRedirects = BLOG_POSTS.filter(
      (p) =>
        p.categorySlug !== "distritos-de-lima" &&
        p.categorySlug !== "ciudades-del-peru"
    ).map((p) => ({
      source: `/${p.categorySlug}/${p.slug}/`,
      destination: `/blog/${p.slug}/`,
      permanent: true,
    }));

    const seenSources = new Set(migratedPostRedirects.map((r) => r.source));

    // Explicit 1-to-1 permanent redirects for top historical GSC WordPress URLs
    const rawLegacyHighValueRedirects: Array<[string, string]> = [
      [
        "/casos-de-exito-y-buenas-practicas-de-limpieza/buenas-practicas-de-limpieza-aplicadas-en-call-centers/",
        "/blog/trucos-para-limpiar-call-centers-para-mantener-oficinas-impecables/",
      ],
      [
        "/casos-de-exito-y-buenas-practicas-de-limpieza/buenas-practicas-de-limpieza-aplicadas-en-call-centers-2/",
        "/blog/trucos-para-limpiar-call-centers-para-mantener-oficinas-impecables/",
      ],
      [
        "/casos-de-exito-y-buenas-practicas-de-limpieza/buenas-practicas-de-higiene-y-limpieza-en-call-centers/",
        "/blog/trucos-para-limpiar-call-centers-para-mantener-oficinas-impecables/",
      ],
      [
        "/consejos-de-limpieza-para-oficinas/formas-seguras-de-limpiar-call-centers-para-mantener-oficinas-impecables/",
        "/blog/trucos-para-limpiar-call-centers-para-mantener-oficinas-impecables/",
      ],
      [
        "/equipos-y-maquinaria-de-limpieza-industrial/tipos-de-maquinaria-de-limpieza-industrial-para-plantas-de-produccion/",
        "/blog/como-elegir-el-mejor-equipo-de-limpieza-para-plantas-de-produccion/",
      ],
      [
        "/equipos-y-maquinaria-de-limpieza-industrial/mantenimiento-esencial-de-equipos-de-limpieza-industrial-para-lineas-de-ensamblaje/",
        "/blog/como-elegir-el-mejor-equipo-de-limpieza-para-plantas-de-produccion/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/mantenimiento-preventivo-y-correctivo-en-sistemas-de-iluminacion-en-espacios-comerciales-todo-lo-que-debes-saber/",
        "/servicios/mantenimiento-integral/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/guia-definitiva-para-el-mantenimiento-de-sistemas-de-iluminacion-en-espacios-comerciales/",
        "/servicios/mantenimiento-integral/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/mantenimiento-preventivo-y-correctivo-en-aire-acondicionado-en-centros-comerciales-todo-lo-que-debes-saber/",
        "/blog/errores-que-debes-evitar-en-el-mantenimiento-de-aire-acondicionado-en-centros-comerciales/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/guia-definitiva-para-el-mantenimiento-de-food-courts-en-centros-comerciales/",
        "/blog/cada-cuanto-tiempo-se-debe-realizar-mantenimiento-en-areas-comunes-de-malls/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/problemas-comunes-en-el-mantenimiento-de-escaleras-electricas-en-centros-comerciales-y-como-solucionarlos/",
        "/blog/cada-cuanto-tiempo-se-debe-realizar-mantenimiento-en-areas-comunes-de-malls/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/problemas-comunes-en-el-mantenimiento-de-escaleras-electricas-en-centros-comerciales-y-como-solucionarlos-2/",
        "/blog/cada-cuanto-tiempo-se-debe-realizar-mantenimiento-en-areas-comunes-de-malls/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/guia-definitiva-para-el-mantenimiento-de-escaleras-electricas-en-centros-comerciales/",
        "/blog/cada-cuanto-tiempo-se-debe-realizar-mantenimiento-en-areas-comunes-de-malls/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/errores-que-debes-evitar-en-el-mantenimiento-de-escaleras-electricas-en-centros-comerciales/",
        "/blog/cada-cuanto-tiempo-se-debe-realizar-mantenimiento-en-areas-comunes-de-malls/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/importancia-de-un-buen-mantenimiento-en-techos-y-cubiertas-de-espacios-comerciales/",
        "/servicios/mantenimiento-integral/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/guia-definitiva-para-el-mantenimiento-de-techos-y-cubiertas-de-espacios-comerciales/",
        "/servicios/mantenimiento-integral/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/mejores-practicas-para-el-mantenimiento-de-locales-de-retail-hoy/",
        "/blog/como-asegurar-el-mantenimiento-perfecto-de-locales-de-retail/",
      ],
      [
        "/consejos-de-limpieza-para-oficinas/consejos-rapidos-para-limpiar-telefonos-de-escritorio-para-mantener-oficinas-impecables/",
        "/servicios/limpieza-para-empresas/",
      ],
      [
        "/consejos-de-limpieza-para-oficinas/metodos-efectivos-para-limpiar-telefonos-de-escritorio-para-mantener-oficinas-impecables/",
        "/servicios/limpieza-para-empresas/",
      ],
      [
        "/consejos-de-limpieza-para-oficinas/como-limpiar-telefonos-de-escritorio-para-mantener-oficinas-impecables/",
        "/servicios/limpieza-para-empresas/",
      ],
      [
        "/consejos-de-limpieza-para-oficinas/errores-comunes-al-limpiar-computadoras-de-oficina-para-mantener-oficinas-impecables/",
        "/servicios/limpieza-para-empresas/",
      ],
      [
        "/productos-de-limpieza-recomendados/productos-de-limpieza-ecologicos-ideales-para-computadoras/",
        "/servicios/limpieza-para-empresas/",
      ],
      [
        "/productos-de-limpieza-recomendados/comparativa-de-productos-de-limpieza-para-computadoras/",
        "/servicios/limpieza-para-empresas/",
      ],
      [
        "/consejos-de-limpieza-para-oficinas/pasos-para-limpiar-correctamente-pasillos-corporativos-para-mantener-oficinas-impecables/",
        "/blog/importancia-de-desinfectar-escaleras-y-pasillos-para-la-salud-laboral/",
      ],
      [
        "/consejos-de-limpieza-para-oficinas/mejores-practicas-para-limpiar-archivos-administrativos-para-mantener-oficinas-impecables/",
        "/blog/protocolos-de-desinfeccion-que-debes-aplicar-en-archivos-y-depositos-de-oficina/",
      ],
      [
        "/casos-de-exito-y-buenas-practicas-de-limpieza/buenas-practicas-de-limpieza-aplicadas-en-oficinas-corporativas/",
        "/servicios/limpieza-para-empresas/",
      ],
      [
        "/casos-de-exito-y-buenas-practicas-de-limpieza/ejemplos-inspiradores-de-limpieza-profesional-en-oficinas-corporativas/",
        "/servicios/limpieza-para-empresas/",
      ],
      [
        "/guias-de-limpieza-ecologica/consejos-para-aplicar-limpieza-ecologica-en-locales-comerciales/",
        "/blog/como-asegurar-el-mantenimiento-perfecto-de-locales-de-retail/",
      ],
      [
        "/productos-de-limpieza-recomendados/que-producto-de-limpieza-usar-para-alfombras/",
        "/servicios/lavado-de-alfombras-y-sillas-de-oficina/",
      ],
      [
        "/guias-de-limpieza-ecologica/errores-comunes-en-la-limpieza-ecologica-de-alfombras/",
        "/servicios/lavado-de-alfombras-y-sillas-de-oficina/",
      ],
      [
        "/productos-de-limpieza-recomendados/productos-caseros-recomendados-para-limpiar-fachadas/",
        "/servicios/limpieza-de-vidrios-y-fachadas-en-altura/",
      ],
      [
        "/productos-de-limpieza-recomendados/productos-de-limpieza-ecologicos-ideales-para-fachadas/",
        "/servicios/limpieza-de-vidrios-y-fachadas-en-altura/",
      ],
      [
        "/prevencion-de-plagas-en-oficinas/productos-recomendados-para-control-de-plagas-en-areas-de-cocina-en-oficinas/",
        "/blog/checklist-de-prevencion-de-plagas-en-areas-de-cafeteria-en-oficinas/",
      ],
      [
        "/prevencion-de-plagas-en-oficinas/importancia-del-control-de-plagas-en-areas-de-cocina-en-oficinas/",
        "/blog/checklist-de-prevencion-de-plagas-en-areas-de-cafeteria-en-oficinas/",
      ],
      [
        "/prevencion-de-plagas-en-oficinas/productos-recomendados-para-control-de-plagas-en-banos-de-oficinas/",
        "/servicios/fumigacion-y-desinfeccion-de-oficinas/",
      ],
      [
        "/prevencion-de-plagas-en-oficinas/errores-comunes-en-la-prevencion-de-plagas-en-oficinas-de-coworking/",
        "/servicios/fumigacion-y-desinfeccion-de-oficinas/",
      ],
      [
        "/guias-de-limpieza-ecologica/pasos-para-realizar-limpieza-ecologica-en-escuelas-2/",
        "/blog/guia-practica-de-limpieza-ecologica-para-escuelas/",
      ],
      [
        "/productos-de-limpieza-recomendados/que-producto-de-limpieza-usar-para-hospitales-2/",
        "/blog/avances-en-productos-de-limpieza-para-centros-de-salud/",
      ],
      [
        "/productos-de-limpieza-recomendados/que-producto-de-limpieza-usar-para-hospitales-3/",
        "/blog/avances-en-productos-de-limpieza-para-centros-de-salud/",
      ],
      [
        "/productos-de-limpieza-recomendados/mejores-productos-de-limpieza-recomendados-para-hospitales-2/",
        "/blog/avances-en-productos-de-limpieza-para-centros-de-salud/",
      ],
      [
        "/productos-de-limpieza-recomendados/top-productos-de-limpieza-recomendados-para-oficinas/",
        "/servicios/limpieza-para-empresas/",
      ],
      [
        "/productos-de-limpieza-recomendados/guia-de-productos-de-limpieza-recomendados-para-banos-publicos/",
        "/blog/como-limpiar-banos-corporativos-para-mantener-oficinas-impecables/",
      ],
      [
        "/productos-de-limpieza-recomendados/productos-de-limpieza-mas-efectivos-para-banos-publicos/",
        "/blog/como-limpiar-banos-corporativos-para-mantener-oficinas-impecables/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/importancia-de-un-buen-mantenimiento-en-plazas-comerciales/",
        "/servicios/mantenimiento-de-locales-comerciales-y-retail/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/checklist-esencial-para-el-mantenimiento-de-oficinas-comerciales/",
        "/servicios/mantenimiento-de-locales-comerciales-y-retail/",
      ],
      [
        "/mantenimiento-de-espacios-comerciales/como-asegurar-el-mantenimiento-perfecto-de-banos-de-centros-comerciales-2/",
        "/servicios/mantenimiento-de-locales-comerciales-y-retail/",
      ],
      [
        "/productos-de-limpieza-recomendados/que-producto-de-limpieza-usar-para-locales-comerciales-2/",
        "/servicios/mantenimiento-de-locales-comerciales-y-retail/",
      ],
      [
        "/productos-de-limpieza-recomendados/productos-caseros-recomendados-para-limpiar-locales-comerciales/",
        "/servicios/mantenimiento-de-locales-comerciales-y-retail/",
      ],
    ];

    const legacyHighValueRedirects = rawLegacyHighValueRedirects
      .filter(([source]) => {
        if (seenSources.has(source)) return false;
        seenSources.add(source);
        return true;
      })
      .map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      }));

    return [
      ...migratedPostRedirects,
      ...legacyHighValueRedirects,

      // Legacy WordPress sitemaps -> new dynamic sitemap.xml
      {
        source: "/wp-sitemap.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/sitemap_index.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/sitemap-index.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/post-sitemap.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/page-sitemap.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/category-sitemap.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },

      // Exact legacy category root index redirects ONLY (no :path* wildcards to avoid Soft 404s)
      {
        source: "/consejos-de-limpieza-para-oficinas/",
        destination: "/servicios/limpieza-para-empresas/",
        permanent: true,
      },
      {
        source: "/importancia-de-la-desinfeccion-en-oficinas/",
        destination: "/servicios/saneamiento-ambiental/",
        permanent: true,
      },
      {
        source: "/prevencion-de-plagas-en-oficinas/",
        destination: "/servicios/fumigacion-y-desinfeccion-de-oficinas/",
        permanent: true,
      },
      {
        source: "/mantenimiento-de-espacios-comerciales/",
        destination: "/servicios/mantenimiento-integral/",
        permanent: true,
      },
      {
        source: "/equipos-y-maquinaria-de-limpieza-industrial/",
        destination: "/blog/",
        permanent: true,
      },
      {
        source: "/guias-de-limpieza-ecologica/",
        destination: "/blog/",
        permanent: true,
      },
      {
        source: "/productos-de-limpieza-recomendados/",
        destination: "/blog/",
        permanent: true,
      },
      {
        source: "/tendencias-en-limpieza-profesional/",
        destination: "/blog/",
        permanent: true,
      },
      {
        source: "/casos-de-exito-y-buenas-practicas-de-limpieza/",
        destination: "/blog/",
        permanent: true,
      },

      // Keep Google Site Verification HTML files (google*.html) unblocked!
      {
        source: "/:path((?!google[a-f0-9]+).*).html",
        destination: "/",
        permanent: true,
      },
    ];
  },

  async rewrites() {
    // Serve HTTP 410 Gone in a single hop for deleted WordPress taxonomies, feeds & unmapped legacy posts
    const goneRules = [
      "/author/:path*",
      "/tag/:path*",
      "/category/:path*",
      "/uncategorized/:path*",
      "/blogs/:path*",
      "/feed/",
      "/feed",
      "/:path*/feed/",
      "/:path*/feed",
      "/:year(20\\d{2})/:rest*",
      "/wp-admin/:path*",
      "/wp-content/:path*",
      "/wp-includes/:path*",
      "/wp-json/:path*",
      ...LEGACY_CATEGORIES.flatMap((cat) => [
        `/${cat}/:slug+/`,
        `/${cat}/:slug+`,
      ]),
    ].map((source) => ({
      source,
      destination: "/api/gone/",
    }));

    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: goneRules,
    };
  },
};

export default nextConfig;
