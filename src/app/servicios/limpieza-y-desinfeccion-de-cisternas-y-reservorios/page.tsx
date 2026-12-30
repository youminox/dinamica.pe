import type { Metadata } from "next";
import SpecializedServicePage, {
  type SpecializedServiceData,
} from "@/components/SpecializedServicePage";

export const metadata: Metadata = {
  title: "Limpieza de Cisternas y Reservorios Lima | DIGESA | DINÁMICA",
  description:
    "Limpieza y desinfección de cisternas y tanques elevados en Lima cada 6 meses. Certificado D.S. N° 022-2001-SA, análisis bacteriológico opcional y SCTR.",
  alternates: {
    canonical:
      "https://dinamica.pe/servicios/limpieza-y-desinfeccion-de-cisternas-y-reservorios/",
  },
  openGraph: {
    title: "Limpieza de Cisternas y Reservorios Lima | DIGESA | DINÁMICA",
    description:
      "Higienización certificada de cisternas y tanques de agua para edificios corporativos, colegios, clínicas y plantas industriales en Lima.",
    url: "https://dinamica.pe/servicios/limpieza-y-desinfeccion-de-cisternas-y-reservorios/",
    type: "website",
    locale: "es_PE",
    siteName: "DINAMICA SERVICIO DE LIMPIEZA SAC",
    images: [
      { url: "https://dinamica.pe/proceso-ejecucion.jpg", width: 1200, height: 800 },
    ],
  },
};

