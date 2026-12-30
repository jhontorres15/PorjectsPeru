import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { COMPANY_INFO, OFFICES, OfficeLocation, PILLARS } from '../data/projectsData';
import { BrandMark } from './BrandMark';
import { SmartImage } from './SmartImage';

interface AboutSectionProps {
  onNavigate?: (targetId: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  const [activeOffice, setActiveOffice] = useState<OfficeLocation>(OFFICES[0]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <section
      id="nosotros"
      className="bg-[#F4F6F9] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-[104px] lg:pb-20"
    >
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 animate-panel-in">
        {/* Navegación contextual */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <a
            href="#inicio"
            onClick={(e) => handleLink(e, 'inicio')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0C172D] hover:text-[#CE2745] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver al inicio</span>
          </a>

          <a
            href="#contacto"
            onClick={(e) => handleLink(e, 'contacto')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CE2745] hover:text-[#A91D37] transition-colors whitespace-nowrap"
          >
            <span>Contáctenos</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Bloque 1: Presentación editorial equilibrada con fotografía amplia */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold text-[#CE2745] mb-2.5">
              Nosotros
            </p>
            <h1 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.1] text-[#0C172D] text-balance">
              Asistencia integral en todas las fases de tu proyecto.
            </h1>

            <p className="mt-4 text-base sm:text-[17px] font-medium text-[#0C172D]/85 leading-snug">
              Espacios pensados para trascender.
            </p>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-[#526078] max-w-[58ch]">
              <p>{COMPANY_INFO.about}</p>
              <p>{COMPANY_INFO.aboutExtended}</p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="photo-frame relative w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px] rounded-sm overflow-hidden border border-[#DCE2EC] bg-[#E8ECF2]">
              <SmartImage
                src="./src/assets/images/sector_edificaciones_1798609565904.jpg"
                alt="Equipo técnico de ingeniería revisando planos frente a obra"
                eager
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Bloque 2: Misión y Visión abiertas lado a lado para lectura inmediata */}
        <div className="mt-14 lg:mt-16 pt-12 border-t border-[#D5DCE8]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
            <div className="flex items-center gap-3">
              <BrandMark variant="light" className="w-11 h-11 shrink-0" />
              <span className="font-wordmark font-normal text-[13px] sm:text-[14px] uppercase tracking-[0.03em] text-[#CE2745] whitespace-nowrap">
                Projects Perú
              </span>
            </div>

            <p className="text-xs sm:text-sm font-medium text-[#526078] whitespace-nowrap">
              Loreto · San Martín · Lima
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="relative bg-white border border-[#DCE2EC] rounded-sm p-6 sm:p-8 overflow-hidden">
              <div
                className="absolute top-0 right-0 w-16 h-16 bg-[#CE2745]/8 pointer-events-none [clip-path:polygon(100%_0,100%_100%,0_0)]"
                aria-hidden="true"
              />
              <h2 className="relative z-10 text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0C172D]">
                Misión
              </h2>
              <p className="relative z-10 mt-3.5 text-[15px] leading-[1.72] text-[#526078] max-w-[48ch]">
                {COMPANY_INFO.mission}
              </p>
            </article>

            <article className="relative bg-white border border-[#DCE2EC] rounded-sm p-6 sm:p-8 overflow-hidden">
              <div
                className="absolute top-0 right-0 w-16 h-16 bg-[#0C172D]/6 pointer-events-none [clip-path:polygon(100%_0,100%_100%,0_0)]"
                aria-hidden="true"
              />
              <h2 className="relative z-10 text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0C172D]">
                Visión
              </h2>
              <p className="relative z-10 mt-3.5 text-[15px] leading-[1.72] text-[#526078] max-w-[48ch]">
                {COMPANY_INFO.vision}
              </p>
            </article>
          </div>
        </div>

        {/* Bloque 3: 4 principios en cuadrícula abierta (sin cajas recargadas) */}
        <div className="mt-14 lg:mt-16">
          <div className="mb-7">
            <p className="text-xs sm:text-sm font-semibold text-[#CE2745] mb-1.5">
              Cómo trabajamos
            </p>
            <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-[-0.02em] text-[#0C172D]">
              Nuestros principios
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#D5DCE8]">
            {PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`py-6 sm:py-7 border-[#D5DCE8] ${
                  idx < PILLARS.length - 1 ? 'border-b' : ''
                } ${idx >= 2 ? 'sm:border-b-0' : ''} ${
                  idx % 2 === 1 ? 'sm:pl-7 sm:border-l lg:border-l-0' : 'sm:pr-7'
                } ${idx > 0 ? 'lg:pl-7' : 'lg:pl-0'} ${
                  idx < PILLARS.length - 1 ? 'lg:pr-7 lg:border-r lg:border-b-0' : 'lg:pr-0'
                }`}
              >
                <p className="font-mono text-xs font-semibold text-[#CE2745] tabular-nums mb-2">
                  0{idx + 1}.
                </p>
                <h3 className="text-base font-bold text-[#0C172D] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#526078]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bloque 4: Mapa interactivo de las 3 sedes */}
        <div className="mt-14 lg:mt-16 bg-white border border-[#DCE2EC] rounded-sm overflow-hidden">
          <div className="px-5 py-4 sm:px-6 border-b border-[#DCE2EC] bg-white flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-base font-bold text-[#0C172D]">
                Nuestras sedes en el Perú
              </h2>
              <p className="text-xs sm:text-sm text-[#526078] mt-0.5 break-words">
                {activeOffice.address}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F6F9] rounded-sm"
                role="tablist"
                aria-label="Cambiar sede en el mapa"
              >
                {OFFICES.map((office) => {
                  const isActive = office.id === activeOffice.id;
                  return (
                    <button
                      key={office.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveOffice(office)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[#CE2745] text-white'
                          : 'text-[#526078] hover:text-[#0C172D]'
                      }`}
                    >
                      {office.label}
                    </button>
                  );
                })}
              </div>

              <a
                href={activeOffice.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#CE2745] hover:text-[#A91D37] transition-colors whitespace-nowrap"
              >
                <span>Abrir en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative w-full h-[280px] sm:h-[320px] lg:h-[350px] bg-[#E8ECF2]">
            <iframe
              key={activeOffice.id}
              title={`Mapa de Projects Perú - ${activeOffice.badge}`}
              src={activeOffice.mapEmbedUrl}
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
