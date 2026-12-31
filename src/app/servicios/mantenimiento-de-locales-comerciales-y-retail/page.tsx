import type { Metadata } from "next";
import SpecializedServicePage, {
  type SpecializedServiceData,
} from "@/components/SpecializedServicePage";

export const metadata: Metadata = {
  title: "Mantenimiento de Locales Comerciales y Retail Lima | DINÁMICA",
  description:
    "Mantenimiento preventivo y correctivo de locales comerciales, tiendas retail, agencias bancarias y módulos en malls de Lima. Atención nocturna, SCTR e ITSE.",
  alternates: {
    canonical:
      "https://dinamica.pe/servicios/mantenimiento-de-locales-comerciales-y-retail/",
  },
  openGraph: {
    title: "Mantenimiento de Locales Comerciales y Retail Lima | DINÁMICA",
    description:
      "Soporte técnico integral en iluminación LED, tableros eléctricos, pozos a tierra, gasfitería, pintura nocturna y drywall para tiendas y centros comerciales en Lima.",
    url: "https://dinamica.pe/servicios/mantenimiento-de-locales-comerciales-y-retail/",
    type: "website",
    locale: "es_PE",
    siteName: "DINAMICA SERVICIO DE LIMPIEZA SAC",
    images: [
      { url: "https://dinamica.pe/sector-comercio.jpg", width: 1200, height: 800 },
    ],
  },
};

