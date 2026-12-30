import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLockup } from './BrandMark';
import { PageView } from '../App';

const NAV_LINKS = [
  { href: '#especialidades', id: 'especialidades', label: 'Especialidades' },
  { href: '#servicios', id: 'servicios', label: 'Servicios' },
  { href: '#metodologia', id: 'metodologia', label: 'Metodología' },
  { href: '#nosotros', id: 'nosotros', label: 'Nosotros' },
];

const OBSERVED_SECTIONS = [
  'inicio',
  'servicios',
  'metodologia',
  'contacto',
];

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (targetId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollActiveId, setScrollActiveId] = useState<string>('inicio');

  const activeId = currentPage === 'inicio' ? scrollActiveId : currentPage;

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      if (currentPage !== 'inicio') return;

      // Scroll-spy robusto: detecta la sección activa debajo del header fijo
      const offset = window.innerWidth >= 768 ? 140 : 120;
      let current = 'inicio';
      for (const id of OBSERVED_SECTIONS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = id;
          }
        }
      }
      setScrollActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [currentPage]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (targetId !== 'nosotros' && targetId !== 'especialidades') {
      setScrollActiveId(targetId);
    }
    onNavigate(targetId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 bg-white/95 backdrop-blur-md border-b ${
        scrolled
          ? 'border-[#D5DCE8] shadow-[0_8px_24px_-20px_rgba(12,23,45,0.22)]'
          : 'border-[#E2E6EE]'
      }`}
    >
      {/* Barra superior de progreso de lectura */}
      <div
        className="absolute top-0 left-0 h-[2.5px] bg-[#CE2745] origin-left transition-transform duration-100 pointer-events-none"
        style={{ width: '100%', transform: `scaleX(${progress / 100})` }}
        aria-hidden="true"
      />

      {/* Barra superior en 3 zonas limpias */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#inicio"
          onClick={(e) => handleNavClick(e, 'inicio')}
          className="focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
          aria-label="Projects Perú - Inicio"
        >
          <BrandLockup variant="light" compact />
        </a>

        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#0C172D]/80"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                data-active={isActive}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`nav-link whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#0C172D] font-semibold' : 'hover:text-[#0C172D]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#contacto"
            onClick={(e) => handleNavClick(e, 'contacto')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#CE2745] hover:bg-[#A91D37] rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            Contáctenos
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm text-[#0C172D] hover:bg-[#F4F6F9] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable claro */}
      {mobileOpen && (
        <div className="md:hidden bg-white text-[#0C172D] border-t border-[#E2E6EE] shadow-[0_20px_36px_-20px_rgba(12,23,45,0.28)]">
          <nav className="px-4 sm:px-6 py-4 flex flex-col gap-1" aria-label="Navegación móvil">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`py-3 px-2 text-base font-medium border-b border-[#E2E6EE] flex items-center justify-between transition-colors ${
                    isActive
                      ? 'text-[#CE2745] font-semibold'
                      : 'text-[#0C172D]/90 hover:text-[#CE2745]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#CE2745]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <a
              href="#contacto"
              onClick={(e) => handleNavClick(e, 'contacto')}
              className="mt-3.5 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#CE2745] hover:bg-[#A91D37] rounded-sm transition-colors"
            >
              Contáctenos
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
