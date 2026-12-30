import type { Metadata } from "next";
import SpecializedServicePage, {
  type SpecializedServiceData,
} from "@/components/SpecializedServicePage";

export const metadata: Metadata = {
  title: "Lavado de Alfombras y Sillas de Oficina en Lima | DINÁMICA",
  description:
    "Lavado profesional de alfombras modulares, sillas ergonómicas, sillones y rollers en oficinas de Lima. Inyección-extracción con secado rápido y turno noche.",
  alternates: {
    canonical:
      "https://dinamica.pe/servicios/lavado-de-alfombras-y-sillas-de-oficina/",
  },
  openGraph: {
    title: "Lavado de Alfombras y Sillas de Oficina en Lima | DINÁMICA",
    description:
      "Renueva alfombras de alto tránsito, sillas operativas, sofás de recepción y rollers sin detener tus operaciones. Turnos nocturnos y fines de semana.",
    url: "https://dinamica.pe/servicios/lavado-de-alfombras-y-sillas-de-oficina/",
    type: "website",
    locale: "es_PE",
    siteName: "DINAMICA SERVICIO DE LIMPIEZA SAC",
    images: [
      { url: "https://dinamica.pe/sector-oficinas.jpg", width: 1200, height: 800 },
    ],
  },
};

const DATA: SpecializedServiceData = {
  slug: "lavado-de-alfombras-y-sillas-de-oficina",
  breadcrumbName: "Lavado de Alfombras y Sillas de Oficina",
  badge: "Inyección-Extracción Profunda · Secado Rápido · Turno Noche",
  h1: "Lavado de Alfombras y Sillas de Oficina en Lima",
  intro:
    "Recuperamos la imagen ejecutiva y la higiene de tu oficina mediante lavado industrial por inyección-extracción de alfombras de alto tránsito, sillas ergonómicas, sillones de directorio, tabiquería textil y rollers, usando detergentes biodegradables de bajo residual y programación fuera del horario laboral.",
  image: "/sector-oficinas.jpg",
  imageAlt: "Oficina corporativa moderna con alfombras modulares y sillas ergonómicas limpias en Lima",
  serviceType: "Lavado de Alfombras, Sillas y Tapices Corporativos",
  serviceDescription:
    "Servicio B2B de lavado y desinfección de alfombras modulares, sillas operativas y tapicería empresarial mediante inyección-extracción y encapsulamiento en Lima Metropolitana.",
  overviewTitle: "Prolonga la vida útil de tus activos textiles y reduce alergias laborales",
  overviewParagraphs: [
    "Las alfombras modulares (palmetas), sillas de malla o tela y sofás de recepción en oficinas corporativas y call centers retienen ácaros, polvo urbano de Lima, manchas de café, grasa corporal y partículas alergénicas que una aspiradora doméstica no logra extraer.",
    "Postergar el lavado profundo no solo deteriora prematuramente la inversión en mobiliario y genera mal aspecto ante visitas ejecutivas, sino que también empeora la calidad del aire interior (IAQ) en espacios con aire acondicionado, incrementando molestias respiratorias y ausentismo laboral.",
    "En DINÁMICA combinamos máquinas de inyección-extracción de doble turbina, cepillado rotativo con shampoo encapsulante de pH neutro y turbinas de secado acelerado. Así logramos remover suciedad incrustada y desinfectar los tejidos dejando tus ambientes operativos en pocas horas, sin empapar el contrapiso ni deformar la fibra.",
  ],
  scopesTitle: "Superficies textiles corporativas que renovamos",
  scopes: [
    {
      title: "Alfombras Modulares y de Rollo",
      description:
        "Limpieza profunda por inyección-extracción y espuma seca controlada para pisos de alto tránsito en directorios, pasillos, auditorios y áreas operativas.",
    },
    {
      title: "Sillas Ergonómicas y Operativas",
      description:
        "Desmanchado, extracción de sudoración y desinfección de asientos de tela, espuma, respaldos de malla y apoyabrazos en flotas de 20 hasta más de 500 sillas.",
    },
    {
      title: "Sofás, Poltronas y Salas de Espera",
      description:
        "Tratamiento diferenciado según tipo de fibra (lino, microfibra, cuero sintético o natural) con acondicionadores protectores que evitan resequedad.",
    },
    {
      title: "Paneles Acústicos y Biombos",
      description:
        "Aspirado HEPA y lavado controlado de divisiones textiles y paneles absorbentes de sonido en estaciones de trabajo abiertas y salas de reuniones.",
    },
    {
      title: "Cortinas Rollers y Estores",
      description:
        "Limpieza técnica en el lugar (in situ) o desmontaje controlado para cortinas roller screen, blackout y estores de oficinas ejecutivas.",
    },
    {
      title: "Desinfección Antiácaros y Desodorización",
      description:
        "Neutralización real de olores de humedad, comida o tabaco mediante aditivos enzimáticos biodegradables y sanitizantes autorizados por DIGESA.",
    },
  ],
  processTitle: "Metodología de lavado con secado controlado",
  processSteps: [
    {
      step: "1",
      title: "Identificación de fibras y manchas críticas",
      description:
        "Evaluamos el material, el desgaste por rutas de tránsito y manchas específicas (tinta, café, grasa, óxido) para seleccionar el químico adecuado.",
    },
    {
      step: "2",
      title: "Aspirado industrial con filtro HEPA",
      description:
        "Removemos hasta el 80% de la suciedad seca sólida antes de aplicar humedad, evitando la formación de barro residual en la base de la fibra.",
    },
    {
      step: "3",
      title: "Pre-tratamiento e inyección-extracción",
      description:
        "Aplicamos detergente biodegradable de baja espuma, agitamos mecánicamente y extraemos simultáneamente la solución sucia con doble turbina de succión.",
    },
    {
      step: "4",
      title: "Secado acelerado y entrega de conformidad",
      description:
        "Instalamos sopladores axiales para acelerar el secado (2 a 6 horas según ventilación y humedad del distrito) y realizamos control de calidad punto por punto.",
    },
  ],
  complianceTitle: "Ventajas operativas para tu empresa",
  complianceItems: [
    "Productos biodegradables hipoalergénicos, pH neutro y sin olores tóxicos.",
    "Atención nocturna, sábados y domingos sin detener las labores de tu equipo.",
    "Tarifas corporativas por volumen (m² de alfombra o cantidad de sillas).",
    "Personal 100% en planilla, uniformado, con fotocheck y póliza SCTR vigente.",
    "Cumplimiento de normas de seguridad eléctrica en el uso de maquinaria industrial.",
    "Compatible con planes anuales de mantenimiento en edificios LEED y Clase A+.",
  ],
  sectorsTitle: "Clientes ideales para este servicio",
  sectors: [
    {
      title: "Call Centers y BPO",
      description:
        "Lavado periódico de cientos de sillas operativas con turnos escalonados para evitar bajas por alergias o manchas.",
    },
    {
      title: "Estudios Jurídicos y Consultoras",
      description:
        "Cuidado delicado de alfombras ejecutivas, directorios y salas de directorio en San Isidro y Miraflores.",
    },
    {
      title: "Embajadas y Organismos",
      description:
        "Intervención discreta con personal validado y equipamiento silencioso para salones protocolares y bibliotecas.",
    },
    {
      title: "Hoteles, Auditorios y Colegios",
      description:
        "Limpieza de butacas, corredores extensos y salas de conferencias en horarios de mínima ocupación.",
    },
  ],
  faqs: [
    {
      question: "¿Cuánto tiempo demoran en secar las alfombras y sillas de oficina?",
      answer:
        "Gracias a nuestras máquinas de doble turbina y sopladores industriales, las sillas y alfombras quedan húmedas al tacto leve y secan por completo en un promedio de 2 a 6 horas, por lo que al lavar sábado en la mañana o de noche, el lunes todo está listo para usarse.",
    },
    {
      question: "¿Cuál es el pedido mínimo o cómo cotizan el lavado de sillas y alfombras?",
      answer:
        "Cotizamos las alfombras por metro cuadrado (m²) y las sillas/butacas por unidad con descuentos progresivos según volumen (por ejemplo, más de 30, 100 o 300 unidades). Podemos hacer visita técnica o cotizar preliminarmente con fotos y cantidades.",
    },
    {
      question: "¿Los químicos dañan el pegamento de las alfombras modulares (palmetas)?",
      answer:
        "No. Regulamos la presión de inyección y extraemos de inmediato el agua para evitar sobre-humedecimiento en la base bituminosa o PVC de las palmetas, o utilizamos método de encapsulado en zonas ultrasensibles con piso técnico elevado.",
    },
    {
      question: "¿Qué frecuencia recomiendan para lavar alfombras y sillas corporativas?",
      answer:
        "En oficinas de tránsito medio recomendamos lavar alfombras cada 6 meses y sillas cada 6 a 12 meses. En call centers, salas de espera y accesos principales sugerimos ciclos trimestrales.",
    },
  ],
  ctaTitle: "Cotiza el lavado de alfombras y sillas de tu oficina en minutos",
  ctaDescription:
    "Indícanos los m² de alfombra o el número de sillas y tu distrito para enviarte una propuesta competitiva en menos de 24 horas.",
  whatsappText:
    "Hola DINÁMICA, quiero cotizar el lavado de alfombras y sillas de oficina para mi empresa en Lima.",
  relatedServices: [
    {
      title: "Limpieza Profesional para Oficinas",
      href: "/servicios/limpieza-para-empresas/",
      description:
        "Programa diario y mantenimiento continuo de oficinas corporativas y call centers.",
    },
    {
      title: "Limpieza de Vidrios y Fachadas en Altura",
      href: "/servicios/limpieza-de-vidrios-y-fachadas-en-altura/",
      description:
        "Completa la renovación visual de tu sede limpiando mamparas y ventanales exteriores.",
    },
    {
      title: "Fumigación y Desinfección de Oficinas",
      href: "/servicios/fumigacion-y-desinfeccion-de-oficinas/",
      description:
        "Desinfección ULV antiácaros y certificado DIGESA para acompañar el lavado profundo.",
    },
  ],
};

export default function LavadoAlfombrasSillasPage() {
  return <SpecializedServicePage data={DATA} />;
}
