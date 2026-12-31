import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { content } from "@/content/content";

export interface SpecializedServiceData {
  slug: string;
  breadcrumbName: string;
  badge: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  serviceType: string;
  serviceDescription: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  scopesTitle: string;
  scopes: { title: string; description: string }[];
  processTitle: string;
  processSteps: { step: string; title: string; description: string }[];
  complianceTitle: string;
  complianceItems: string[];
  sectorsTitle: string;
  sectors: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaDescription: string;
  whatsappText: string;
  relatedServices: { title: string; href: string; description: string }[];
}

const DISTRICT_LINKS = [
  { name: "San Isidro", href: "/blog/limpieza-de-oficinas-corporativas-en-san-isidro/" },
  { name: "Santiago de Surco", href: "/blog/servicio-de-limpieza-de-oficinas-en-santiago-de-surco/" },
  { name: "Miraflores", href: "/blog/empresa-de-limpieza-para-oficinas-y-locales-en-miraflores/" },
  { name: "San Borja", href: "/blog/limpieza-de-oficinas-y-centros-medicos-en-san-borja/" },
  { name: "La Molina", href: "/blog/servicio-de-limpieza-para-empresas-y-colegios-en-la-molina/" },
  { name: "Magdalena", href: "/blog/limpieza-de-edificios-corporativos-y-oficinas-en-magdalena/" },
  { name: "Ate", href: "/blog/limpieza-industrial-y-de-oficinas-administrativas-en-ate/" },
  { name: "Callao", href: "/blog/limpieza-de-oficinas-logisticas-y-almacenes-en-el-callao/" },
  { name: "Lurín y Chorrillos", href: "/blog/limpieza-industrial-y-de-oficinas-en-chorrillos-y-lurin/" },
];

