import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { METHODOLOGY_STEPS } from '../data/projectsData';
import { SmartImage } from './SmartImage';

const AUTO_DELAY_MS = 10000;
const USER_DELAY_MS = 20000;

export const MethodologySection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [activeOutput, setActiveOutput] = useState(0);
  const [delayMs, setDelayMs] = useState(AUTO_DELAY_MS);
  const [timerKey, setTimerKey] = useState(0);

  const step = METHODOLOGY_STEPS[activeStep];
  const currentOutput = step.outputs[activeOutput] ?? step.outputs[0];

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveStep((prev) => (prev + 1) % METHODOLOGY_STEPS.length);
      setActiveOutput(0);
      setDelayMs(AUTO_DELAY_MS);
      setTimerKey((k) => k + 1);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [activeStep, delayMs, timerKey]);

  const handleSelectStep = (idx: number) => {
    setActiveStep(idx);
    setActiveOutput(0);
    setDelayMs(USER_DELAY_MS);
    setTimerKey((k) => k + 1);
  };

  const handleSelectOutput = (idx: number) => {
    setActiveOutput(idx);
    setDelayMs(USER_DELAY_MS);
    setTimerKey((k) => k + 1);
  };

  return (
    <section
      id="metodologia"
      className="bg-white py-14 sm:py-16 lg:py-8 lg:min-h-[calc(100svh-72px)] flex items-center"
    >
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-6 lg:mb-5 reveal">
          <p className="text-xs sm:text-sm font-semibold text-[#CE2745] mb-1.5">
            Proceso de trabajo
          </p>
          <h2 className="text-[clamp(1.6rem,2.8vw,2.35rem)] font-bold tracking-[-0.02em] leading-[1.12] text-[#0C172D]">
            Comprometidos con cada proyecto, desde el primer plano.
          </h2>
        </div>

        {/* Pestañas de las 4 etapas */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#D5DCE8] mb-6"
          role="tablist"
          aria-label="Fases del proceso"
        >
          {METHODOLOGY_STEPS.map((item, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={item.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectStep(idx)}
                className="relative text-left py-4 px-3 sm:px-4 cursor-pointer transition-colors group"
              >
                <span
                  className={`block font-mono text-xs tabular-nums mb-1 ${
                    isActive ? 'text-[#CE2745] font-semibold' : 'text-[#526078]'
                  }`}
                >
                  {item.index}.
                </span>
                <span
                  className={`block text-sm sm:text-base font-semibold transition-colors ${
                    isActive ? 'text-[#0C172D]' : 'text-[#526078] group-hover:text-[#0C172D]'
                  }`}
                >
                  {item.title}
                </span>
                {isActive ? (
                  <span
                    className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#CE2745]/20 overflow-hidden"
                    aria-hidden="true"
                  >
                    <span
                      key={timerKey}
                      className={`block h-full w-full bg-[#CE2745] origin-left ${
                        delayMs === USER_DELAY_MS
                          ? 'animate-tab-progress-20'
                          : 'animate-tab-progress-10'
                      }`}
                    />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Panel interactivo de la etapa */}
        <div
          key={activeStep}
          className="animate-panel-in grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center bg-[#F8FAFC] border border-[#E2E6EE] rounded-sm p-4 sm:p-6 lg:p-7"
        >
          {/* Columna izquierda: descripción y entregables seleccionables */}
          <div className="lg:col-span-5 flex flex-col">
            <p className="text-[11px] font-mono font-medium text-[#526078] mb-1.5 tabular-nums">
              Etapa {step.index} · {step.durationLabel}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0C172D]">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-[1.6] text-[#526078]">{step.summary}</p>

            <p className="mt-4 mb-2 text-[11px] font-semibold tracking-wide text-[#0C172D] uppercase">
              Entregables de la etapa
            </p>

            <div
              className="flex flex-col border-t border-[#E2E6EE]"
              role="listbox"
              aria-label={`Entregables de ${step.title}`}
            >
              {step.outputs.map((output, idx) => {
                const isSelected = idx === activeOutput;
                return (
                  <button
                    key={output.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectOutput(idx)}
                    className={`group text-left w-full py-2.5 px-3 border-b border-[#E2E6EE] transition-all duration-200 cursor-pointer flex items-start gap-2.5 ${
                      isSelected
                        ? 'bg-white shadow-[0_8px_20px_-14px_rgba(12,23,45,0.22)]'
                        : 'hover:bg-white/60'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-sm shrink-0 flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#CE2745] text-white'
                          : 'bg-[#EEF2F7] text-[#526078] group-hover:bg-[#DCE2EC]'
                      }`}
                      aria-hidden="true"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <span
                        className={`block text-sm font-semibold leading-snug transition-colors ${
                          isSelected ? 'text-[#0C172D]' : 'text-[#334155] group-hover:text-[#0C172D]'
                        }`}
                      >
                        {output.label}
                      </span>
                      <p className="mt-1 text-xs leading-relaxed text-[#526078]">
                        {output.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Columna derecha: fotografía realista del entregable seleccionado */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DCE2EC] rounded-sm overflow-hidden shadow-[0_14px_30px_-24px_rgba(12,23,45,0.22)]">
              <div className="relative aspect-[4/3] lg:max-h-[400px] xl:max-h-[440px] w-full overflow-hidden bg-[#EEF2F7]">
                <div
                  key={`${activeStep}-${activeOutput}-foto`}
                  className="animate-panel-in photo-frame w-full h-full"
                >
                  <SmartImage
                    src={currentOutput.imageUrl}
                    alt={currentOutput.imageAlt}
                    eager
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="px-4 py-3 bg-white border-t border-[#E2E6EE]">
                <p className="text-xs sm:text-sm font-semibold text-[#0C172D]">
                  {currentOutput.label}
                </p>
                <p className="text-xs text-[#526078] mt-0.5">{currentOutput.detail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