const DATA: SpecializedServiceData = {
  slug: "mantenimiento-de-locales-comerciales-y-retail",
  breadcrumbName: "Mantenimiento de Locales Comerciales y Retail",
  badge: "Atención Nocturna en Malls · SCTR · Normativa ITSE / INDECI",
  h1: "Mantenimiento de Locales Comerciales, Tiendas Retail y Malls en Lima",
  intro:
    "Garantizamos la continuidad operativa y la imagen impecable de tiendas retail, franquicias, agencias bancarias, showrooms y locales dentro de centros comerciales en Lima y provincias. Ejecutamos mantenimiento preventivo y correctivo en horarios nocturnos (cierre de mall) con técnicos en planilla, SCTR, EPP y carpeta documental lista para seguridad del centro comercial.",
  image: "/sector-comercio.jpg",
  imageAlt:
    "Mantenimiento preventivo y correctivo de locales comerciales y tiendas retail en Lima — DINÁMICA",
  serviceType: "Mantenimiento de Locales Comerciales y Retail",
  serviceDescription:
    "Mantenimiento preventivo y correctivo para locales comerciales, tiendas en centros comerciales, showrooms y agencias bancarias en Lima: iluminación LED, electricidad ITSE, gasfitería, pintura nocturna, puertas templadas y drywall.",
  overviewTitle:
    "Por qué las cadenas retail y locales en malls requieren mantenimiento especializado",
  overviewParagraphs: [
    "En el sector retail y de atención al público en Lima, una luminaria apagada en vitrina, un freno hidráulico trabado en la puerta de vidrio, una fuga de agua en baños o una observación eléctrica en una inspección ITSE / INDECI significan pérdida directa de ventas, multas municipales y cierre temporal del punto de venta.",
    "Los centros comerciales y galerías corporativas (como Jockey Plaza, Larcomar, Plaza San Miguel, Real Plaza Salaverry, Open Plaza, MegaPlaza o Mallplaza) aplican controles estrictos de ingreso: solo autorizan cuadrillas que presenten con anticipación permisos de trabajo nocturno, pólizas SCTR Salud y Pensión, Seguro Vida Ley, matriz IPERC y supervisión responsable.",
    "En DINÁMICA SERVICIO DE LIMPIEZA S.A.C. (RUC 20612233161) centralizamos el mantenimiento preventivo y correctivo de una o múltiples tiendas bajo un solo contrato corporativo, facturación electrónica formal (sujeta a detracción SPOT cuando corresponda), reportes fotográficos antes/después de cada intervención y tiempos rápidos de respuesta ante emergencias.",
  ],
  scopesTitle: "Especialidades técnicas para tiendas, agencias y centros comerciales",
  scopes: [
    {
      title: "Iluminación Comercial y Tableros Eléctricos",
      description:
        "Reemplazo y balanceo de rieles de iluminación LED, dicroicos de vitrina, luces de emergencia, tomacorrientes estabilizados, mantenimiento de tableros termomagnéticos y medición de pozos a tierra para inspecciones ITSE / INDECI.",
    },
    {
      title: "Gasfitería Comercial y Fluxómetros",
      description:
        "Mantenimiento preventivo y correctivo de fluxómetros, válvulas temporizadas, griferías sensor, trampas de grasa ligeras, desatoros, bombas presurizadoras y detección oportuna de filtraciones en baños y áreas de servicio.",
    },
    {
      title: "Pintura Nocturna sin Cerrar Ventas",
      description:
        "Repintado de fachadas interiores, zócalos, almacenes de tienda y muros de exhibición con pintura látex lavable o epóxica de secado rápido y bajo olor, ejecutado entre las 10:00 p.m. y las 6:00 a.m.",
    },
    {
      title: "Puertas Templadas, Frenos y Cerrajería",
      description:
        "Regulación y cambio de frenos hidráulicos de piso, brazos cierra-puertas, bisagras, cerraduras electromagnéticas, picaportes y chapas de seguridad en mamparas de alto tránsito y puertas de almacén.",
    },
    {
      title: "Drywall, Cielo Raso y Carpintería Menor",
      description:
        "Resane y parcheo de tabiquería en drywall, reemplazo de baldosas acústicas manchadas o dañadas, zócalos, repisas de trastienda y adecuaciones rápidas para lanzamientos de campaña o remodelaciones express.",
    },
    {
      title: "Planes Multi-Tienda y Atención de Malls",
      description:
        "Cronogramas preventivos mensuales o trimestrales para redes de franquicias, farmacias, bancos y retailers con ticket de seguimiento digital, inventario de incidencias por local y un único gerente de cuenta.",
    },
  ],
  processTitle: "Gestión ágil para no detener tus ventas",
  processSteps: [
    {
      step: "1",
      title: "Levantamiento técnico del local o cadena",
      description:
        "Evaluamos tablero eléctrico, luminarias, puertas, servicios higiénicos, muros y accesos del mall para armar un checklist preventivo por sede.",
    },
    {
      step: "2",
      title: "Trámite de permisos y carpeta SST",
      description:
        "Enviamos previamente DNI, SCTR Salud/Pensión, Vida Ley, ATS, IPERC y relación de herramientas y materiales exigida por la administración del centro comercial.",
    },
    {
      step: "3",
      title: "Intervención nocturna o de madrugada",
      description:
        "Ejecutamos los trabajos tras el cierre de tienda protegiendo mercadería, pisos y vitrinas, dejando todo aspirado, limpio y operativo antes de la apertura.",
    },
    {
      step: "4",
      title: "Reporte fotográfico y cierre de ticket",
      description:
        "Entregamos informe de antes/después, acta de conformidad firmada por el administrador de tienda y recomendaciones preventivas para evitar nuevas fallas.",
    },
  ],
  complianceTitle: "Respaldo documental para centros comerciales y auditorías",
  complianceItems: [
    "Personal técnico 100% en planilla PLAME con SCTR Salud y Pensión y Seguro Vida Ley.",
    "Protocolos de seguridad Ley N° 29783, EPP completo, PETAR y ATS para trabajos eléctricos o en escalera/altura.",
    "Fichas técnicas y hojas MSDS de pinturas, selladores y químicos de mantenimiento.",
    "Facturación electrónica corporativa (RUC 20612233161) y póliza de Responsabilidad Civil.",
    "Acompañamiento técnico para levantamiento de observaciones municipales e INDECI (ITSE).",
    "Integración opcional con limpieza diaria de tienda, vidrios y fumigación DIGESA.",
  ],
  sectorsTitle: "Formatos comerciales que atendemos en Lima y Perú",
  sectors: [
    {
      title: "Tiendas en Centros Comerciales",
      description:
        "Moda, calzado, tecnología, ópticas, jugueterías y módulos de pasillo con permisos nocturnos en todos los malls de Lima.",
    },
    {
      title: "Showrooms y Concesionarios",
      description:
        "Mantenimiento estético impecable en salas de exhibición de alto valor, iluminación focalizada y grandes mamparas.",
    },
    {
      title: "Agencias Bancarias y Retail",
      description:
        "Técnicos con verificación de antecedentes policiales, penales y judiciales para operar en zonas sensibles y cajas.",
    },
    {
      title: "Franquicias y Plazas Comerciales",
      description:
        "Cobertura consolidada para múltiples locales en San Isidro, Miraflores, Surco, San Miguel, Callao y provincias.",
    },
  ],
  faqs: [
    {
      question:
        "¿Realizan mantenimiento de locales comerciales de noche dentro de centros comerciales en Lima?",
      answer:
        "Sí. El 85% de nuestras intervenciones retail se programan entre las 10:00 p.m. y las 6:00 a.m. Nos encargamos de remitir con anticipación el SCTR, Vida Ley, DNI, lista de equipos y permisos SST que exige la administración de cada mall.",
    },
    {
      question:
        "¿Pueden ayudar a levantar observaciones eléctricas o sanitarias de una inspección ITSE / INDECI?",
      answer:
        "Sí. Revisamos y adecuamos tableros eléctricos, señalización y luces de emergencia, tomacorrientes, pozos a tierra (coordinando protocolo), fijaciones de luminarias, cerraduras y sanitarios para cumplir con Defensa Civil.",
    },
    {
      question:
        "¿Ofrecen contratos preventivos para cadenas con varias tiendas o sucursales?",
      answer:
        "Sí. Estructuramos abonos mensuales o trimestrales multi-tienda con tarifa estandarizada, visitas preventivas programadas, bolsa de horas correctivas y reporte ejecutivo consolidado para el jefe de infraestructura o expansión.",
    },
    {
      question:
        "¿Cuánto tardan en atender una emergencia eléctrica o de gasfitería en una tienda?",
      answer:
        "Para clientes con contrato activo en Lima Metropolitana coordinamos respuesta técnica prioritaria el mismo día (habitualmente entre 2 y 4 horas para contingencias críticas en horario comercial o apertura temprana).",
    },
  ],
  ctaTitle:
    "Mantén tus locales comerciales y tiendas retail impecables todos los días",
  ctaDescription:
    "Solicita una visita técnica gratuita o un plan preventivo multi-tienda en Lima y provincias con personal formal, SCTR y facturación corporativa.",
  whatsappText:
    "Hola DINÁMICA, deseo cotizar el servicio de mantenimiento preventivo y correctivo para locales comerciales / tiendas retail.",
  relatedServices: [
    {
      title: "Mantenimiento Integral de Instalaciones",
      href: "/servicios/mantenimiento-integral/",
      description:
        "Electricidad, gasfitería, pintura corporativa, luminarias LED y drywall para oficinas y edificios.",
    },
    {
      title: "Limpieza de Vidrios y Fachadas en Altura",
      href: "/servicios/limpieza-de-vidrios-y-fachadas-en-altura/",
      description:
        "Escaparates panorámicos, marquesinas y fachadas comerciales libres de salitre y hollín.",
    },
    {
      title: "Fumigación y Desinfección de Oficinas",
      href: "/servicios/fumigacion-y-desinfeccion-de-oficinas/",
      description:
        "Certificado DIGESA válido para licencias municipales, malls e inspecciones INDECI.",
    },
  ],
};

export default function MantenimientoLocalesRetailPage() {
  return <SpecializedServicePage data={DATA} />;
}
