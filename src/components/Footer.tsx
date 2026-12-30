import React from 'react';
import { COMPANY_INFO, CONTACT_INFO, OFFICES } from '../data/projectsData';
import { BrandLockup } from './BrandMark';

interface FooterProps {
  onNavigate: (targetId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    onNavigate(targetId);
  };

  return (
    <footer className="bg-[#0C172D] text-white border-t-2 border-[#CE2745]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              onClick={(e) => handleClick(e, 'inicio')}
              className="inline-flex"
            >
              <BrandLockup variant="dark" />
            </a>
            <p className="mt-4 text-sm text-white/75 leading-[1.65] max-w-sm">
              {COMPANY_INFO.footerSummary}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-white/95 mb-4">Navegación</p>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href="#especialidades"
                  onClick={(e) => handleClick(e, 'especialidades')}
                  className="hover:text-white transition-colors"
                >
                  Especialidades
                </a>
              </li>
              <li>
                <a
                  href="#servicios"
                  onClick={(e) => handleClick(e, 'servicios')}
                  className="hover:text-white transition-colors"
                >
                  Servicios
                </a>
              </li>
              <li>
                <a
                  href="#metodologia"
                  onClick={(e) => handleClick(e, 'metodologia')}
                  className="hover:text-white transition-colors"
                >
                  Metodología
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  onClick={(e) => handleClick(e, 'nosotros')}
                  className="hover:text-white transition-colors"
                >
                  Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  onClick={(e) => handleClick(e, 'contacto')}
                  className="hover:text-white transition-colors"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-white/95 mb-4">Sedes y contacto</p>
            <ul className="space-y-2 text-sm text-white/75">
              {OFFICES.map((office) => (
                <li key={office.id} className="leading-snug">
                  <span className="text-white font-medium">{office.label}:</span>{' '}
                  {office.address}
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={`tel:+${CONTACT_INFO.phonePrimaryRaw}`}
                  className="hover:text-white transition-colors font-mono tabular-nums"
                >
                  {CONTACT_INFO.phonePrimary}
                </a>
                <span className="mx-2 text-white/30">·</span>
                <a
                  href={`tel:+${CONTACT_INFO.phoneSecondaryRaw}`}
                  className="hover:text-white transition-colors font-mono tabular-nums"
                >
                  {CONTACT_INFO.phoneSecondary}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={`https://wa.me/${CONTACT_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
                    'Hola Projects Perú, quisiera solicitar información sobre un proyecto.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B85] hover:text-white transition-colors"
                >
                  <span>Escribir por WhatsApp →</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Projects Perú. Todos los derechos reservados.</p>
          <p>{CONTACT_INFO.website}</p>
        </div>
      </div>
    </footer>
  );
};
