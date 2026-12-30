import type { Metadata } from "next";
import SpecializedServicePage, {
  type SpecializedServiceData,
} from "@/components/SpecializedServicePage";

export const metadata: Metadata = {
  title: "Fumigación de Oficinas en Lima | Certificado DIGESA | DINÁMICA",
  description:
    "Fumigación y desinfección de oficinas en Lima con certificado válido para municipalidades e INDECI. Amonio cuaternario ULV, gel sin olor y desratización.",
  alternates: {
    canonical: "https://dinamica.pe/servicios/fumigacion-y-desinfeccion-de-oficinas/",
  },
  openGraph: {
    title: "Fumigación de Oficinas en Lima | Certificado DIGESA | DINÁMICA",
    description:
      "Desinfección ULV, desinsectación con gel sin olor y desratización corporativa con certificado oficial DIGESA para inspecciones en Lima.",
    url: "https://dinamica.pe/servicios/fumigacion-y-desinfeccion-de-oficinas/",
    type: "website",
    locale: "es_PE",
    siteName: "DINAMICA SERVICIO DE LIMPIEZA SAC",
    images: [
      { url: "https://dinamica.pe/servicio-saneamiento.jpg", width: 1024, height: 1024 },
    ],
  },
};

const DATA: SpecializedServiceData = {
  slug: "fumigacion-y-desinfeccion-de-oficinas",
  breadcrumbName: "Fumigación y Desinfección de Oficinas",
  badge: "Certificado Oficial DIGESA · Municipalidades e INDECI",
  h1: "Fumigación y Desinfección de Oficinas en Lima",
  intro:
    "Ejecutamos programas de fumigación, desinfección ULV y control integrado de plagas para oficinas corporativas, embajadas, clínicas, colegios y locales comerciales en Lima y Callao, con insumos autorizados por DIGESA y entrega inmediata de certificados válidos ante municipalidades e INDECI.",
  image: "/servicio-saneamiento.jpg",
  imageAlt: "Técnico realizando fumigación y desinfección de oficinas en Lima con equipo ULV",
  serviceType: "Fumigación y Desinfección de Oficinas con Certificado DIGESA",
  serviceDescription:
    "Servicio corporativo de desinsectación con gel sin olor, nebulización ULV con amonio cuaternario de quinta generación y desratización con mapas de estaciones cebaderas en Lima.",
  overviewTitle: "¿Por qué tu oficina requiere fumigación certificada por saneamiento ambiental?",
  overviewParagraphs: [
    "En Lima Metropolitana y Callao, las municipalidades distritales y las inspecciones de Defensa Civil (ITSE / INDECI) exigen que toda sede administrativa, clínica, institución educativa o establecimiento comercial cuente con certificados vigentes de desinfección, desinsectación y desratización emitidos por una empresa autorizada de saneamiento ambiental.",
    "Más allá del cumplimiento legal, los espacios corporativos cerrados con aire acondicionado recirculado, cafeterías compartidas, archivos documentarios y ductos de cableado estructurado son vulnerables a la proliferación de bacterias, hongos, cucarachas alemanas y roedores. Un brote sanitario no solo detiene operaciones y afecta la salud de los colaboradores: también daña la reputación frente a clientes y directorios.",
    "En DINÁMICA SERVICIO DE LIMPIEZA S.A.C. (RUC 20612233161) diseñamos intervenciones sin olores molestos ni residuos tóxicos, programadas en horario nocturno o fines de semana para que tu equipo retome sus labores con total seguridad a primera hora del día siguiente. Cada servicio incluye dossier técnico con fichas MSDS, resoluciones sanitarias de los insumos utilizados y plano de estaciones de monitoreo.",
  ],
  scopesTitle: "Alcance técnico de nuestro servicio de fumigación corporativa",
  scopes: [
    {
      title: "Desinfección ULV de Ambientes",
      description:
        "Nebulización en frío con amonio cuaternario de quinta generación autorizado por DIGESA. Elimina el 99.9% de virus, bacterias y hongos en escritorios, salas de directorio, teclados y ascensores sin humedecer equipos electrónicos.",
    },
    {
      title: "Desinsectación con Gel sin Olor",
      description:
        "Aplicación focalizada de cebos en gel ecológico de efecto dominó en kitchenettes, cafeterías, lavatorios, archivos y tableros eléctricos. No requiere desalojar mobiliario ni interrumpir jornadas extensas.",
    },
    {
      title: "Termonebulización y Pulverización Residual",
      description:
        "Tratamiento perimetral y en sótanos, estacionamientos, ductos de basura, patios técnicos y almacenes para erradicar cucarachas, hormigas, arañas, pulgas y zancudos con barrera residual controlada.",
    },
    {
      title: "Desratización y Control de Roedores",
      description:
        "Instalación de estaciones cebaderas inviolables con llave de seguridad, placas adhesivas y monitoreo mensual. Entregamos mapa de ubicación y reporte de consumo para auditorías HACCP o ISO.",
    },
    {
      title: "Certificación Oficial para Inspecciones",
      description:
        "Emitimos certificado individualizado por actividad (desinfección, desinsectación y desratización) con vigencia de 6 meses o según ordenanza municipal, respaldado por ingeniero sanitario o responsable técnico.",
    },
    {
      title: "Programas Preventivos Anuales",
      description:
        "Cronogramas trimestrales o semestrales para sedes corporativas multi-piso y edificios empresariales, con alertas automáticas antes del vencimiento de cada certificado para evitar multas.",
    },
  ],
  processTitle: "Protocolo de ejecución paso a paso",
  processSteps: [
    {
      step: "1",
      title: "Inspección y diagnóstico de puntos críticos",
      description:
        "Identificamos refugios de plagas, focos de humedad, ingresos perimetrales en falsos techos o ductos y el nivel de sensibilidad de equipos TI.",
    },
    {
      step: "2",
      title: "Plan de trabajo y envío de hojas MSDS",
      description:
        "Antes de ingresar, remitimos fichas técnicas, autorizaciones DIGESA de los productos, póliza SCTR del personal y lista de recomendaciones previas.",
    },
    {
      step: "3",
      title: "Aplicación nocturna o fin de semana",
      description:
        "Ejecutamos la nebulización ULV, pulverización y aplicación de gel con EPP completo, respetando estrictamente los tiempos de ventilación y reingreso.",
    },
    {
      step: "4",
      title: "Entrega de certificado e informe técnico",
      description:
        "Entregamos el certificado de saneamiento ambiental, acta de conformidad, registro fotográfico y recomendaciones de hermeticidad para prevenir reinfestaciones.",
    },
  ],
  complianceTitle: "Documentación y respaldo que entregamos",
  complianceItems: [
    "Certificado oficial de Desinfección, Desinsectación y Desratización válido para fiscalización municipal e INDECI.",
    "Insumos biodegradables con Registro Sanitario vigente ante DIGESA.",
    "Hojas de Seguridad (MSDS) y fichas técnicas en español para tu comité SST (Ley N° 29783).",
    "Personal técnico 100% en planilla con SCTR Salud/Pensión y Seguro Vida Ley.",
    "Mapa de estaciones cebaderas y reporte de hallazgos en cada visita de monitoreo.",
    "Facturación electrónica corporativa (RUC 20612233161) y soporte 24/7 ante contingencias.",
  ],
  sectorsTitle: "Empresas e instituciones que protegemos",
  sectors: [
    {
      title: "Oficinas y Call Centers",
      description:
        "Tratamientos sin olor ni residuos para estaciones compartidas, cableado bajo piso técnico y salas de descanso.",
    },
    {
      title: "Clínicas y Centros Médicos",
      description:
        "Desinfección terminal de alto espectro en consultorios, recepciones y tópicos conforme a estándares de bioseguridad.",
    },
    {
      title: "Colegios y Universidades",
      description:
        "Intervenciones programadas durante fines de semana o vacaciones escolares en aulas, comedores y bibliotecas.",
    },
    {
      title: "Bancos, Embajadas y Retail",
      description:
        "Técnicos con verificación de antecedentes policiales, penales y judiciales para operar en zonas de acceso restringido.",
    },
  ],
  faqs: [
    {
      question: "¿El certificado de fumigación sirve para inspecciones municipales e INDECI?",
      answer:
        "Sí. Emitimos certificados técnicos de saneamiento ambiental (desinfección, desinsectación y desratización) con datos completos de los insumos autorizados por DIGESA, dosis aplicadas, área tratada y vigencia, válidos para licencias de funcionamiento, ITSE y fiscalizaciones municipales en toda Lima y Callao.",
    },
    {
      question: "¿La fumigación deja mal olor o mancha los muebles de oficina?",
      answer:
        "No. Para oficinas corporativas empleamos geles insecticidas inodoros y desinfectantes de amonio cuaternario de quinta generación que no manchan alfombras, madera, vidrio ni pantallas. Tras el periodo de ventilación (2 a 4 horas), la oficina queda lista para operar.",
    },
    {
      question: "¿Cada cuánto tiempo se debe fumigar y desinfectar una oficina en Lima?",
      answer:
        "Para oficinas administrativas estándar se recomienda desinfección y desinsectación preventiva cada 6 meses. Si el local cuenta con comedor corporativo, cafetería o alto flujo de público (bancos, clínicas, call centers), la frecuencia ideal es trimestral.",
    },
    {
      question: "¿Pueden realizar el servicio en la noche o sábado por la tarde?",
      answer:
        "Sí. El 90% de nuestras fumigaciones corporativas se ejecutan entre las 7:00 p.m. y la madrugada, o los fines de semana, para evitar cualquier interrupción operativa.",
    },
  ],
  ctaTitle: "¿Necesitas certificado de fumigación DIGESA para tu oficina?",
  ctaDescription:
    "Programa tu intervención en menos de 24 horas en San Isidro, Surco, Miraflores, San Borja, Ate, Callao o cualquier distrito de Lima.",
  whatsappText:
    "Hola DINÁMICA, necesito cotizar el servicio de fumigación y desinfección de oficinas con certificado DIGESA.",
  relatedServices: [
    {
      title: "Saneamiento Ambiental Integral",
      href: "/servicios/saneamiento-ambiental/",
      description:
        "Cobertura completa de desinfección, plagas y reservorios para empresas e instituciones.",
    },
    {
      title: "Limpieza de Cisternas y Reservorios",
      href: "/servicios/limpieza-y-desinfeccion-de-cisternas-y-reservorios/",
      description:
        "Higienización semestral obligatoria de agua potable bajo el D.S. N° 022-2001-SA.",
    },
    {
      title: "Limpieza para Oficinas y Empresas",
      href: "/servicios/limpieza-para-empresas/",
      description:
        "Servicio diario permanente con operarios en planilla, supervisión digital e insumos.",
    },
  ],
};

export default function FumigacionOficinasPage() {
  return <SpecializedServicePage data={DATA} />;
}
