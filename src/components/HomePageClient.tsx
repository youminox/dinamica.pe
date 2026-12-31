"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Differentials from "@/components/Differentials";
import Clients from "@/components/Clients";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import Careers from "@/components/Careers";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";

const SPECIALIZED_SERVICES = [
  {
    title: "Fumigación y Desinfección de Oficinas",
    href: "/servicios/fumigacion-y-desinfeccion-de-oficinas/",
    desc: "Certificado DIGESA válido para municipalidades e INDECI. Desinfección ULV y control de plagas sin olor.",
  },
  {
    title: "Limpieza de Cisternas y Reservorios",
    href: "/servicios/limpieza-y-desinfeccion-de-cisternas-y-reservorios/",
    desc: "Higienización obligatoria cada 6 meses conforme al D.S. N° 022-2001-SA para edificios y plantas.",
  },
  {
    title: "Lavado de Alfombras y Sillas de Oficina",
    href: "/servicios/lavado-de-alfombras-y-sillas-de-oficina/",
    desc: "Inyección-extracción profunda en horarios nocturnos o fines de semana con secado rápido.",
  },
  {
    title: "Limpieza de Vidrios y Fachadas en Altura",
    href: "/servicios/limpieza-de-vidrios-y-fachadas-en-altura/",
    desc: "Técnicos certificados con PETAR, SCTR y arneses ANSI para mamparas, muros cortina y fachadas.",
  },
  {
    title: "Outsourcing de Personal de Limpieza",
    href: "/servicios/outsourcing-personal-de-limpieza-empresas/",
    desc: "Intermediación laboral MTPE (RENEEIL), planilla 100% PLAME y reemplazo garantizado en < 2h.",
  },
  {
    title: "Mantenimiento de Locales y Retail",
    href: "/servicios/mantenimiento-de-locales-comerciales-y-retail/",
    desc: "Atención nocturna en malls, tiendas, agencias y showrooms con SCTR e inspección ITSE/INDECI.",
  },
];

const FEATURED_DISTRICTS = [
  {
    name: "San Isidro",
    href: "/blog/limpieza-de-oficinas-corporativas-en-san-isidro/",
  },
  {
    name: "Santiago de Surco",
    href: "/blog/servicio-de-limpieza-de-oficinas-en-santiago-de-surco/",
  },
  {
    name: "Miraflores",
    href: "/blog/empresa-de-limpieza-para-oficinas-y-locales-en-miraflores/",
  },
  {
    name: "San Borja",
    href: "/blog/limpieza-de-oficinas-y-centros-medicos-en-san-borja/",
  },
  {
    name: "La Molina",
    href: "/blog/servicio-de-limpieza-para-empresas-y-colegios-en-la-molina/",
  },
  {
    name: "Magdalena del Mar",
    href: "/blog/limpieza-de-edificios-corporativos-y-oficinas-en-magdalena/",
  },
  {
    name: "Ate",
    href: "/blog/limpieza-industrial-y-de-oficinas-administrativas-en-ate/",
  },
  {
    name: "Callao",
    href: "/blog/limpieza-de-oficinas-logisticas-y-almacenes-en-el-callao/",
  },
];

export default function HomePageClient() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <Header onOpenQuote={() => setQuoteOpen(true)} />
      <main>
        <Hero onOpenQuote={() => setQuoteOpen(true)} />
        <Stats />
        <Experience />
        <Services />

        {/* Servicios Especializados y Cobertura Empresarial (depth-1 internal linking) */}
        <section className="bg-gray-50 py-16 lg:py-20 border-y border-gray-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                Líneas Especializadas y Cobertura
              </span>
              <h2 className="text-3xl font-extrabold text-brand-black sm:text-4xl">
                Servicios Especializados para Empresas en Lima y Perú
              </h2>
              <p className="mt-3 text-base text-brand-gray">
                Complementa tu plan mensual con intervenciones certificadas y atención directa en los principales polos corporativos.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SPECIALIZED_SERVICES.map((srv) => (
                <Link
                  key={srv.href}
                  href={srv.href}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-primary/40 hover:shadow-lg"
                >
                  <h3 className="text-base font-bold text-brand-black group-hover:text-primary transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-gray leading-relaxed">
                    {srv.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary">
                    Ver detalles →
                  </span>
                </Link>
              ))}
              <Link
                href="/servicios/"
                className="group sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-gradient-to-br from-primary-dark to-primary p-6 text-white transition hover:shadow-xl"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">
                    Catálogo completo
                  </span>
                  <h3 className="mt-1 text-lg font-extrabold">
                    Explora todos nuestros servicios corporativos
                  </h3>
                  <p className="mt-1 text-sm text-blue-100 leading-relaxed">
                    Conoce nuestras modalidades de contratación, requisitos legales y nuestra trayectoria en{" "}
                    <span className="underline">Nosotros</span> y{" "}
                    <span className="underline">Contacto</span>.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-brand-black">
                  Ir a Servicios →
                </span>
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-black mr-1">
                Cobertura destacada:
              </span>
              {FEATURED_DISTRICTS.map((d) => (
                <Link
                  key={d.href}
                  href={d.href}
                  className="rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-primary hover:bg-primary hover:text-white"
                >
                  {d.name}
                </Link>
              ))}
              <Link
                href="/nosotros/"
                className="rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-bold text-primary transition hover:bg-primary hover:text-white"
              >
                Sobre Nosotros
              </Link>
              <Link
                href="/contacto/"
                className="rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-bold text-primary transition hover:bg-primary hover:text-white"
              >
                Contacto y Cotizaciones
              </Link>
            </div>
          </div>
        </section>

        <Process />
        <Differentials />
        <Clients />
        <CTASection onOpenQuote={() => setQuoteOpen(true)} />
        <FAQ />
        <Careers />
        <Contact />
      </main>
      <Footer />
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
