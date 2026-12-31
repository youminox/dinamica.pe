import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { content } from "@/content/content";

export const metadata: Metadata = {
  title: "Nuestros Servicios de Limpieza para Oficinas y Empresas | DINÁMICA",
  description:
    "Servicios profesionales de limpieza para oficinas, call centers, saneamiento ambiental y mantenimiento integral en Lima y todo el Perú. Solicita tu cotización.",
  alternates: {
    canonical: "https://dinamica.pe/servicios/",
  },
};

export default function ServiciosPage() {
  const specializedServices = [
    {
      title: "Fumigación y Desinfección de Oficinas",
      href: "/servicios/fumigacion-y-desinfeccion-de-oficinas/",
      badge: "Certificado DIGESA / INDECI",
      desc: "Desinfección ULV con amonio cuaternario de 5ta generación, fumigación con gel sin olor y desratización corporativa para inspecciones municipales.",
    },
    {
      title: "Limpieza de Cisternas y Reservorios",
      href: "/servicios/limpieza-y-desinfeccion-de-cisternas-y-reservorios/",
      badge: "D.S. N° 022-2001-SA",
      desc: "Higienización obligatoria cada 6 meses de cisternas y tanques elevados en edificios empresariales, colegios, clínicas y plantas.",
    },
    {
      title: "Lavado de Alfombras y Sillas de Oficina",
      href: "/servicios/lavado-de-alfombras-y-sillas-de-oficina/",
      badge: "Inyección-Extracción",
      desc: "Lavado profundo de alfombras de alto tránsito, sillas ergonómicas, sillones de directorio y rollers en horario nocturno o fin de semana.",
    },
    {
      title: "Limpieza de Vidrios y Fachadas en Altura",
      href: "/servicios/limpieza-de-vidrios-y-fachadas-en-altura/",
      badge: "PETAR · SCTR · ANSI",
      desc: "Limpieza certificada de mamparas, muros cortina y fachadas corporativas con operarios especializados en trabajo en altura.",
    },
    {
      title: "Outsourcing de Personal de Limpieza",
      href: "/servicios/outsourcing-personal-de-limpieza-empresas/",
      badge: "MTPE / RENEEIL",
      desc: "Tercerización formal con personal 100% en planilla PLAME, SCTR, Vida Ley, pólizas RC/Deshonestidad y retén en menos de 2 horas.",
    },
    {
      title: "Mantenimiento de Locales y Retail",
      href: "/servicios/mantenimiento-de-locales-comerciales-y-retail/",
      badge: "Malls · Nocturno · ITSE",
      desc: "Mantenimiento preventivo y correctivo para tiendas retail, franquicias, agencias bancarias y módulos en centros comerciales.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: "https://dinamica.pe/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Servicios",
            item: "https://dinamica.pe/servicios/",
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Servicios de Limpieza, Saneamiento y Mantenimiento Corporativo",
        itemListElement: [
          ...content.services.map((s, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: s.title,
            url: `https://dinamica.pe/servicios/${s.slug}/`,
          })),
          ...specializedServices.map((s, idx) => ({
            "@type": "ListItem",
            position: content.services.length + idx + 1,
            name: s.title,
            url: `https://dinamica.pe${s.href}`,
          })),
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-28 pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-gray-500 flex items-center gap-2">
            <Link href="/" className="hover:text-primary transition">Inicio</Link>
            <span>/</span>
            <span className="font-semibold text-gray-800">Servicios</span>
          </nav>
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-4">
              Soluciones Corporativas B2B
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
              Servicios Profesionales de{" "}
              <span className="text-primary">Limpieza para Oficinas</span>
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              Brindamos soluciones integrales de limpieza corporativa, saneamiento
              ambiental y mantenimiento de instalaciones con personal 100% en
              planilla, SCTR y supervisión permanente.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {content.services.map((service, i) => (
              <Link
                key={i}
                href={`/servicios/${service.slug}/`}
                className="group block h-full"
              >
                <div className="h-full overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 flex flex-col">
                  <div className="relative h-64 w-full bg-gray-100 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-xs font-semibold text-primary mb-2">
                      {service.registrations}
                    </span>
                    <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed flex-1">
                      {service.description}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-primary font-bold text-sm">
                      Ver detalles del servicio
                      <span className="transition-transform group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Servicios Especializados de Alta Demanda Corporativa */}
          <section className="mt-20">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-3">
                Especialidades Técnicas
              </span>
              <h2 className="text-3xl font-extrabold text-gray-900">
                Servicios Especializados de Alta Demanda Corporativa
              </h2>
              <p className="mt-3 text-gray-600">
                Intervenciones puntuales o programadas con certificación sanitaria,
                equipos profesionales y cumplimiento normativo para auditorías en Lima y todo el Perú.
              </p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {specializedServices.map((srv) => (
                <Link
                  key={srv.href}
                  href={srv.href}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-primary/40 hover:shadow-lg flex flex-col"
                >
                  <span className="inline-block self-start rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary mb-3">
                    {srv.badge}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">
                    {srv.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                    Ver alcance y cotizar &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Contenido único: modalidades de contratación */}
          <section className="mt-20">
            <h2 className="text-3xl font-extrabold text-gray-900 text-center">
              Modalidades de Contratación del Servicio de Limpieza
            </h2>
            <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-center">
              Cada empresa tiene un volumen de tránsito, un horario y un tipo de
              infraestructura distinto. Por eso estructuramos el servicio en
              cuatro modalidades que pueden combinarse dentro de un mismo
              contrato corporativo.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  t: "Personal Fijo Mensual",
                  d: "Operarios destacados de forma permanente en tu sede, en turnos de mañana, tarde o noche, con reemplazo garantizado ante faltas o vacaciones.",
                },
                {
                  t: "Day Porter",
                  d: "Mantenimiento diurno discreto de recepciones, salas de reuniones y baños ejecutivos mientras tu equipo trabaja y recibe clientes.",
                },
                {
                  t: "Limpieza Profunda Programada",
                  d: "Intervenciones mensuales o trimestrales: lavado de alfombras y tapices, cristalería en altura, pulido y sellado de pisos.",
                },
                {
                  t: "Servicios Puntuales",
                  d: "Limpieza post-obra, mudanzas de oficina, preparación para auditorías, eventos corporativos y contingencias sanitarias.",
                },
              ].map((m) => (
                <div
                  key={m.t}
                  className="rounded-2xl border border-gray-200 bg-gray-50/60 p-6"
                >
                  <h3 className="text-lg font-bold text-primary-dark">{m.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {m.d}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Contenido único: qué incluye el contrato */}
          <section className="mt-20 grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">
                ¿Qué incluye un contrato corporativo con DINÁMICA?
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Todos nuestros servicios se entregan bajo un esquema formal que
                elimina cualquier contingencia laboral o tributaria para tu
                empresa. El precio mensual cotizado incluye:
              </p>
              <ul className="mt-6 space-y-3 text-gray-700">
                {[
                  "Personal 100% en planilla con CTS, gratificaciones, EsSalud y vacaciones.",
                  "Seguro Complementario de Trabajo de Riesgo (SCTR) Salud y Pensión vigente.",
                  "Uniformes corporativos, fotocheck y Equipos de Protección Personal (EPP).",
                  "Insumos con registro sanitario DIGESA y fichas técnicas MSDS.",
                  "Maquinaria: aspiradoras HEPA, lustradoras, fregadoras e hidrolavadoras.",
                  "Supervisor de zona con visitas periódicas y checklist digital.",
                  "Informe mensual de cumplimiento y documentación laboral para auditorías.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">
                Sectores que atendemos
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Adaptamos protocolos, frecuencias e insumos según la actividad
                de cada cliente:
              </p>
              <dl className="mt-6 space-y-4">
                {[
                  ["Oficinas corporativas y call centers", "Desinfección de estaciones de trabajo, equipos compartidos y áreas comunes de alta densidad."],
                  ["Clínicas y centros médicos", "Bioseguridad, zonificación por áreas críticas y manejo de residuos."],
                  ["Colegios, institutos y universidades", "Rotación en cambios de turno y limpieza de aulas, laboratorios y auditorios."],
                  ["Almacenes, plantas y centros logísticos", "Limpieza mecanizada, control de polvo industrial y cumplimiento SST."],
                  ["Embajadas, bancos y estudios jurídicos", "Personal con verificación de antecedentes y protocolos de confidencialidad."],
                ].map(([t, d]) => (
                  <div key={t} className="rounded-xl border border-gray-100 p-4">
                    <dt className="font-bold text-gray-900">{t}</dt>
                    <dd className="mt-1 text-sm text-gray-600">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* Contenido único: cobertura */}
          <section className="mt-20 rounded-3xl border border-gray-200 p-8 sm:p-10">
            <h2 className="text-2xl font-extrabold text-gray-900">
              Cobertura de nuestros servicios en Lima y regiones
            </h2>
            <p className="mt-3 text-gray-600">
              Operamos desde nuestra sede en Santiago de Surco y atendemos
              empresas en los principales distritos empresariales de Lima y en
              ciudades del interior del país:
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-sm">
              {[
                ["Santiago de Surco", "servicio-de-limpieza-de-oficinas-en-santiago-de-surco"],
                ["San Isidro", "limpieza-de-oficinas-corporativas-en-san-isidro"],
                ["Miraflores", "empresa-de-limpieza-para-oficinas-y-locales-en-miraflores"],
                ["San Borja", "limpieza-de-oficinas-y-centros-medicos-en-san-borja"],
                ["La Molina", "servicio-de-limpieza-para-empresas-y-colegios-en-la-molina"],
                ["Magdalena", "limpieza-de-edificios-corporativos-y-oficinas-en-magdalena"],
                ["Ate", "limpieza-industrial-y-de-oficinas-administrativas-en-ate"],
                ["Callao", "limpieza-de-oficinas-logisticas-y-almacenes-en-el-callao"],
                ["Arequipa", "servicio-de-limpieza-de-oficinas-y-empresas-en-arequipa"],
                ["Trujillo", "empresa-de-limpieza-para-oficinas-e-industrias-en-trujillo"],
                ["Piura", "limpieza-de-oficinas-y-empresas-en-piura-saneamiento-y-mantenimiento"],
              ].map(([n, s]) => (
                <Link
                  key={s}
                  href={`/blog/${s}/`}
                  className="rounded-full bg-primary/10 px-4 py-1.5 font-semibold text-primary hover:bg-primary hover:text-white transition"
                >
                  {n}
                </Link>
              ))}
            </div>
          </section>

          <div className="mt-20 text-center bg-gradient-to-br from-primary-dark to-primary rounded-3xl p-10 sm:p-14 text-white shadow-xl">
            <h2 className="text-3xl font-extrabold mb-4">
              ¿Listo para elevar el estándar de limpieza en tu oficina?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
              Contáctanos hoy mismo para agendar una visita técnica gratuita o
              recibir una propuesta económica a la medida de tu empresa.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/contacto/"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-4 text-base font-bold text-gray-900 transition-all hover:brightness-105 shadow-lg"
              >
                Solicitar Cotización
              </Link>
              <a
                href={`https://wa.me/${content.contact.whatsapp}?text=${encodeURIComponent(
                  content.contact.whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-[#25D366] px-8 py-4 text-base font-bold text-white transition-all hover:bg-[#1EBE5D] shadow-lg"
              >
                Cotizar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
