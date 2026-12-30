import type { Metadata } from "next";
import SpecializedServicePage, {
  type SpecializedServiceData,
} from "@/components/SpecializedServicePage";

export const metadata: Metadata = {
  title: "Outsourcing de Personal de Limpieza Lima | MTPE | DINÁMICA",
  description:
    "Tercerización y outsourcing de personal de limpieza en Lima. Intermediación laboral MTPE, planilla PLAME, SCTR, póliza RC y reemplazo en menos de 2 horas.",
  alternates: {
    canonical:
      "https://dinamica.pe/servicios/outsourcing-personal-de-limpieza-empresas/",
  },
  openGraph: {
    title: "Outsourcing de Personal de Limpieza Lima | MTPE | DINÁMICA",
    description:
      "Personal de limpieza 100% en planilla con beneficios de ley, SCTR, filtros de antecedentes y dossier mensual para auditorías laborales y SUNAT.",
    url: "https://dinamica.pe/servicios/outsourcing-personal-de-limpieza-empresas/",
    type: "website",
    locale: "es_PE",
    siteName: "DINAMICA SERVICIO DE LIMPIEZA SAC",
    images: [
      { url: "https://dinamica.pe/proceso-supervision.jpg", width: 1200, height: 800 },
    ],
  },
};

const DATA: SpecializedServiceData = {
  slug: "outsourcing-personal-de-limpieza-empresas",
  breadcrumbName: "Outsourcing de Personal de Limpieza",
  badge: "Intermediación Laboral MTPE (RENEEIL) · 100% Planilla PLAME",
  h1: "Outsourcing de Personal de Limpieza para Empresas en Lima",
  intro:
    "Delega la selección, planilla, supervisión y reemplazo de tus operarios de limpieza a una empresa 100% formal. En DINÁMICA (RUC 20612233161) destacamos personal verificado en planilla con SCTR, Vida Ley, póliza de Responsabilidad Civil y Deshonestidad, eliminando cualquier riesgo ante SUNAFIL o SUNAT.",
  image: "/proceso-supervision.jpg",
  imageAlt: "Supervisora verificando calidad y checklist digital con personal de limpieza corporativo en planilla",
  serviceType: "Outsourcing e Intermediación Laboral de Personal de Limpieza",
  serviceDescription:
    "Tercerización formal de personal fijo y day porter de limpieza bajo normativa de intermediación laboral MTPE (RENEEIL), con planilla PLAME, SCTR, pólizas y retén en menos de 2 horas.",
  overviewTitle: "Cero contingencias laborales, tributarias ni rotación desatendida",
  overviewParagraphs: [
    "Contratar operarios de limpieza mediante recibos por honorarios, proveedores informales o esquemas de planilla incompleta expone a tu empresa a responsabilidad solidaria frente a SUNAFIL, multas laborales cuantiosas y reparos del crédito fiscal IGV o del Impuesto a la Renta ante SUNAT.",
    "La tercerización formal con DINÁMICA SERVICIO DE LIMPIEZA S.A.C. resuelve íntegramente el ciclo de gestión humana: reclutamiento con filtro riguroso de antecedentes, contratación bajo el Régimen Laboral General, pago puntual de gratificaciones, CTS y vacaciones, dotación de uniformes y EPP, además de supervisión operativa presencial y digital por KPIs.",
    "Nuestras tarifas reflejan costos laborales reales y auditables, y entregamos mensualmente un dossier completo con PDT PLAME, constancias de abono bancario, pólizas SCTR vigentes y documentación lista para homologaciones de proveedores, comités SST y auditorías externas o embajadas.",
  ],
  scopesTitle: "Qué incluye nuestro modelo de outsourcing corporativo",
  scopes: [
    {
      title: "Personal 100% en Planilla General",
      description:
        "Operarios contratados formalmente con EsSalud, asignación familiar, gratificaciones, CTS, vacaciones y liquidación de beneficios sociales conforme a ley peruana.",
    },
    {
      title: "Reemplazo Garantizado en < 2 Horas",
      description:
        "Mantenemos un equipo de operarios volantes (retenes) homologados desde nuestra base en Surco para cubrir ausencias, permisos o descansos médicos el mismo día.",
    },
    {
      title: "Filtros de Antecedentes y Perfil Ejecutivo",
      description:
        "Validación de antecedentes policiales, penales y judiciales, verificación domiciliaria, entrevista psicológica y capacitación en trato discreto para entornos confidenciales.",
    },
    {
      title: "Pólizas de Seguridad y Respaldo",
      description:
        "Cobertura SCTR Salud y Pensión, Seguro Vida Ley desde el primer día y respaldo de póliza de Responsabilidad Civil y Deshonestidad para proteger tus activos.",
    },
    {
      title: "Supervisión Presencial y Checklists Digitales",
      description:
        "Supervisores zonales realizan rondas periódicas verificando asistencia, presentación, uso de EPP y cumplimiento de tareas con reportes fotográficos e indicadores KPI.",
    },
    {
      title: "Modalidad Flexible: Dotación o Todo Incluido",
      description:
        "Destacamos solo personal supervisado (si tu empresa aporta los insumos) o el paquete integral con químicos DIGESA, consumibles de baño y maquinaria silenciosa.",
    },
  ],
  processTitle: "Implementación ordenada en 4 pasos",
  processSteps: [
    {
      step: "1",
      title: "Dimensionamiento de turnos y carga operativa",
      description:
        "Analizamos tus metros cuadrados, número de colaboradores, tráfico, baños y horarios para definir la dotación exacta (4h, 6h, 8h o 12h; turno día o noche).",
    },
    {
      step: "2",
      title: "Propuesta transparente y homologación",
      description:
        "Presentamos estructura de costos desglosada, contrato formal y toda la documentación requerida para tu proceso de homologación de compras y legal.",
    },
    {
      step: "3",
      title: "Selección, carpeta de ingreso e inducción",
      description:
        "Remitimos los legajos de los operarios asignados (DNI, antecedentes, SCTR, EMO, constancia de inducción SST) antes de su primer día en tu sede.",
    },
    {
      step: "4",
      title: "Operación continua y dossier mensual",
      description:
        "Acompañamos la puesta en marcha con supervisión intensiva la primera semana y entregamos cada mes tu expediente laboral y factura con detracción SPOT.",
    },
  ],
  complianceTitle: "Dossier mensual para SUNAFIL, SUNAT y Auditoría",
  complianceItems: [
    "Cumplimiento estricto de la Ley de Intermediación Laboral (MTPE) y Ley N° 29783 (SST).",
    "Constancia de pago de planilla PDT PLAME y aportes EsSalud / ONP / AFP.",
    "Boletas de pago firmadas o abonos bancarios de haberes, gratificaciones y CTS.",
    "Pólizas vigentes SCTR Salud/Pensión y Seguro Vida Ley de todo el equipo destacado.",
    "Sustento completo de fehaciencia y detracción SPOT (12%) para deducibilidad SUNAT.",
    "Acta de conformidad mensual e informe de indicadores de supervisión y asistencia.",
  ],
  sectorsTitle: "Empresas que confían su operación a DINÁMICA",
  sectors: [
    {
      title: "Sedes Corporativas y Directorios",
      description:
        "Personal Day Porter con uniforme ejecutivo impecable, discreción total y atención a salas de directorio.",
    },
    {
      title: "Embajadas y Organismos",
      description:
        "Cumplimiento documental estricto, confidencialidad y verificación rigurosa de antecedentes personales.",
    },
    {
      title: "Call Centers y Edificios Clase A+",
      description:
        "Turnos rotativos 24/7 y relevos continuos para operaciones con cientos de colaboradores por piso.",
    },
    {
      title: "Colegios, Clínicas y Almacenes",
      description:
        "Operarios entrenados en bioseguridad, SST y limpieza mecanizada para turnos de alta exigencia.",
    },
  ],
  faqs: [
    {
      question: "¿Cuál es la diferencia entre intermediación laboral y tercerización simple de limpieza?",
      answer:
        "En Perú, el servicio de limpieza es una actividad complementaria que debe prestarse bajo formalidad de Intermediación Laboral con registro ante el MTPE, contrato escrito de fecha cierta, carta de beneficios y pólizas vigentes para proteger al cliente ante inspecciones de SUNAFIL.",
    },
    {
      question: "¿Qué sucede si un operario destacado falta o pide descanso médico?",
      answer:
        "DINÁMICA gestiona una bolsa de operarios volantes (retenes) previamente filtrados y capacitados. Ante cualquier contingencia reportada, enviamos un reemplazo en menos de 2 horas para que tu sede no quede desatendida.",
    },
    {
      question: "¿Las facturas están sujetas al sistema de detracciones SPOT de SUNAT?",
      answer:
        "Sí. Como servicio formal de intermediación laboral / limpieza en el Perú, emitimos factura electrónica sujeta al porcentaje vigente de detracción (12% para intermediación laboral / tercerización de servicios aplicable), garantizando el 100% de tu crédito fiscal y gasto deducible.",
    },
    {
      question: "¿Puedo contratar solo un operario part-time (4 horas) o necesito un equipo grande?",
      answer:
        "Atendemos desde oficinas medianas que requieren 1 operario part-time (4 horas diarias) o interdiario, hasta edificios corporativos y complejos con cuadrillas completas de 10, 20 o más personas en múltiples turnos.",
    },
  ],
  ctaTitle: "Profesionaliza y blinda legalmente la limpieza de tu empresa",
  ctaDescription:
    "Solicita una cotización con estructura de costos transparente para dotación fija, day porter o servicio todo incluido en Lima y provincias.",
  whatsappText:
    "Hola DINÁMICA, deseo cotizar el servicio de outsourcing de personal de limpieza en planilla para mi empresa.",
  relatedServices: [
    {
      title: "Limpieza Profesional para Oficinas",
      href: "/servicios/limpieza-para-empresas/",
      description:
        "Servicio integral todo incluido con insumos DIGESA, consumibles y maquinaria.",
    },
    {
      title: "Saneamiento Ambiental Integral",
      href: "/servicios/saneamiento-ambiental/",
      description:
        "Suma desinfección, fumigación y cisternas dentro de un solo contrato corporativo.",
    },
    {
      title: "Mantenimiento Integral de Instalaciones",
      href: "/servicios/mantenimiento-integral/",
      description:
        "Técnicos residentes o por demanda para electricidad, gasfitería, pintura y drywall.",
    },
  ],
};

export default function OutsourcingPersonalLimpiezaPage() {
  return <SpecializedServicePage data={DATA} />;
}
