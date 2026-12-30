import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_SLOGANS, CONTACT_INFO } from '../data/projectsData';
import { HeroSkylineArt } from './ArchitecturalVisuals';

interface HeroSectionProps {
  onNavigate?: (targetId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x, y });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="inicio"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-white text-[#0C172D] pt-16 md:pt-[72px] lg:min-h-[100svh] flex flex-col justify-between overflow-x-clip bg-blueprint-light"
    >
      {/* Acento vertical sutil en rojo carmesí oficial */}
      <div
        className="absolute top-0 left-0 w-1.5 h-full bg-[#CE2745] hidden lg:block"
        aria-hidden="true"
      />

      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Columna izquierda: Propuesta de valor en tonos claros */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h1 className="text-[clamp(2.15rem,4.5vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#0C172D] max-w-xl animate-panel-in">
              La base firme de tus <span className="text-[#CE2745]">grandes proyectos</span>.
            </h1>

            <p className="mt-4 sm:mt-5 text-[15px] sm:text-base leading-[1.62] text-[#526078] max-w-xl animate-panel-in">
              Elaboramos expedientes técnicos y ejecutamos obras de saneamiento, salud y medio
              ambiente, desarrollo urbano, edificaciones, vías e hidráulica con rigor normativo
              desde el primer plano.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-6 animate-panel-in">
              <a
                href={`https://wa.me/${CONTACT_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
                  'Hola Projects Perú, quisiera contactarlos para conversar sobre un proyecto.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sweep w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#CE2745] hover:bg-[#A91D37] rounded-sm transition-colors whitespace-nowrap shrink-0 shadow-[0_12px_24px_-12px_rgba(206,39,69,0.55)]"
              >
                <span>Contáctenos por WhatsApp</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#especialidades"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate('especialidades');
                }}
                className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#0C172D] hover:text-[#CE2745] border-b border-[#0C172D]/25 hover:border-[#CE2745] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explorar especialidades</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Columna derecha: Plano arquitectónico luminoso animado */}
          <div className="lg:col-span-6 flex animate-panel-in">
            <HeroSkylineArt parallax={parallax} />
          </div>
        </div>
      </div>

      {/* Cinta cinética en rojo carmesí oficial */}
      <div
        className="marquee-wrapper bg-[#CE2745] text-white py-3.5 overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="animate-marquee flex items-center gap-10 pr-10">
          {[...BRAND_SLOGANS, ...BRAND_SLOGANS].map((phrase, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-10 text-sm sm:text-[15px] font-semibold tracking-wide whitespace-nowrap"
            >
              <span>{phrase}</span>
              <span className="text-white/60 text-xs">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
