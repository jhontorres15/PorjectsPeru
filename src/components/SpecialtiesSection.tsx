import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MessageCircle, X } from 'lucide-react';
import {
  CONTACT_INFO,
  SPECIALTIES,
  SpecialtyCategory,
  SpecialtyItem,
} from '../data/projectsData';
import { SpecialtyDiagram } from './ArchitecturalVisuals';
import { SmartImage } from './SmartImage';

interface SpecialtiesSectionProps {
  onSelectForQuote: (specialtyTitle: string) => void;
  onNavigate?: (targetId: string) => void;
}

const FILTERS: { id: SpecialtyCategory; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'agua-ambiente', label: 'Agua y ambiente' },
  { id: 'edificacion', label: 'Edificación y urbano' },
  { id: 'infraestructura', label: 'Vías e hidráulica' },
];

export const SpecialtiesSection: React.FC<SpecialtiesSectionProps> = ({
  onSelectForQuote,
  onNavigate,
}) => {
  const [activeFilter, setActiveFilter] = useState<SpecialtyCategory>('todas');
  const [selected, setSelected] = useState<SpecialtyItem | null>(null);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(id);
  };

  const visibleItems =
    activeFilter === 'todas'
      ? SPECIALTIES
      : SPECIALTIES.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleQuoteFromModal = (title: string) => {
    setSelected(null);
    onSelectForQuote(title);
  };

  const buildSectorWhatsapp = (item: SpecialtyItem) =>
    `https://wa.me/${CONTACT_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
      `Hola Projects Perú, quisiera más información sobre ${item.title}.`
    )}`;

  return (
    <section
      id="especialidades"
      className="bg-white pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-[96px] lg:pb-10 lg:min-h-[calc(100svh)] flex items-center"
    >
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8 animate-panel-in">
        {/* Navegación contextual de retorno a la página principal */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <a
            href="#inicio"
            onClick={(e) => handleLink(e, 'inicio')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0C172D] hover:text-[#CE2745] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver al inicio</span>
          </a>

          <a
            href="#contacto"
            onClick={(e) => handleLink(e, 'contacto')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CE2745] hover:text-[#A91D37] transition-colors"
          >
            <span>Contáctenos</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 lg:pb-5 border-b border-[#E2E6EE]">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#CE2745] mb-1.5">
              Sectores de intervención
            </p>
            <h1 className="text-[clamp(1.6rem,2.7vw,2.3rem)] font-bold tracking-[-0.02em] leading-[1.12] text-[#0C172D]">
              Ingeniería especializada para cada desafío territorial.
            </h1>
          </div>

          <div
            className="flex items-center gap-1 p-1 bg-[#F4F6F9] rounded-sm overflow-x-auto max-w-full shrink-0"
            role="tablist"
            aria-label="Filtrar especialidades"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#CE2745] text-white'
                      : 'text-[#526078] hover:text-[#0C172D]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grilla 3x2 equilibrada: todas las especialidades visibles de un vistazo en laptop */}
        <div className="mt-6 lg:mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {visibleItems.map((item, idx) => (
            <button
              key={`${activeFilter}-${item.id}`}
              type="button"
              onClick={() => setSelected(item)}
              style={{
                animationDelay: `${idx * 40}ms`,
                animationFillMode: 'backwards',
              }}
              className="specialty-card animate-panel-in group text-left flex flex-col justify-between p-4 lg:p-4 rounded-sm border bg-[#F8FAFC] text-[#0C172D] border-[#E2E6EE] hover:bg-white hover:border-[#CE2745]/60 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between text-[11.5px] font-medium text-[#526078] mb-2.5">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <span className="font-mono text-[#CE2745] font-semibold">
                      {item.index}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.categoryLabel}</span>
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#0C172D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#CE2745]"
                    aria-hidden="true"
                  />
                </div>

                {/* Fotografía realista con zoom suave y respaldo SVG */}
                <div className="photo-frame w-full rounded-sm overflow-hidden mb-3 border border-[#DCE2EC] h-44 sm:h-40 lg:h-32 xl:h-36">
                  <SmartImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    eager={idx < 3}
                    fallback={
                      <div className="w-full h-full bg-[#F4F6F9]">
                        <SpecialtyDiagram id={item.id} />
                      </div>
                    }
                  />
                </div>

                <h3 className="text-base sm:text-[17px] font-bold tracking-[-0.015em] text-[#0C172D] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] leading-[1.5] text-[#526078] line-clamp-2">
                  {item.shortDescription}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#E2E6EE] flex items-center justify-between text-xs font-semibold text-[#0C172D]">
                <span>Ver alcance técnico</span>
                <span className="text-[#CE2745] transition-transform duration-200 group-hover:translate-x-1">
                  Detalle →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal claro de detalle técnico con foto y acceso directo a WhatsApp */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0C172D]/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="specialty-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="animate-panel-in relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white text-[#0C172D] rounded-sm p-6 sm:p-9 border border-[#DCE2EC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-5 right-5 w-10 h-10 inline-flex items-center justify-center rounded-sm text-[#526078] hover:text-[#0C172D] hover:bg-[#F4F6F9] transition-colors cursor-pointer"
              aria-label="Cerrar detalle"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-xs font-medium text-[#526078] mb-2 tabular-nums">
              {selected.index}. {selected.categoryLabel}
            </p>
            <h3
              id="specialty-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] pr-10 text-[#0C172D]"
            >
              {selected.title}
            </h3>

            <div className="mt-6 h-56 sm:h-64 bg-[#F4F6F9] border border-[#DCE2EC] rounded-sm overflow-hidden">
              <SmartImage
                src={selected.imageUrl}
                alt={selected.imageAlt}
                eager
                fallback={<SpecialtyDiagram id={selected.id} />}
              />
            </div>

            <p className="mt-6 text-[15px] leading-[1.68] text-[#526078]">
              {selected.fullDescription}
            </p>

            <div className="mt-7 pt-6 border-t border-[#E2E6EE]">
              <h4 className="text-sm font-semibold text-[#0C172D] mb-4">
                Alcances y entregables principales
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selected.deliverables.map((entry) => (
                  <li key={entry} className="flex items-start gap-2.5 text-sm text-[#0C172D]/90">
                    <Check className="w-4 h-4 text-[#CE2745] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 text-xs text-[#526078] font-mono">
              Marco referencial: {selected.standards}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 pt-5 border-t border-[#E2E6EE]">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#526078] hover:text-[#0C172D] transition-colors cursor-pointer"
              >
                Cerrar
              </button>
              <a
                href={buildSectorWhatsapp(selected)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0C172D] bg-[#F4F6F9] hover:bg-[#E2E6EE] rounded-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#CE2745]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => handleQuoteFromModal(selected.title)}
                className="btn-sweep px-5 py-2.5 text-sm font-semibold text-white bg-[#CE2745] hover:bg-[#A91D37] rounded-sm transition-colors cursor-pointer"
              >
                Contáctenos
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
