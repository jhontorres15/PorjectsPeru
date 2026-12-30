import React, { useEffect, useState } from 'react';
import {
  Check,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  CONTACT_INFO,
  SERVICES,
  SPECIALTIES,
} from '../data/projectsData';

interface ContactSectionProps {
  preselectedSpecialty: string;
  preselectedService: string;
}

interface FormState {
  name: string;
  company: string;
  specialty: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedSpecialty,
  preselectedService,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    specialty: SPECIALTIES[0].title,
    service: SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sentVia, setSentVia] = useState<'whatsapp' | 'gmail' | 'correo' | null>(null);

  useEffect(() => {
    if (preselectedSpecialty) {
      setForm((prev) => ({ ...prev, specialty: preselectedSpecialty }));
      setSentVia(null);
    }
  }, [preselectedSpecialty]);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setSentVia(null);
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Ingresa tu nombre.';
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      next.message = 'Cuéntanos brevemente qué necesitas.';
    }
    return next;
  };

  const buildMessage = () => {
    const lines = [
      `Hola Projects Perú, soy ${form.name.trim()}${
        form.company.trim() ? ` (${form.company.trim()})` : ''
      }.`,
      `Especialidad: ${form.specialty}`,
      `Servicio: ${form.service}`,
      `Detalle: ${form.message.trim()}`,
    ];
    return lines.join('\n');
  };

  const subject = `Consulta: ${form.service} — ${form.specialty}`;

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
    buildMessage()
  )}`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_INFO.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;

  const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(buildMessage())}`;

  const handleActionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    channel: 'whatsapp' | 'gmail' | 'correo'
  ) => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      e.preventDefault();
      setSentVia(null);
      return;
    }
    setSentVia(channel);
  };

  return (
    <section
      id="contacto"
      className="relative bg-white py-14 sm:py-16 lg:py-20 flex items-center border-t border-[#E2E6EE] overflow-x-clip"
    >
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Columna izquierda breve y directa */}
          <div className="lg:col-span-4 reveal">
            <p className="text-xs sm:text-sm font-semibold text-[#CE2745] mb-1.5">
              Contáctenos
            </p>
            <h2 className="text-[clamp(1.65rem,2.7vw,2.35rem)] font-bold tracking-[-0.025em] leading-[1.1] text-[#0C172D]">
              Cuéntanos tu proyecto
            </h2>
            <p className="mt-2.5 text-sm leading-[1.55] text-[#526078] max-w-sm">
              Escribe lo esencial y envíalo al instante con tu mensaje listo en WhatsApp o Gmail.
            </p>
            <p className="mt-4 pt-3.5 border-t border-[#E2E6EE] text-xs font-mono text-[#526078]">
              {CONTACT_INFO.schedule}
            </p>
          </div>

          {/* Formulario rápido con envío directo a WhatsApp / Gmail */}
          <div className="lg:col-span-8 relative bg-[#F8FAFC] border border-[#DCE2EC] rounded-sm p-5 sm:p-6 overflow-hidden reveal reveal-delay-1">
            <div
              className="absolute top-0 right-0 w-20 h-20 bg-[#CE2745]/8 pointer-events-none [clip-path:polygon(100%_0,100%_100%,0_0)]"
              aria-hidden="true"
            />

            <div className="relative z-10 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#0C172D] mb-1"
                  >
                    Nombre *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                      if (sentVia) setSentVia(null);
                    }}
                    placeholder="Tu nombre"
                    className={`w-full px-3 py-2 text-sm text-[#0C172D] bg-white border rounded-sm transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-[#CE2745] ring-1 ring-[#CE2745]'
                        : 'border-[#D5DCE8] focus:border-[#0C172D]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#CE2745] font-medium" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold text-[#0C172D] mb-1"
                  >
                    Empresa o entidad{' '}
                    <span className="font-normal text-[#526078]">(opcional)</span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => {
                      setForm({ ...form, company: e.target.value });
                      if (sentVia) setSentVia(null);
                    }}
                    placeholder="Municipalidad / Empresa"
                    className="w-full px-3 py-2 text-sm text-[#0C172D] bg-white border border-[#D5DCE8] rounded-sm transition-colors focus:border-[#0C172D] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-specialty"
                    className="block text-xs font-semibold text-[#0C172D] mb-1"
                  >
                    Especialidad
                  </label>
                  <select
                    id="contact-specialty"
                    value={form.specialty}
                    onChange={(e) => {
                      setForm({ ...form, specialty: e.target.value });
                      if (sentVia) setSentVia(null);
                    }}
                    className="w-full px-3 py-2 text-sm text-[#0C172D] bg-white border border-[#D5DCE8] rounded-sm transition-colors focus:border-[#0C172D] focus:outline-none"
                  >
                    {SPECIALTIES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold text-[#0C172D] mb-1"
                  >
                    Servicio
                  </label>
                  <select
                    id="contact-service"
                    value={form.service}
                    onChange={(e) => {
                      setForm({ ...form, service: e.target.value });
                      if (sentVia) setSentVia(null);
                    }}
                    className="w-full px-3 py-2 text-sm text-[#0C172D] bg-white border border-[#D5DCE8] rounded-sm transition-colors focus:border-[#0C172D] focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#0C172D] mb-1"
                >
                  ¿Qué necesitas? *
                </label>
                <textarea
                  id="contact-message"
                  rows={2}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                    if (sentVia) setSentVia(null);
                  }}
                  placeholder="Ej. Expediente de agua potable en Maynas..."
                  className={`w-full px-3 py-2 text-sm text-[#0C172D] bg-white border rounded-sm transition-colors focus:outline-none resize-y ${
                    errors.message
                      ? 'border-[#CE2745] ring-1 ring-[#CE2745]'
                      : 'border-[#D5DCE8] focus:border-[#0C172D]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#CE2745] font-medium" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleActionClick(e, 'whatsapp')}
                    className="btn-sweep flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold text-white bg-[#CE2745] hover:bg-[#A91D37] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Enviar por WhatsApp</span>
                  </a>

                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleActionClick(e, 'gmail')}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold text-[#0C172D] bg-white border border-[#D5DCE8] hover:border-[#0C172D] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Abrir en Gmail</span>
                  </a>
                </div>

                <a
                  href={mailtoUrl}
                  onClick={(e) => handleActionClick(e, 'correo')}
                  className="text-xs font-medium text-[#526078] hover:text-[#0C172D] underline underline-offset-2 transition-colors self-start sm:self-center whitespace-nowrap"
                >
                  Otra app de correo
                </a>
              </div>

              {sentVia && (
                <p
                  className="flex items-center gap-1.5 text-xs font-medium text-[#0C172D] pt-1 animate-panel-in"
                  role="status"
                >
                  <Check className="w-3.5 h-3.5 text-[#CE2745] shrink-0" aria-hidden="true" />
                  <span>
                    Listo: se abrió{' '}
                    {sentVia === 'whatsapp'
                      ? 'WhatsApp'
                      : sentVia === 'gmail'
                      ? 'Gmail'
                      : 'tu app de correo'}{' '}
                    con tu mensaje cargado.
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
