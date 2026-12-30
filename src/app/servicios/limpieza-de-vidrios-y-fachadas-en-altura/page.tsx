import type { Metadata } from "next";
import SpecializedServicePage, {
  type SpecializedServiceData,
} from "@/components/SpecializedServicePage";

export const metadata: Metadata = {
  title: "Limpieza de Vidrios y Fachadas en Altura Lima | DINÁMICA",
  description:
    "Limpieza profesional de vidrios, mamparas y fachadas en altura para edificios en Lima. Técnicos certificados, PETAR, arneses ANSI y SCTR vigente.",
  alternates: {
    canonical:
      "https://dinamica.pe/servicios/limpieza-de-vidrios-y-fachadas-en-altura/",
  },
  openGraph: {
    title: "Limpieza de Vidrios y Fachadas en Altura Lima | DINÁMICA",
    description:
      "Servicio certificado de limpieza de muros cortina, ventanales y fachadas corporativas con estrictos protocolos de seguridad Ley N° 29783.",
    url: "https://dinamica.pe/servicios/limpieza-de-vidrios-y-fachadas-en-altura/",
    type: "website",
    locale: "es_PE",
    siteName: "DINAMICA SERVICIO DE LIMPIEZA SAC",
    images: [
      { url: "https://dinamica.pe/sector-comercio.jpg", width: 1200, height: 800 },
    ],
  },
};

