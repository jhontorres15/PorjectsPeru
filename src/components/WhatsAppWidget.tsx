import React, { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, Send, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/projectsData';
import { BrandMark } from './BrandMark';

const QUICK_TOPICS = [
  'Quiero consultar por un expediente técnico',
  'Necesito ejecutar una obra o construcción',
  'Consulta sobre proyectos de saneamiento o agua',
  'Requiero servicios generales (drywall, pintura, instalaciones)',
];

export const WhatsAppWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openWhatsApp = (text: string) => {
    const message = text.trim() || 'Hola Projects Perú, quisiera solicitar información sobre sus servicios.';
    const url = `https://wa.me/${CONTACT_INFO.phonePrimaryRaw}?text=${encodeURIComponent(message)}`;
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(customMsg);
    setCustomMsg('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5 sm:gap-3">
      {/* Tarjeta interactiva desplegable bajo clic (nunca se abre sola al cargar) */}
      {open && (
        <div
          className="animate-panel-in w-[calc(100vw-2rem)] max-w-[348px] bg-white border border-[#DCE2EC] rounded-sm shadow-[0_24px_60px_-20px_rgba(12,23,45,0.32)] overflow-hidden"
          role="dialog"
          aria-label="Atención directa por WhatsApp"
        >
          {/* Franja superior carmesí oficial */}
          <div className="h-1 bg-[#CE2745]" aria-hidden="true" />

          <div className="p-4 border-b border-[#E2E6EE] flex items-center justify-between gap-3 bg-[#F8FAFC]">
            <div className="flex items-center gap-2.5">
              <BrandMark variant="light" className="w-8 h-8 shrink-0" />
              <div>
                <p className="text-sm font-bold text-[#0C172D] leading-none">
                  Projects Perú
                </p>
                <p className="text-xs text-[#526078] mt-1">
                  Atención directa por WhatsApp
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-8 h-8 inline-flex items-center justify-center rounded-sm text-[#526078] hover:text-[#0C172D] hover:bg-white transition-colors cursor-pointer"
              aria-label="Cerrar ventana de WhatsApp"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4">
            <p className="text-xs font-medium text-[#526078] mb-3">
              Elige tu consulta y te llevamos directo al chat:
            </p>

            <div className="space-y-2">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => openWhatsApp(`Hola Projects Perú. ${topic}.`)}
                  className="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 text-xs font-medium text-[#0C172D] bg-[#F4F6F9] hover:bg-[#0C172D] hover:text-white rounded-sm transition-colors cursor-pointer group"
                >
                  <span>{topic}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#CE2745] group-hover:text-white shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="mt-4 pt-3 border-t border-[#E2E6EE] flex gap-2">
              <input
                type="text"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                placeholder="O escribe tu consulta..."
                aria-label="Mensaje para WhatsApp"
                className="flex-1 min-w-0 px-3 py-2 text-xs text-[#0C172D] bg-[#F4F6F9] border border-[#DCE2EC] rounded-sm focus:bg-white focus:border-[#0C172D] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center w-9 h-9 bg-[#CE2745] hover:bg-[#A91D37] text-white rounded-sm transition-colors shrink-0 cursor-pointer"
                aria-label="Enviar mensaje por WhatsApp"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <p className="mt-2.5 text-[11px] text-[#526078] font-mono tabular-nums text-center">
              {CONTACT_INFO.phonePrimary} · {CONTACT_INFO.phoneSecondary}
            </p>
          </div>
        </div>
      )}

      {/* Botón flotante limpio de alta visibilidad */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="btn-sweep inline-flex items-center gap-2 h-11 px-3.5 sm:h-12 sm:px-5 rounded-sm bg-[#CE2745] hover:bg-[#A91D37] text-white font-semibold text-sm shadow-[0_14px_30px_-10px_rgba(206,39,69,0.65)] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
        aria-expanded={open}
        aria-label={open ? 'Cerrar chat de WhatsApp' : 'Escríbenos por WhatsApp'}
      >
        {open ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        )}
        <span className="whitespace-nowrap">{open ? 'Cerrar' : 'WhatsApp'}</span>
      </button>
    </div>
  );
};
