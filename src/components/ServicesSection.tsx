import React, { useState } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/projectsData';
import { SmartImage } from './SmartImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SERVICES[activeIndex];

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
    `Hola Projects Perú, quiero consultar sobre el servicio de ${current.title}.`
  )}`;

  return (
    <section
      id="servicios"
      className="relative bg-[#F4F6F9] text-[#0C172D] py-14 sm:py-16 lg:py-8 lg:min-h-[calc(100svh-72px)] flex items-center border-y border-[#E2E6EE] overflow-x-clip bg-blueprint-light"
    >
      <div
        className="absolute top-0 right-0 w-32 h-32 bg-[#CE2745]/10 pointer-events-none [clip-path:polygon(100%_0,100%_100%,0_0)]"
        aria-hidden="true"
      />

      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-7 lg:mb-6 reveal">
          <p className="text-xs sm:text-sm font-semibold text-[#CE2745] mb-1.5">Servicios integrales</p>
          <h2 className="text-[clamp(1.6rem,2.8vw,2.35rem)] font-bold tracking-[-0.02em] leading-[1.12] text-[#0C172D]">
            Soluciones de principio a fin, desde el primer plano hasta la entrega.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Lista numerada interactiva */}
          <div className="lg:col-span-6 flex flex-col border-t border-[#D5DCE8]">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`group w-full text-left py-4 sm:py-5 px-4 border-b border-[#D5DCE8] transition-all duration-200 cursor-pointer flex items-start justify-between gap-4 ${
                    isActive
                      ? 'bg-white shadow-[0_10px_28px_-20px_rgba(12,23,45,0.28)]'
                      : 'hover:bg-white/65'
                  }`}
                >
                  <div>
                    <p
                      className={`font-mono text-xs tabular-nums mb-1 transition-colors ${
                        isActive ? 'text-[#CE2745] font-semibold' : 'text-[#526078]'
                      }`}
                    >
                      {service.index}.
                    </p>
                    <h3 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#0C172D] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#526078]">{service.subtitle}</p>
                  </div>
                  <ArrowRight
                    className={`w-5 h-5 shrink-0 mt-6 transition-transform duration-200 ${
                      isActive
                        ? 'text-[#CE2745] translate-x-1'
                        : 'text-[#0C172D]/35 group-hover:text-[#CE2745]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Panel claro con fotografía real y acciones directas */}
          <div className="lg:col-span-6 flex">
            <div
              key={current.id}
              className="animate-panel-in w-full flex flex-col justify-between bg-white border border-[#DCE2EC] rounded-sm overflow-hidden shadow-[0_18px_40px_-28px_rgba(12,23,45,0.2)]"
            >
              <div>
                <div className="photo-frame h-44 sm:h-48 lg:h-40 xl:h-44 w-full border-b border-[#E2E6EE]">
                  <SmartImage
                    src={current.imageUrl}
                    alt={current.imageAlt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between text-xs font-mono text-[#526078] mb-2.5 tabular-nums">
                    <span>Servicio {current.index} de 04</span>
                    <span className="text-[#CE2745] font-semibold">Projects Perú</span>
                  </div>

                  <h3 className="text-xl sm:text-[22px] font-bold tracking-[-0.02em] text-[#0C172D] leading-tight">
                    {current.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.6] text-[#526078]">
                    {current.description}
                  </p>

                  <ul
                    className={`mt-4 pt-4 border-t border-[#E2E6EE] ${
                      current.bullets.length > 5
                        ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2'
                        : 'space-y-2'
                    }`}
                  >
                    {current.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-[13.5px] text-[#0C172D]">
                        <Check
                          className="w-4 h-4 text-[#CE2745] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 sm:px-6 py-4 bg-[#F8FAFC] border-t border-[#E2E6EE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] text-[#526078]">Dirigido a</p>
                  <p className="text-xs sm:text-sm font-semibold text-[#0C172D]">{current.idealFor}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0C172D] bg-white border border-[#D5DCE8] hover:border-[#0C172D] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#CE2745]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectService(current.title)}
                    className="btn-sweep inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#CE2745] hover:bg-[#A91D37] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Contáctenos</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