export default function SpecializedServicePage({
  data,
}: {
  data: SpecializedServiceData;
}) {
  const canonicalUrl = `https://dinamica.pe/servicios/${data.slug}/`;
  const imageUrl = `https://dinamica.pe${data.image}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ImageObject",
        "@id": `${canonicalUrl}#primaryimage`,
        url: imageUrl,
        contentUrl: imageUrl,
        name: data.h1,
        caption: data.imageAlt,
        contentLocation: {
          "@type": "Place",
          name: "Lima, Perú",
        },
        creator: { "@id": "https://dinamica.pe/#organization" },
        creditText: "DINÁMICA Servicio de Limpieza SAC",
        copyrightNotice: "© DINAMICA SERVICIO DE LIMPIEZA SAC",
        acquireLicensePage: "https://dinamica.pe/contacto/",
      },
      {
        "@type": "Service",
        name: data.h1,
        serviceType: data.serviceType,
        url: canonicalUrl,
        description: data.serviceDescription,
        image: { "@id": `${canonicalUrl}#primaryimage` },
        provider: {
          "@type": "LocalBusiness",
          "@id": "https://dinamica.pe/#organization",
          name: content.company.legalName,
          url: "https://dinamica.pe/",
        },
        areaServed: [
          { "@type": "City", name: "Lima" },
          { "@type": "AdministrativeArea", name: "Callao" },
          { "@type": "Country", name: "Perú" },
        ],
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          url: "https://dinamica.pe/contacto/",
          areaServed: "PE",
        },
      },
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
          {
            "@type": "ListItem",
            position: 3,
            name: data.breadcrumbName,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: data.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-24 pb-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Breadcrumb + Hero */}
        <section className="bg-white py-12 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-8 text-xs text-gray-500 flex flex-wrap items-center gap-2"
            >
              <Link href="/" className="hover:text-primary transition">
                Inicio
              </Link>
              <span>/</span>
              <Link href="/servicios/" className="hover:text-primary transition">
                Servicios
              </Link>
              <span>/</span>
              <span className="font-semibold text-gray-800">
                {data.breadcrumbName}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider mb-5 border border-primary/20">
                  {data.badge}
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl mb-6 leading-tight">
                  {data.h1}
                </h1>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {data.intro}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/contacto/"
                    className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-dark shadow-md"
                  >
                    Solicitar Cotización Formal
                  </Link>
                  <a
                    href={`https://wa.me/${content.contact.whatsapp}?text=${encodeURIComponent(
                      data.whatsappText
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1EBE5D] shadow-md"
                  >
                    Cotizar por WhatsApp
                  </a>
                </div>
              </div>
              <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="bg-gray-50 py-14 lg:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6">
              {data.overviewTitle}
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
              {data.overviewParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Scopes */}
        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-10 text-center">
              {data.scopesTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.scopes.map((scope, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:border-primary/40 transition-all"
                >
                  <div className="h-1.5 w-10 rounded-full bg-primary mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {scope.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {scope.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process + Compliance */}
        <section className="bg-gray-50 py-14 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6">
                  {data.processTitle}
                </h2>
                <ol className="space-y-4">
                  {data.processSteps.map((s) => (
                    <li
                      key={s.step}
                      className="flex gap-4 rounded-2xl bg-white border border-gray-200 p-5"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-white text-sm font-extrabold">
                        {s.step}
                      </span>
                      <div>
                        <h3 className="font-bold text-gray-900">{s.title}</h3>
                        <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                          {s.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6">
                  {data.complianceTitle}
                </h2>
                <div className="rounded-2xl bg-white border border-gray-200 p-6 sm:p-8 shadow-sm">
                  <ul className="space-y-3.5 text-gray-700 text-sm sm:text-base">
                    {data.complianceItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-0.5 text-primary font-extrabold">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-5 border-t border-gray-100 text-xs text-gray-500">
                    DINAMICA SERVICIO DE LIMPIEZA S.A.C. · RUC 20612233161 ·
                    Sede Central: Santiago de Surco, Lima.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sectors */}
        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-8 text-center">
              {data.sectorsTitle}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {data.sectors.map((sec, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-gray-200 p-5 bg-gray-50/50"
                >
                  <h3 className="font-bold text-primary-dark mb-2">
                    {sec.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {sec.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-gray-50 py-14 lg:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-8 text-center">
              Preguntas Frecuentes
            </h2>
            <div className="space-y-4">
              {data.faqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-gray-200 bg-white p-6"
                >
                  <h3 className="font-bold text-gray-900 text-base sm:text-lg">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Districts + Related Services */}
        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 rounded-2xl border border-gray-200 p-6 sm:p-8 text-center">
              <h2 className="text-xl font-extrabold text-gray-900 mb-3">
                Atención inmediata en los principales distritos empresariales de Lima
              </h2>
              <p className="text-sm text-gray-600 mb-5">
                Desplegamos cuadrillas y retenes desde nuestra base operativa en Surco hacia toda Lima Metropolitana, Callao y provincias.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {DISTRICT_LINKS.map((d) => (
                  <Link
                    key={d.href}
                    href={d.href}
                    className="rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition"
                  >
                    {d.name}
                  </Link>
                ))}
              </div>
            </div>

            <h2 className="text-2xl font-extrabold text-gray-900 mb-6 text-center">
              Servicios Corporativos Relacionados
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {data.relatedServices.map((rel) => (
                <Link
                  key={rel.href}
                  href={rel.href}
                  className="block rounded-xl border border-gray-200 p-6 bg-white transition hover:shadow-lg hover:border-primary/40 hover:-translate-y-0.5"
                >
                  <h3 className="font-bold text-gray-900 mb-2">{rel.title}</h3>
                  <p className="text-sm text-gray-600">{rel.description}</p>
                  <span className="mt-3 inline-block text-xs font-bold text-primary">
                    Ver servicio →
                  </span>
                </Link>
              ))}
            </div>

            {/* Final CTA */}
            <div className="mt-14 rounded-3xl bg-gradient-to-br from-primary-dark to-primary p-8 sm:p-12 text-center text-white shadow-xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
                {data.ctaTitle}
              </h2>
              <p className="text-blue-100 max-w-2xl mx-auto mb-7">
                {data.ctaDescription}
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  href="/contacto/"
                  className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-4 text-sm font-bold text-gray-900 transition hover:brightness-105 shadow-lg"
                >
                  Agendar Visita Técnica Gratuita
                </Link>
                <a
                  href={`https://wa.me/${content.contact.whatsapp}?text=${encodeURIComponent(
                    data.whatsappText
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-[#25D366] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#1EBE5D] shadow-lg"
                >
                  Hablar con un Asesor B2B
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