const DATA: SpecializedServiceData = {
  slug: "limpieza-y-desinfeccion-de-cisternas-y-reservorios",
  breadcrumbName: "Limpieza de Cisternas y Reservorios",
  badge: "D.S. N° 022-2001-SA · Espacios Confinados · Certificado Semestral",
  h1: "Limpieza y Desinfección de Cisternas y Reservorios en Lima",
  intro:
    "Aseguramos la calidad del agua potable en edificios empresariales, colegios, clínicas, condominios corporativos y almacenes con limpieza y desinfección semestral de cisternas y tanques elevados conforme al Decreto Supremo N° 022-2001-SA y protocolos de seguridad para espacios confinados.",
  image: "/proceso-ejecucion.jpg",
  imageAlt: "Equipo técnico realizando limpieza y desinfección de cisternas y reservorios de agua en Lima",
  serviceType: "Limpieza y Desinfección de Cisternas y Reservorios de Agua",
  serviceDescription:
    "Servicio técnico certificado de vaciado, hidrolavado, eliminación de biofilm y desinfección con hipoclorito regulado en cisternas y tanques elevados en Lima y Callao.",
  overviewTitle: "Obligación sanitaria cada 6 meses para edificios y empresas en Perú",
  overviewParagraphs: [
    "De acuerdo con el Reglamento Sanitario de Piscinas y el D.S. N° 022-2001-SA (Reglamento Sanitario para las actividades de Saneamiento Ambiental en Viviendas y Establecimientos Comerciales, Industriales y de Servicios), las cisternas y reservorios elevados de agua potable deben limpiarse y desinfectarse como mínimo cada seis (6) meses.",
    "Con el paso del tiempo, el agua almacenada deposita sedimentos, óxido, algas y biofilm en paredes, pisos y uniones estructurales. Esto genera malos olores, turbidez, proliferación de bacterias coliformes y obstrucciones costosas en bombas hidroneumáticas, válvulas check y fluxómetros de oficinas.",
    "En DINÁMICA ejecutamos el servicio con cuadrillas entrenadas en rescate y trabajo en espacios confinados, utilizando bombas sumergibles de achique rápido, hidrolavadoras de alta presión, escaleras dieléctricas y medidores de gases y cloro residual. Planificamos el corte programado con la administración del edificio para minimizar la afectación a tus inquilinos o colaboradores.",
  ],
  scopesTitle: "Etapas técnicas incluidas en cada intervención",
  scopes: [
    {
      title: "Coordinación de Corte y Vaciado Controlado",
      description:
        "Programamos la interrupción del suministro en horario de bajo consumo (fines de semana o feriados) y realizamos el achique completo mediante bombas sumergibles industriales.",
    },
    {
      title: "Extracción de Lodos y Sedimentos",
      description:
        "Retiramos manualmente y por succión todos los sedimentos minerales, partículas de óxido y residuos acumulados en el fondo del reservorio y sumideros.",
    },
    {
      title: "Escobillado e Hidrolavado a Presión",
      description:
        "Lavado mecánico de paredes, techo interior, columnas, tuberías de rebose y tapas sanitarias para desprender el biofilm y las algas adheridas sin dañar la impermeabilización.",
    },
    {
      title: "Desinfección con Cloro Regulado",
      description:
        "Aplicación de solución de hipoclorito de sodio en la concentración exacta recomendada por DIGESA (50 ppm durante el tiempo de contacto), enjuague final y purga de redes.",
    },
    {
      title: "Inspección de Estructura y Hermeticidad",
      description:
        "Verificamos el estado de las tapas de registro, empaques, mallas mosquiteras en ventilación, boyas, válvulas de ingreso y presencia de fisuras o filtraciones.",
    },
    {
      title: "Certificado Sanitario e Informe Fotográfico",
      description:
        "Entregamos el certificado semestral válido ante municipalidades, DIGESA y Sunass, junto con evidencia fotográfica antes/después y medición de cloro residual libre.",
    },
  ],
  processTitle: "Procedimiento seguro en espacios confinados",
  processSteps: [
    {
      step: "1",
      title: "Evaluación de capacidad (m³) y accesos",
      description:
        "Verificamos el volumen de cisternas de agua de consumo y contra incendio, puntos de desagüe cercanos, ventilación y tipo de tapa sanitaria.",
    },
    {
      step: "2",
      title: "Permiso PETAR y monitoreo de atmósfera",
      description:
        "Validamos permisos de trabajo en espacios confinados, vigía exterior permanente, línea de vida y medición de oxígeno y gases antes del descenso.",
    },
    {
      step: "3",
      title: "Limpieza, desinfección y llenado",
      description:
        "Ejecutamos remoción de lodos, hidrolavado, desinfección química, enjuague y reconexión del sistema de bombeo con prueba de estanqueidad.",
    },
    {
      step: "4",
      title: "Certificación y dossier de auditoría",
      description:
        "Emitimos el certificado oficial de limpieza y desinfección de reservorios, reporte de observaciones estructurales y recomendación de próxima fecha.",
    },
  ],
  complianceTitle: "Estándares de seguridad SST y respaldo legal",
  complianceItems: [
    "Cumplimiento del D.S. N° 022-2001-SA y Ley N° 29783 (SST).",
    "Permiso Escrito de Trabajo de Alto Riesgo (PETAR) para espacios confinados.",
    "Personal en planilla con SCTR Salud y Pensión, Seguro Vida Ley y EMO vigente.",
    "Equipos eléctricos de iluminación estanca 12V/24V y tableros con diferencial.",
    "Insumos desinfectantes con registro sanitario autorizado por DIGESA.",
    "Opción de análisis microbiológico y fisicoquímico con laboratorio acreditado INACAL.",
  ],
  sectorsTitle: "Infraestructura que atendemos en Lima y Callao",
  sectors: [
    {
      title: "Torres y Edificios Corporativos",
      description:
        "Cisternas de agua doméstica, reservorios elevados y tanques ACI en complejos de San Isidro, Surco y Miraflores.",
    },
    {
      title: "Clínicas y Laboratorios",
      description:
        "Control riguroso de calidad de agua y programación de respaldo para garantizar continuidad de atención médica.",
    },
    {
      title: "Colegios y Universidades",
      description:
        "Higienización obligatoria antes del inicio de cada semestre académico y campañas de verano.",
    },
    {
      title: "Plantas, Almacenes y Malls",
      description:
        "Cisternas de gran volumen industrial (20 m³ a más de 500 m³) con equipos de bombeo de alto caudal.",
    },
  ],
  faqs: [
    {
      question: "¿Cada cuánto tiempo es obligatoria la limpieza de cisternas en edificios y empresas?",
      answer:
        "La normativa peruana (D.S. N° 022-2001-SA) establece una frecuencia mínima semestral (cada 6 meses) para cisternas y tanques elevados destinados a consumo humano en establecimientos comerciales, corporativos, educativos e industriales.",
    },
    {
      question: "¿Cuánto tiempo permanece cortado el agua durante el servicio?",
      answer:
        "Dependiendo del volumen en metros cúbicos y la facilidad de drenaje, el proceso suele tomar entre 4 y 8 horas incluyendo el tiempo de contacto del desinfectante y el inicio de llenado. Trabajamos en fines de semana para no afectar la operación.",
    },
    {
      question: "¿El certificado es aceptado por DIGESA, municipalidades y auditorías ISO?",
      answer:
        "Sí. Emitimos constancia y certificado técnico oficial detallando capacidad, método empleado, concentración de hipoclorito, fecha de ejecución, próxima fecha recomendada y registro fotográfico.",
    },
    {
      question: "¿También detectan fugas o fallas en bombas y válvulas durante la visita?",
      answer:
        "Sí. Nuestro equipo inspecciona el interior y reporta fisuras, fallas en empaques, boyas o corrosión en tapas metálicas, y nuestro equipo de mantenimiento integral puede repararlas si el cliente lo solicita.",
    },
  ],
  ctaTitle: "Programa la limpieza semestral de tus cisternas sin interrumpir tu edificio",
  ctaDescription:
    "Envíanos la capacidad aproximada (m³) y el distrito para recibir tu cotización formal con PETAR, SCTR y certificado incluido.",
  whatsappText:
    "Hola DINÁMICA, deseo cotizar el servicio de limpieza y desinfección de cisternas y reservorios en Lima.",
  relatedServices: [
    {
      title: "Saneamiento Ambiental Integral",
      href: "/servicios/saneamiento-ambiental/",
      description:
        "Plan completo de desinfección, desinsectación, desratización y reservorios DIGESA.",
    },
    {
      title: "Mantenimiento Integral de Instalaciones",
      href: "/servicios/mantenimiento-integral/",
      description:
        "Revisión de bombas, tableros, gasfitería corporativa, fluxómetros y pintura epóxica.",
    },
    {
      title: "Fumigación y Desinfección de Oficinas",
      href: "/servicios/fumigacion-y-desinfeccion-de-oficinas/",
      description:
        "Combina la limpieza de reservorios con fumigación certificada para auditoría municipal.",
    },
  ],
};

export default function CisternasReservoriosPage() {
  return <SpecializedServicePage data={DATA} />;
}
