"use client";

import Link from "next/link";
import { content } from "@/content/content";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <picture>
                <source srcSet="/logo-dinamica.webp" type="image/webp" />
                <img
                  src="/logo-dinamica.png"
                  alt="DINAMICA SERVICIO DE LIMPIEZA SAC"
                  width={200}
                  height={44}
                  className="h-10 w-auto"
                  loading="lazy"
                />
              </picture>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-gray">
              {content.company.slogan}. Especialistas en oficinas corporativas, embajadas, colegios y almacenes en todo el Perú.
            </p>
          </div>

          {/* Servicios Principales */}
          <div>
            <h3 className="mb-4 text-xs font-extrabold text-brand-black uppercase tracking-wider">
              Servicios Principales
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-gray">
              <li>
                <Link
                  href="/servicios/"
                  className="font-semibold text-primary transition-colors hover:text-primary-dark"
                >
                  Todos nuestros servicios
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/limpieza-para-empresas/"
                  className="transition-colors hover:text-primary"
                >
                  Limpieza para Oficinas y Empresas
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/saneamiento-ambiental/"
                  className="transition-colors hover:text-primary"
                >
                  Saneamiento Ambiental y Desinfección
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/mantenimiento-integral/"
                  className="transition-colors hover:text-primary"
                >
                  Mantenimiento Integral
                </Link>
              </li>
            </ul>
          </div>

          {/* Servicios Especializados */}
          <div>
            <h3 className="mb-4 text-xs font-extrabold text-brand-black uppercase tracking-wider">
              Servicios Especializados
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-gray">
              <li>
                <Link
                  href="/servicios/fumigacion-y-desinfeccion-de-oficinas/"
                  className="transition-colors hover:text-primary"
                >
                  Fumigación DIGESA de Oficinas
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/limpieza-y-desinfeccion-de-cisternas-y-reservorios/"
                  className="transition-colors hover:text-primary"
                >
                  Cisternas y Reservorios de Agua
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/lavado-de-alfombras-y-sillas-de-oficina/"
                  className="transition-colors hover:text-primary"
                >
                  Lavado de Alfombras y Sillas
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/limpieza-de-vidrios-y-fachadas-en-altura/"
                  className="transition-colors hover:text-primary"
                >
                  Vidrios y Fachadas en Altura
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/outsourcing-personal-de-limpieza-empresas/"
                  className="transition-colors hover:text-primary"
                >
                  Outsourcing de Personal MTPE
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/mantenimiento-de-locales-comerciales-y-retail/"
                  className="transition-colors hover:text-primary"
                >
                  Mantenimiento de Locales Retail
                </Link>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="mb-4 text-xs font-extrabold text-brand-black uppercase tracking-wider">
              Empresa
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-gray">
              <li>
                <Link
                  href="/nosotros/"
                  className="transition-colors hover:text-primary"
                >
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/brochure/"
                  className="transition-colors hover:text-primary"
                >
                  Brochure Corporativo
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/"
                  className="transition-colors hover:text-primary"
                >
                  Blog y Guías de Limpieza
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto/"
                  className="transition-colors hover:text-primary"
                >
                  Contacto y Cotizaciones
                </Link>
              </li>
            </ul>
          </div>

          {/* Datos de la Empresa y Sede */}
          <div>
            <h3 className="mb-4 text-xs font-extrabold text-brand-black uppercase tracking-wider">
              Sede y Contacto
            </h3>
            <div className="space-y-2 text-sm text-brand-gray">
              <p className="font-bold text-brand-black">
                {content.company.legalName}
              </p>
              <p>
                <span className="font-semibold text-brand-black">RUC:</span>{" "}
                {content.company.ruc}
              </p>
              <p>
                <a
                  href={`mailto:${content.company.email}`}
                  className="font-medium text-primary hover:underline"
                >
                  {content.company.email}
                </a>
              </p>
              <p>
                <a
                  href={`https://wa.me/${content.company.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  {content.company.phone}
                </a>
              </p>
              <p className="text-xs leading-relaxed pt-1">
                {content.company.address}.
              </p>
            </div>
          </div>
        </div>

        {/* Cobertura por Distritos en Lima y Ciudades del Perú (SEO Internal Linking) */}
        <div className="mt-10 space-y-3 border-t border-gray-100 pt-6">
          <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-xs text-brand-gray">
            <span className="font-bold text-brand-black uppercase tracking-wider">
              Distritos de Lima:
            </span>
            <Link
              href="/blog/servicio-de-limpieza-de-oficinas-en-santiago-de-surco/"
              className="transition-colors hover:text-primary"
            >
              Santiago de Surco
            </Link>
            <span>·</span>
            <Link
              href="/blog/limpieza-de-oficinas-corporativas-en-san-isidro/"
              className="transition-colors hover:text-primary"
            >
              San Isidro
            </Link>
            <span>·</span>
            <Link
              href="/blog/empresa-de-limpieza-para-oficinas-y-locales-en-miraflores/"
              className="transition-colors hover:text-primary"
            >
              Miraflores
            </Link>
            <span>·</span>
            <Link
              href="/blog/limpieza-de-oficinas-y-centros-medicos-en-san-borja/"
              className="transition-colors hover:text-primary"
            >
              San Borja
            </Link>
            <span>·</span>
            <Link
              href="/blog/servicio-de-limpieza-para-empresas-y-colegios-en-la-molina/"
              className="transition-colors hover:text-primary"
            >
              La Molina
            </Link>
            <span>·</span>
            <Link
              href="/blog/limpieza-de-edificios-corporativos-y-oficinas-en-magdalena/"
              className="transition-colors hover:text-primary"
            >
              Magdalena del Mar
            </Link>
            <span>·</span>
            <Link
              href="/blog/limpieza-de-oficinas-y-edificios-comerciales-en-lince/"
              className="transition-colors hover:text-primary"
            >
              Lince
            </Link>
            <span>·</span>
            <Link
              href="/blog/servicio-de-limpieza-para-instituciones-y-oficinas-en-jesus-maria/"
              className="transition-colors hover:text-primary"
            >
              Jesús María
            </Link>
            <span>·</span>
            <Link
              href="/blog/limpieza-de-oficinas-centros-comerciales-e-institutos-en-san-miguel/"
              className="transition-colors hover:text-primary"
            >
              San Miguel
            </Link>
            <span>·</span>
            <Link
              href="/blog/limpieza-de-sedes-corporativas-e-industriales-en-cercado-de-lima/"
              className="transition-colors hover:text-primary"
            >
              Cercado de Lima
            </Link>
            <span>·</span>
            <Link
              href="/blog/limpieza-industrial-y-de-oficinas-en-chorrillos-y-lurin/"
              className="transition-colors hover:text-primary"
            >
              Chorrillos y Lurín
            </Link>
            <span>·</span>
            <Link
              href="/blog/limpieza-industrial-y-de-oficinas-administrativas-en-ate/"
              className="transition-colors hover:text-primary"
            >
              Ate
            </Link>
            <span>·</span>
            <Link
              href="/blog/limpieza-de-oficinas-logisticas-y-almacenes-en-el-callao/"
              className="transition-colors hover:text-primary"
            >
              Callao
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-xs text-brand-gray">
            <span className="font-bold text-brand-black uppercase tracking-wider">
              Ciudades del Perú:
            </span>
            <Link
              href="/blog/servicio-de-limpieza-de-oficinas-y-empresas-en-arequipa/"
              className="transition-colors hover:text-primary"
            >
              Arequipa
            </Link>
            <span>·</span>
            <Link
              href="/blog/empresa-de-limpieza-para-oficinas-e-industrias-en-trujillo/"
              className="transition-colors hover:text-primary"
            >
              Trujillo
            </Link>
            <span>·</span>
            <Link
              href="/blog/limpieza-de-oficinas-corporativas-y-contratistas-mineros-en-huaraz/"
              className="transition-colors hover:text-primary"
            >
              Huaraz
            </Link>
            <span>·</span>
            <Link
              href="/blog/servicio-de-limpieza-para-empresas-agroindustriales-y-oficinas-en-ica/"
              className="transition-colors hover:text-primary"
            >
              Ica
            </Link>
            <span>·</span>
            <Link
              href="/blog/limpieza-de-oficinas-y-empresas-en-piura-saneamiento-y-mantenimiento/"
              className="transition-colors hover:text-primary"
            >
              Piura
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-6 sm:flex-row">
          <p className="text-xs text-brand-gray">{content.footer.copyright}</p>
          <div className="flex flex-wrap justify-center gap-5">
            {content.footer.links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs font-medium text-brand-gray transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