const DATA: SpecializedServiceData = {
  slug: "limpieza-de-vidrios-y-fachadas-en-altura",
  breadcrumbName: "Limpieza de Vidrios y Fachadas en Altura",
  badge: "Trabajo en Altura Certificado · PETAR · Arneses ANSI · SCTR",
  h1: "Limpieza de Vidrios y Fachadas en Altura en Lima",
  intro:
    "Mantenemos cristalinos los muros cortina, mamparas panorámicas y fachadas de edificios empresariales, centros comerciales y sedes institucionales en Lima. Operamos con técnicos certificados en trabajo en altura, equipos inspeccionados bajo norma ANSI, PETAR y pólizas SCTR y de Responsabilidad Civil.",
  image: "/sector-comercio.jpg",
  imageAlt: "Limpieza profesional de vidrios, ventanales y fachadas corporativas en altura en Lima",
  serviceType: "Limpieza de Vidrios y Fachadas en Altura",
  serviceDescription:
    "Limpieza especializada de cristales interiores, mamparas, muros cortina, paneles de aluminio compuesto (Alucobond) y fachadas en altura con estricta seguridad Ley N° 29783.",
  overviewTitle: "El clima de Lima exige mantenimiento técnico constante en vidrios y fachadas",
  overviewParagraphs: [
    "La alta humedad relativa de la costa limeña, combinada con la salinidad en distritos como Miraflores, Magdalena, San Miguel y Callao, además del material particulado del tráfico en San Isidro y Surco, forma rápidamente una película opaca de sarro, hollín y manchas minerales sobre los cristales exteriores y fachadas de aluminio compuesto.",
    "La limpieza de vidrios en altura es una actividad de alto riesgo regulada estrictamente por la Ley N° 29783 de Seguridad y Salud en el Trabajo. Contratar cuadrillas informales sin certificación, sin SCTR o con arneses sin inspección expone a la junta de propietarios o gerencia a responsabilidades civiles y penales graves ante cualquier accidente.",
    "En DINÁMICA combinamos seguridad documental absoluta con técnicas modernas: descenso con líneas certificadas, andamios normados, plataformas elevadoras tipo manlift y pértigas telescópicas con agua desionizada pura cuando la altura y arquitectura lo permiten, logrando acabados libres de vetas sin dañar sellos de silicona ni láminas solares.",
  ],
  scopesTitle: "Modalidades y superficies que atendemos",
  scopes: [
    {
      title: "Muros Cortina y Edificios Prime",
      description:
        "Limpieza exterior de torres de cristal y ventanales panorámicos mediante técnicas verticales certificadas, silletas/arneses con doble línea de vida o góndolas del edificio.",
    },
    {
      title: "Mamparas y Vidrios Interiores",
      description:
        "Mantenimiento frecuente o puntual de divisiones internas de vidrio templado, puertas ejecutivas, barandas y recepciones de doble altura sin dejar rastros ni pelusas.",
    },
    {
      title: "Fachadas en Alucobond, Piedra y Concreto",
      description:
        "Lavado controlado con hidrolavadoras y detergentes de pH neutro para paneles de aluminio compuesto, porcelanato exterior, granito y concreto caravista.",
    },
    {
      title: "Remoción de Sarro y Post-Obra",
      description:
        "Desincrustación técnica de manchas calcáreas por riego o lluvia ácida, restos de silicona, pintura y cemento en entregas de obra nueva o remodelaciones.",
    },
    {
      title: "Letreros Luminosos y Marquesinas",
      description:
        "Limpieza de techos translúcidos de policarbonato, toldos arquitectónicos y señalética corporativa en fachadas comerciales y agencias bancarias.",
    },
    {
      title: "Limpieza con Pértigas de Agua Pura",
      description:
        "Para fachadas de hasta 15–18 metros sin necesidad de andamios ni cortes prolongados, utilizamos agua desmineralizada que seca de forma 100% transparente.",
    },
  ],
  processTitle: "Gestión de seguridad antes, durante y después",
  processSteps: [
    {
      step: "1",
      title: "Visita técnica e inspección de anclajes",
      description:
        "Evaluamos altura, geometría, puntos de anclaje certificados, accesos a azotea y zonas peatonales que requieren señalización y cercado.",
    },
    {
      step: "2",
      title: "Dossier SST y aprobación de ingreso",
      description:
        "Presentamos IPERC específico, procedimiento escrito de trabajo seguro (PETS), certificados de trabajo en altura, EMO de altura (>1.80 m), SCTR y póliza RC.",
    },
    {
      step: "3",
      title: "Demarcación, PETAR y ejecución supervisada",
      description:
        "Un supervisor prevencionista verifica el estado de arneses, cabos de vida y líneas antes de cada turno, manteniendo el área inferior señalizada con conos y cinta.",
    },
    {
      step: "4",
      title: "Control de acabado y entrega conforme",
      description:
        "Verificamos brillo uniforme y ausencia de gotas o manchas en marcos y alféizares, cerrando con acta de conformidad y reporte fotográfico.",
    },
  ],
  complianceTitle: "Documentación obligatoria que siempre presentamos",
  complianceItems: [
    "Certificado vigente de Trabajo en Altura para cada operario asignado.",
    "Examen Médico Ocupacional (EMO) con aptitud expresa para trabajos en altura estructural.",
    "Pólizas SCTR Salud y Pensión, Seguro Vida Ley y Responsabilidad Civil frente a terceros.",
    "Matriz IPERC, ATS diario y Permiso Escrito de Trabajo de Alto Riesgo (PETAR).",
    "Inspección pre-uso documentada de arneses, conectores, mosquetones y líneas de vida ANSI Z359.",
    "Personal 100% en planilla formal de DINAMICA SERVICIO DE LIMPIEZA S.A.C.",
  ],
  sectorsTitle: "Edificios e industrias donde operamos",
  sectors: [
    {
      title: "Torres Corporativas y Juntas",
      description:
        "Planes trimestrales y semestrales para fachadas de cristal en San Isidro, Surco, Miraflores y Magdalena.",
    },
    {
      title: "Showrooms y Locales Retail",
      description:
        "Escaparates panorámicos impecables en concesionarios automotrices, tiendas bandera y centros comerciales.",
    },
    {
      title: "Colegios, Clínicas y Universidades",
      description:
        "Limpieza segura de pabellones, patios cubiertos y tragaluces programada fuera de horarios escolares o médicos.",
    },
    {
      title: "Plantas y Almacenes Logísticos",
      description:
        "Higienización de coberturas interiores, luminarias altas y vidrios de garitas o naves industriales en Ate y Callao.",
    },
  ],
  faqs: [
    {
      question: "¿Qué documentación SST entregan antes de iniciar la limpieza en altura?",
      answer:
        "Entregamos el dossier completo requerido por los administradores de edificios Clase A+: SCTR Salud y Pensión, Vida Ley, EMO con aptitud de altura, certificados de capacitación en altura, matriz IPERC, PETS, certificados de operatividad de EPP/equipos y póliza de Responsabilidad Civil.",
    },
    {
      question: "¿Es posible limpiar fachadas de vidrio sin necesidad de colgar personal?",
      answer:
        "Cuando la altura (hasta 15–18 metros) y la arquitectura lo permiten, utilizamos pértigas telescópicas de fibra de carbono con agua desionizada, logrando excelentes resultados con menor tiempo y riesgo operativo. Para torres mayores evaluamos manlift o descenso vertical certificado.",
    },
    {
      question: "¿Cada cuánto tiempo recomiendan limpiar la fachada de un edificio en Lima?",
      answer:
        "En distritos cercanos al mar o avenidas con alto tráfico (Miraflores, San Isidro, Magdalena, Callao), se recomienda una limpieza exterior cada 3 a 4 meses para evitar que la salinidad y el sarro dañen permanentemente el cristal o la perfilería de aluminio.",
    },
    {
      question: "¿Pueden quitar marcas de sarro o restos de obra en mamparas nuevas?",
      answer:
        "Sí. Contamos con técnicas seguras de pulido suave y químicos desincrustantes específicos que eliminan manchas calcáreas, cemento y adhesivos sin rayar el vidrio templado ni afectar láminas de seguridad.",
    },
  ],
  ctaTitle: "Solicita una inspección técnica segura para tus vidrios y fachadas",
  ctaDescription:
    "Evaluamos tu edificio en Lima sin costo y te enviamos propuesta técnica, cronograma y carpeta SST completa.",
  whatsappText:
    "Hola DINÁMICA, necesito cotizar el servicio de limpieza de vidrios y fachadas en altura en Lima.",
  relatedServices: [
    {
      title: "Limpieza Profesional para Oficinas",
      href: "/servicios/limpieza-para-empresas/",
      description:
        "Mantenimiento diario de mamparas interiores, recepciones y estaciones de trabajo.",
    },
    {
      title: "Mantenimiento Integral de Instalaciones",
      href: "/servicios/mantenimiento-integral/",
      description:
        "Pintura de fachadas, sellado de juntas, luminarias LED y reparaciones corporativas.",
    },
    {
      title: "Outsourcing de Personal de Limpieza",
      href: "/servicios/outsourcing-personal-de-limpieza-empresas/",
      description:
        "Personal fijo en planilla con SCTR y supervisión permanente para todo tu edificio.",
    },
  ],
};

export default function VidriosFachadasAlturaPage() {
  return <SpecializedServicePage data={DATA} />;
}
