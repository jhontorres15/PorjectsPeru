/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { ServicesSection } from './components/ServicesSection';
import { MethodologySection } from './components/MethodologySection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { useScrollReveal } from './hooks/useReveal';

export type PageView = 'inicio' | 'especialidades' | 'nosotros';

const STANDALONE_PAGES: PageView[] = ['especialidades', 'nosotros'];

const getPageFromHash = (rawHash: string): PageView => {
  const hash = rawHash.replace('#', '');
  if (hash === 'especialidades') return 'especialidades';
  if (hash === 'nosotros') return 'nosotros';
  return 'inicio';
};

export default function App() {
  useScrollReveal();

  const [currentPage, setCurrentPage] = useState<PageView>(() =>
    typeof window !== 'undefined' ? getPageFromHash(window.location.hash) : 'inicio'
  );
  const [preselectedSpecialty, setPreselectedSpecialty] = useState('');
  const [preselectedService, setPreselectedService] = useState('');

  const scrollToSection = useCallback((targetId: string) => {
    if (targetId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigate = useCallback(
    (targetId: string) => {
      if (STANDALONE_PAGES.includes(targetId as PageView)) {
        const nextPage = targetId as PageView;
        setCurrentPage(nextPage);
        if (window.history && window.history.pushState) {
          window.history.pushState(null, '', `#${nextPage}`);
        } else {
          window.location.hash = nextPage;
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const switchingFromStandalone = currentPage !== 'inicio';
      setCurrentPage('inicio');
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', `#${targetId}`);
      } else {
        window.location.hash = targetId;
      }

      if (switchingFromStandalone) {
        requestAnimationFrame(() => {
          setTimeout(() => scrollToSection(targetId), 60);
        });
      } else {
        scrollToSection(targetId);
      }
    },
    [currentPage, scrollToSection]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const nextPage = getPageFromHash(hash);
      setCurrentPage(nextPage);
      if (nextPage !== 'inicio') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (hash) {
        requestAnimationFrame(() => {
          setTimeout(() => scrollToSection(hash), 60);
        });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToSection]);

  const handleSelectSpecialty = (specialtyTitle: string) => {
    setPreselectedSpecialty(specialtyTitle);
    handleNavigate('contacto');
  };

  const handleSelectService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    handleNavigate('contacto');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0C172D] overflow-x-clip">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'especialidades' ? (
          <SpecialtiesSection
            onSelectForQuote={handleSelectSpecialty}
            onNavigate={handleNavigate}
          />
        ) : currentPage === 'nosotros' ? (
          <AboutSection onNavigate={handleNavigate} />
        ) : (
          <>
            <HeroSection onNavigate={handleNavigate} />
            <ServicesSection onSelectService={handleSelectService} />
            <MethodologySection />
            <ContactSection
              preselectedSpecialty={preselectedSpecialty}
              preselectedService={preselectedService}
            />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppWidget />
    </div>
  );
}
