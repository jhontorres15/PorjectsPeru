import React from 'react';
import { SpecialtyId } from '../data/projectsData';

/**
 * Composición arquitectónica luminosa para el Hero.
 * Estética de plano técnico limpio sobre papel blanco/gris frío,
 * con trazos en azul marino oficial (#0C172D), acentos en rojo carmesí (#CE2745),
 * anillo rotatorio de precisión, grúa móvil y parallax suave.
 */
export const HeroSkylineArt: React.FC<{ parallax: { x: number; y: number } }> = ({ parallax }) => {
  return (
    <div className="relative w-full h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[370px] xl:min-h-[430px] max-h-[490px] flex items-center justify-center overflow-hidden rounded-sm bg-[#F8FAFC] border border-[#DCE2EC]">
      {/* Rejilla de plano técnico clara */}
      <div
        className="absolute inset-0 bg-blueprint-fine opacity-95"
        style={{
          transform: `translate3d(${parallax.x * -6}px, ${parallax.y * -6}px, 0)`,
          transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      {/* Acentos diagonales corporativos inspirados en la tarjeta blanca oficial */}
      <div
        className="absolute -right-16 -top-16 w-60 h-60 bg-[#CE2745]/10 rotate-45 pointer-events-none"
        style={{
          transform: `translate3d(${parallax.x * 9}px, ${parallax.y * 7}px, 0) rotate(45deg)`,
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
      <div className="absolute right-0 bottom-0 w-36 h-36 bg-[#CE2745] opacity-95 pointer-events-none [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      <div className="absolute right-0 bottom-0 w-48 h-48 bg-[#0C172D] opacity-90 pointer-events-none [clip-path:polygon(100%_42%,100%_100%,42%_100%)]" />
      <div className="absolute left-0 top-0 w-24 h-24 bg-[#0C172D]/6 pointer-events-none [clip-path:polygon(0_0,100%_0,0_100%)]" />

      {/* Línea sutil de escaneo de plano en tonos claros */}
      <div className="absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-[#CE2745]/10 to-transparent pointer-events-none animate-scan-beam" />

      {/* Ilustración SVG arquitectónica de alta precisión en modo claro */}
      <svg
        viewBox="0 0 640 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full object-contain px-4 pt-6"
        aria-hidden="true"
        style={{
          transform: `translate3d(${parallax.x * 8}px, ${parallax.y * 6}px, 0)`,
          transition: 'transform 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Cotas y ejes de plano */}
        <g stroke="rgba(12,23,45,0.14)" strokeWidth="1" strokeDasharray="4 6">
          <line x1="40" y1="90" x2="600" y2="90" />
          <line x1="40" y1="180" x2="600" y2="180" />
          <line x1="40" y1="270" x2="600" y2="270" />
          <line x1="40" y1="360" x2="600" y2="360" />
          <line x1="40" y1="450" x2="600" y2="450" />
          <line x1="120" y1="40" x2="120" y2="490" />
          <line x1="320" y1="24" x2="320" y2="490" />
          <line x1="520" y1="40" x2="520" y2="490" />
        </g>

        {/* Anillo rotatorio de precisión técnica */}
        <g className="animate-slow-spin" style={{ transformOrigin: '320px 278px' }}>
          <circle
            cx="320"
            cy="278"
            r="212"
            stroke="rgba(12,23,45,0.18)"
            strokeWidth="1.2"
            strokeDasharray="6 12"
          />
        </g>

        {/* Anillo circular protagonista del isotipo en #CE2745 */}
        <circle
          cx="320"
          cy="278"
          r="192"
          stroke="#CE2745"
          strokeWidth="3.2"
          className="animate-draw"
          style={{ '--dash-len': 1210 } as React.CSSProperties}
        />
        <circle
          cx="320"
          cy="278"
          r="192"
          stroke="#CE2745"
          strokeWidth="1.8"
          className="animate-pulse-ring"
          style={{ transformOrigin: '320px 278px' }}
        />

        {/* Línea base de cimentación */}
        <line x1="48" y1="450" x2="592" y2="450" stroke="#0C172D" strokeWidth="2.4" />
        <line x1="48" y1="456" x2="592" y2="456" stroke="#CE2745" strokeWidth="1.4" opacity="0.85" />

        {/* Grúa torre animada en modo claro */}
        <g stroke="rgba(12,23,45,0.48)" strokeWidth="1.6">
          <line x1="112" y1="450" x2="112" y2="118" />
          <line x1="126" y1="450" x2="126" y2="118" />
          <path d="M112 430 L126 410 L112 390 L126 370 L112 350 L126 330 L112 310 L126 290 L112 270 L126 250 L112 230 L126 210 L112 190 L126 170 L112 150 L126 130" />
          <line x1="68" y1="128" x2="290" y2="128" stroke="#0C172D" strokeWidth="2.2" />
          <line x1="68" y1="118" x2="119" y2="96" stroke="#CE2745" strokeWidth="1.6" />
          <line x1="290" y1="128" x2="119" y2="96" stroke="#CE2745" strokeWidth="1.6" />
          <rect x="64" y="128" width="22" height="12" fill="#FFFFFF" stroke="#0C172D" />
        </g>

        {/* Carro y gancho móvil */}
        <g className="animate-crane-trolley">
          <rect x="196" y="128" width="14" height="6" fill="#CE2745" />
          <line x1="203" y1="134" x2="203" y2="190" stroke="#CE2745" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="192" y="190" width="22" height="10" fill="#CE2745" />
        </g>

        {/* Torre 1 (Izquierda baja) */}
        <g className="animate-draw" style={{ '--dash-len': 560 } as React.CSSProperties}>
          <path d="M168 450 L168 308 L224 272 L224 450" fill="#FFFFFF" stroke="#0C172D" strokeWidth="2.8" />
          <line x1="186" y1="297" x2="186" y2="450" stroke="rgba(12,23,45,0.28)" strokeWidth="1.6" />
          <line x1="200" y1="288" x2="200" y2="450" stroke="#0C172D" strokeWidth="1.8" opacity="0.55" />
          <line x1="212" y1="280" x2="212" y2="450" stroke="#0C172D" strokeWidth="1.8" opacity="0.55" />
        </g>

        {/* Torre 2 (Izquierda media con remate triangular) */}
        <g className="animate-draw" style={{ '--dash-len': 720 } as React.CSSProperties}>
          <path d="M214 450 L214 218 L254 182 L294 218 L294 450" fill="#EEF2F7" stroke="#0C172D" strokeWidth="3.2" />
          {[240, 266, 292, 318, 344, 370, 396, 422].map((y) => (
            <line key={y} x1="226" y1={y} x2="282" y2={y} stroke="rgba(12,23,45,0.2)" strokeWidth="1.4" />
          ))}
        </g>

        {/* Torre 3 (Central protagonista — espejo del isotipo oficial) */}
        <g className="animate-draw" style={{ '--dash-len': 980 } as React.CSSProperties}>
          <path d="M294 450 L294 114 L334 74 L374 114 L374 450" fill="#FFFFFF" stroke="#0C172D" strokeWidth="4" />
          <path d="M312 450 L312 126 L334 104 L356 126 L356 450" stroke="#CE2745" strokeWidth="2.2" />
          {[150, 180, 210, 240, 270, 300, 330, 360, 390, 420].map((y) => (
            <line key={y} x1="316" y1={y} x2="352" y2={y} stroke="rgba(12,23,45,0.16)" strokeWidth="1.4" />
          ))}
          <line x1="334" y1="74" x2="334" y2="42" stroke="#CE2745" strokeWidth="2.4" />
          <circle cx="334" cy="42" r="4" fill="#CE2745" />
        </g>

        {/* Torre 4 (Derecha con celosía vertical del isotipo) */}
        <g className="animate-draw" style={{ '--dash-len': 820 } as React.CSSProperties}>
          <path d="M362 450 L362 186 L402 154 L442 186 L442 450" fill="#EEF2F7" stroke="#0C172D" strokeWidth="3.2" />
          {[374, 386, 398, 410, 422, 434].map((x) => (
            <line
              key={x}
              x1={x}
              y1="184"
              x2={x}
              y2="450"
              stroke={x === 398 ? '#CE2745' : '#0C172D'}
              strokeWidth="1.9"
              opacity={x === 398 ? 0.95 : 0.6}
            />
          ))}
        </g>

        {/* Torre 5 (Anexo derecho) */}
        <g className="animate-draw" style={{ '--dash-len': 460 } as React.CSSProperties}>
          <path d="M442 260 L476 286 L476 376 L508 400 L508 450" fill="#FFFFFF" stroke="#0C172D" strokeWidth="2.6" />
          <line x1="460" y1="274" x2="460" y2="450" stroke="rgba(12,23,45,0.22)" strokeWidth="1.4" />
        </g>

        {/* Cotas técnicas */}
        <g fill="#526078" fontFamily="JetBrains Mono, monospace" fontSize="10.5">
          <text x="52" y="84">+108.00 m</text>
          <text x="52" y="264">+54.00 m</text>
          <text x="52" y="444">±0.00 NPT</text>
          <text x="520" y="444" textAnchor="end">EJE A — F</text>
        </g>
        <g stroke="#CE2745" strokeWidth="1.6">
          <line x1="548" y1="74" x2="548" y2="450" />
          <line x1="540" y1="74" x2="556" y2="74" />
          <line x1="540" y1="450" x2="556" y2="450" />
        </g>
      </svg>

      {/* Leyenda arquitectónica inferior */}
      <div className="absolute left-5 bottom-4 z-20 flex items-center gap-3 text-[11px] font-mono tracking-wide text-[#526078]">
        <span>Escala técnica</span>
        <span aria-hidden="true">·</span>
        <span>Ingeniería y Construcción</span>
      </div>
    </div>
  );
};

/**
 * Ilustraciones vectoriales estilo plano arquitectónico en tonos claros para las 6 especialidades.
 */
export const SpecialtyDiagram: React.FC<{ id: SpecialtyId; inverted?: boolean }> = ({
  id,
  inverted = false,
}) => {
  const strokeMain = inverted ? '#FFFFFF' : '#0C172D';
  const strokeMuted = inverted ? 'rgba(255,255,255,0.28)' : 'rgba(12,23,45,0.2)';
  const accent = '#CE2745';
  const fillSoft = inverted ? 'rgba(255,255,255,0.06)' : 'rgba(12,23,45,0.04)';

  return (
    <svg
      viewBox="0 0 320 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <g stroke={strokeMuted} strokeWidth="0.7" opacity="0.55">
        {[40, 80, 120, 160, 200, 240, 280].map((x) => (
          <line key={x} x1={x} y1="12" x2={x} y2="144" />
        ))}
        {[38, 76, 114].map((y) => (
          <line key={y} x1="16" y1={y} x2="304" y2={y} />
        ))}
      </g>

      {id === 'saneamiento' && (
        <g>
          <rect x="44" y="42" width="52" height="34" fill={fillSoft} stroke={strokeMain} strokeWidth="2.2" />
          <line x1="54" y1="76" x2="48" y2="128" stroke={strokeMain} strokeWidth="2.2" />
          <line x1="86" y1="76" x2="92" y2="128" stroke={strokeMain} strokeWidth="2.2" />
          <line x1="50" y1="102" x2="90" y2="102" stroke={strokeMuted} strokeWidth="1.6" />
          <path d="M96 64 L132 64 L132 108 L178 108" stroke={accent} strokeWidth="2.6" className="blueprint-accent" />
          <ellipse cx="218" cy="100" rx="44" ry="12" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <path d="M174 100 L174 124 C174 131 262 131 262 124 L262 100" stroke={strokeMain} strokeWidth="2" />
          <line x1="218" y1="74" x2="218" y2="102" stroke={accent} strokeWidth="2" />
          <path d="M262 114 L294 114" stroke={accent} strokeWidth="2.4" />
          <path d="M186 100 Q202 93 218 100 T250 100" stroke={accent} strokeWidth="1.5" />
          <line x1="24" y1="128" x2="296" y2="128" stroke={strokeMain} strokeWidth="1.8" />
        </g>
      )}

      {id === 'salud' && (
        <g>
          <rect x="46" y="64" width="76" height="64" fill={fillSoft} stroke={strokeMain} strokeWidth="2.2" />
          <rect x="122" y="34" width="96" height="94" fill={fillSoft} stroke={strokeMain} strokeWidth="2.6" />
          <rect x="218" y="76" width="58" height="52" fill={fillSoft} stroke={strokeMain} strokeWidth="2.2" />
          <g className="blueprint-accent">
            <rect x="163" y="48" width="14" height="36" fill={accent} />
            <rect x="152" y="59" width="36" height="14" fill={accent} />
          </g>
          {[62, 82, 102].map((x) => (
            <rect key={x} x={x} y="80" width="12" height="16" stroke={strokeMuted} strokeWidth="1.4" />
          ))}
          {[140, 164, 188].map((x) => (
            <rect key={x} x={x} y="100" width="14" height="18" stroke={strokeMuted} strokeWidth="1.4" />
          ))}
          <path d="M250 64 C250 44 274 42 276 42 C276 62 258 70 250 64 Z" stroke={accent} strokeWidth="1.8" fill="none" />
          <line x1="24" y1="128" x2="296" y2="128" stroke={strokeMain} strokeWidth="1.8" />
        </g>
      )}

      {id === 'urbano' && (
        <g>
          <polygon points="160,26 276,78 160,130 44,78" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <line x1="102" y1="52" x2="218" y2="104" stroke={strokeMuted} strokeWidth="1.8" />
          <line x1="218" y1="52" x2="102" y2="104" stroke={strokeMuted} strokeWidth="1.8" />
          <g className="blueprint-accent">
            <polygon points="160,44 196,60 160,76 124,60" fill={accent} opacity="0.18" stroke={accent} strokeWidth="1.8" />
            <path d="M124 60 L124 72 L160 88 L196 72 L196 60" stroke={accent} strokeWidth="1.8" fill="none" />
          </g>
          <path d="M88 76 L112 66 L132 76 L108 86 Z" stroke={strokeMain} strokeWidth="1.8" fill={fillSoft} />
          <path d="M192 78 L218 66 L242 78 L216 90 Z" stroke={strokeMain} strokeWidth="1.8" fill={fillSoft} />
          <ellipse cx="160" cy="103" rx="22" ry="9" stroke={accent} strokeWidth="1.8" />
        </g>
      )}

      {id === 'edificaciones' && (
        <g>
          <path d="M74 128 L74 74 L108 54 L108 128" fill={fillSoft} stroke={strokeMain} strokeWidth="2.2" />
          <g className="blueprint-accent">
            <path d="M122 128 L122 38 L156 18 L190 38 L190 128" fill={fillSoft} stroke={strokeMain} strokeWidth="2.6" />
            <path d="M138 128 L138 48 L156 36 L174 48 L174 128" stroke={accent} strokeWidth="1.9" />
          </g>
          <path d="M190 128 L190 60 L228 42 L248 56 L248 128" fill={fillSoft} stroke={strokeMain} strokeWidth="2.2" />
          {[204, 216, 228, 238].map((x) => (
            <line key={x} x1={x} y1="54" x2={x} y2="128" stroke={strokeMuted} strokeWidth="1.4" />
          ))}
          <line x1="30" y1="128" x2="290" y2="128" stroke={strokeMain} strokeWidth="2" />
        </g>
      )}

      {id === 'viales' && (
        <g>
          <line x1="22" y1="104" x2="298" y2="104" stroke={strokeMain} strokeWidth="3.6" />
          <line x1="22" y1="112" x2="298" y2="112" stroke={strokeMuted} strokeWidth="1.4" strokeDasharray="10 6" />
          <g className="blueprint-accent">
            <path d="M110 132 L110 34 L120 34 L120 132" stroke={strokeMain} strokeWidth="2.4" fill={fillSoft} />
            <path d="M200 132 L200 34 L210 34 L210 132" stroke={strokeMain} strokeWidth="2.4" fill={fillSoft} />
            <line x1="115" y1="40" x2="46" y2="104" stroke={accent} strokeWidth="1.5" />
            <line x1="115" y1="52" x2="68" y2="104" stroke={accent} strokeWidth="1.5" />
            <line x1="115" y1="40" x2="156" y2="104" stroke={accent} strokeWidth="1.5" />
            <line x1="205" y1="40" x2="164" y2="104" stroke={accent} strokeWidth="1.5" />
            <line x1="205" y1="52" x2="252" y2="104" stroke={accent} strokeWidth="1.5" />
            <line x1="205" y1="40" x2="274" y2="104" stroke={accent} strokeWidth="1.5" />
          </g>
          <line x1="24" y1="132" x2="296" y2="132" stroke={strokeMuted} strokeWidth="1.6" />
        </g>
      )}

      {id === 'hidraulica' && (
        <g>
          <path d="M40 128 L40 62 L84 62 L116 128 Z" fill={fillSoft} stroke={strokeMain} strokeWidth="2.4" />
          <path d="M20 74 Q30 69 40 74" stroke={accent} strokeWidth="2" />
          <path d="M20 90 Q30 85 40 90" stroke={strokeMuted} strokeWidth="1.6" />
          <g className="blueprint-accent">
            <path d="M84 66 C112 72 126 112 164 114 L294 114" stroke={accent} strokeWidth="2.6" fill="none" />
            <path d="M132 104 L294 104" stroke={strokeMuted} strokeWidth="1.2" strokeDasharray="6 6" />
          </g>
          <path d="M168 128 L178 106 L276 106 L286 128" stroke={strokeMain} strokeWidth="2" fill="none" />
          <line x1="22" y1="128" x2="298" y2="128" stroke={strokeMain} strokeWidth="2" />
        </g>
      )}
    </svg>
  );
};

/**
 * Plano técnico CAD interactivo para el panel de Metodología (4 fases x 3 entregables).
 * Muestra el lado técnico de cada etapa y resalta en carmesí (#CE2745) la zona
 * correspondiente al entregable seleccionado.
 */
export const MethodologyDiagram: React.FC<{ stepIndex: number; activeOutput?: number }> = ({
  stepIndex,
  activeOutput = 0,
}) => {
  const is0 = activeOutput === 0;
  const is1 = activeOutput === 1;
  const is2 = activeOutput === 2;

  const sheetMeta = [
    { code: 'T-01', title: 'DIAGNÓSTICO, TOPOGRAFÍA Y RIESGOS', scale: 'ESC. 1:250' },
    { code: 'E-02', title: 'ESTRUCTURAS, GANTT Y EXPEDIENTE', scale: 'ESC. 1:100' },
    { code: 'C-03', title: 'ENSAYOS, SST Y CONTROL DE AVANCE', scale: 'ESC. 1:75' },
    { code: 'A-04', title: 'AS-BUILT, PRUEBAS Y LIQUIDACIÓN', scale: 'ESC. 1:100' },
  ][stepIndex] ?? { code: 'T-01', title: 'INGENIERÍA PROJECTS PERÚ', scale: 'ESC. 1:100' };

  const subCode = ['A', 'B', 'C'][activeOutput] ?? 'A';

  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Fondo de papel técnico y retícula CAD */}
      <rect x="0" y="0" width="480" height="320" fill="#FAFCFE" />
      <g stroke="rgba(12,23,45,0.06)" strokeWidth="0.7">
        {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((x) => (
          <line key={x} x1={x} y1="14" x2={x} y2="278" />
        ))}
        {[40, 80, 120, 160, 200, 240].map((y) => (
          <line key={y} x1="14" y1={y} x2="466" y2={y} />
        ))}
      </g>

      {/* Marco normativo de lámina */}
      <rect x="12" y="12" width="456" height="296" stroke="#0C172D" strokeWidth="1.4" />
      <rect x="16" y="16" width="448" height="262" stroke="rgba(12,23,45,0.22)" strokeWidth="0.8" />

      {/* Etiquetas de coordenadas en borde */}
      <g fill="#526078" fontFamily="JetBrains Mono, monospace" fontSize="8">
        <text x="26" y="29">N 9,586,240</text>
        <text x="454" y="29" textAnchor="end">REF. {sheetMeta.code}.{subCode}</text>
      </g>

      {/* ================= FASE 01: DIAGNÓSTICO Y CAMPO ================= */}
      {stepIndex === 0 && (
        <g>
          {/* Zona B: Curvas de nivel y poligonal topográfica */}
          <g opacity={is1 ? 1 : 0.48}>
            <path
              d="M28 190 Q118 118 228 148 T446 92"
              stroke={is1 ? '#CE2745' : '#0C172D'}
              strokeWidth={is1 ? 2.2 : 1.5}
              fill="none"
            />
            <path
              d="M28 210 Q124 140 232 168 T446 114"
              stroke={is1 ? '#CE2745' : 'rgba(12,23,45,0.45)'}
              strokeWidth="1"
              strokeDasharray="5 4"
            />
            <path
              d="M28 230 Q130 162 238 188 T446 138"
              stroke="rgba(12,23,45,0.32)"
              strokeWidth="0.9"
              strokeDasharray="3 4"
            />
            <text x="34" y="182" fill={is1 ? '#CE2745' : '#526078'} fontFamily="JetBrains Mono, monospace" fontSize="7.5">
              COTA 104.0
            </text>
            <text x="34" y="204" fill="#526078" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
              COTA 102.0
            </text>

            {/* Poligonal BM */}
            <line
              x1="118"
              y1="146"
              x2="246"
              y2="152"
              stroke={is1 ? '#CE2745' : '#0C172D'}
              strokeWidth={is1 ? 2 : 1.2}
            />
            <line
              x1="246"
              y1="152"
              x2="378"
              y2="108"
              stroke={is1 ? '#CE2745' : '#0C172D'}
              strokeWidth={is1 ? 2 : 1.2}
            />
            {[
              { x: 118, y: 146, lbl: 'BM-01 (+103.82)' },
              { x: 246, y: 152, lbl: 'BM-02 (+102.64)' },
              { x: 378, y: 108, lbl: 'BM-03 (+106.15)' },
            ].map((pt) => (
              <g key={pt.lbl}>
                <polygon
                  points={`${pt.x},${pt.y - 6} ${pt.x + 6},${pt.y + 4} ${pt.x - 6},${pt.y + 4}`}
                  fill={is1 ? '#CE2745' : '#0C172D'}
                />
                <circle cx={pt.x} cy={pt.y + 1} r="1.4" fill="#FFFFFF" />
                <text
                  x={pt.x}
                  y={pt.y - 11}
                  textAnchor="middle"
                  fill={is1 ? '#CE2745' : '#0C172D'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="7.8"
                  fontWeight="600"
                >
                  {pt.lbl}
                </text>
              </g>
            ))}

            {/* Rosa de los vientos / Norte */}
            <g transform="translate(426, 62)">
              <circle cx="0" cy="0" r="14" stroke={is1 ? '#CE2745' : '#0C172D'} strokeWidth="1" fill="#FFFFFF" />
              <polygon points="0,-10 3.5,2 0,0 -3.5,2" fill={is1 ? '#CE2745' : '#0C172D'} />
              <text x="0" y="10" textAnchor="middle" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700">
                N
              </text>
            </g>
          </g>

          {/* Zona A: Calicata geotécnica y acta técnica */}
          <g transform="translate(34, 48)" opacity={is0 ? 1 : 0.45}>
            <rect
              x="0"
              y="0"
              width="124"
              height="74"
              fill={is0 ? 'rgba(206,39,69,0.06)' : '#FFFFFF'}
              stroke={is0 ? '#CE2745' : '#0C172D'}
              strokeWidth={is0 ? 1.8 : 1.1}
            />
            <text x="8" y="13" fill={is0 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
              CALICATA C-1 / ACTA
            </text>
            <rect x="8" y="20" width="34" height="14" fill="rgba(12,23,45,0.12)" stroke="#0C172D" strokeWidth="0.7" />
            <rect x="8" y="34" width="34" height="15" fill="rgba(206,39,69,0.16)" stroke="#0C172D" strokeWidth="0.7" />
            <rect x="8" y="49" width="34" height="16" fill="rgba(12,23,45,0.24)" stroke="#0C172D" strokeWidth="0.7" />
            <g fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="6.7">
              <text x="48" y="29">0.0–0.6m Relleno</text>
              <text x="48" y="43">0.6–1.4m Limo CL</text>
              <text x="48" y="59">1.4–2.5m Grava GP</text>
            </g>
          </g>

          {/* Zona C: Delimitación de riesgo y talud */}
          <g transform="translate(274, 194)" opacity={is2 ? 1 : 0.45}>
            <rect
              x="0"
              y="0"
              width="174"
              height="68"
              fill={is2 ? 'rgba(206,39,69,0.08)' : '#FFFFFF'}
              stroke={is2 ? '#CE2745' : '#0C172D'}
              strokeWidth={is2 ? 1.8 : 1.1}
              strokeDasharray="6 3"
            />
            <text x="10" y="14" fill={is2 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
              ZONA DE RIESGO / RETIRO
            </text>
            <path d="M12 56 L58 56 L82 26 L158 26" stroke={is2 ? '#CE2745' : '#0C172D'} strokeWidth="1.8" />
            <line x1="58" y1="56" x2="58" y2="26" stroke="#526078" strokeDasharray="2 2" strokeWidth="0.9" />
            <text x="64" y="44" fill={is2 ? '#CE2745' : '#526078'} fontFamily="JetBrains Mono, monospace" fontSize="6.8">
              TALUD 1:1.5
            </text>
            <text x="86" y="46" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="6.8">
              Retiro min. 3.00 m
            </text>
            <circle cx="82" cy="26" r="4" fill="#CE2745" />
          </g>

          {/* Cota horizontal inferior */}
          <g stroke="#526078" strokeWidth="0.9">
            <line x1="40" y1="262" x2="250" y2="262" />
            <line x1="40" y1="256" x2="40" y2="268" />
            <line x1="250" y1="256" x2="250" y2="268" />
          </g>
          <text x="145" y="257" textAnchor="middle" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
            TRAMO EVALUADO: 68.40 m
          </text>
        </g>
      )}

      {/* ================= FASE 02: DISEÑO Y EXPEDIENTE ================= */}
      {stepIndex === 1 && (
        <g>
          {/* Zona A: Planta estructural con ejes */}
          <g transform="translate(34, 46)" opacity={is0 ? 1 : 0.45}>
            <rect
              x="0"
              y="0"
              width="216"
              height="146"
              fill={is0 ? 'rgba(206,39,69,0.04)' : '#FFFFFF'}
              stroke={is0 ? '#CE2745' : '#0C172D'}
              strokeWidth={is0 ? 1.8 : 1.2}
            />
            <text x="8" y="13" fill={is0 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
              PLANTA ESTRUCTURAL · EJES A–C
            </text>
            {/* Ejes y zapatas */}
            {[36, 108, 180].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="24" x2={x} y2="128" stroke="rgba(12,23,45,0.22)" strokeDasharray="4 3" />
                <circle cx={x} cy="134" r="7" fill="#FFFFFF" stroke={is0 ? '#CE2745' : '#0C172D'} strokeWidth="1" />
                <text x={x} y="137" textAnchor="middle" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="7">
                  {['A', 'B', 'C'][idx]}
                </text>
              </g>
            ))}
            {[42, 104].map((y) => (
              <line key={y} x1="20" y1={y} x2="198" y2={y} stroke="rgba(12,23,45,0.22)" strokeDasharray="4 3" />
            ))}
            {/* Muros y columnas */}
            <rect x="30" y="36" width="156" height="74" stroke="#0C172D" strokeWidth="2.2" fill="none" />
            <line x1="108" y1="36" x2="108" y2="110" stroke="#0C172D" strokeWidth="1.6" />
            {[36, 108, 180].map((x) =>
              [42, 104].map((y) => (
                <rect
                  key={`${x}-${y}`}
                  x={x - 6}
                  y={y - 6}
                  width="12"
                  height="12"
                  fill={is0 ? '#CE2745' : '#0C172D'}
                />
              ))
            )}
            <text x="72" y="30" textAnchor="middle" fill="#526078" fontFamily="JetBrains Mono, monospace" fontSize="7">
              5.40 m
            </text>
            <text x="144" y="30" textAnchor="middle" fill="#526078" fontFamily="JetBrains Mono, monospace" fontSize="7">
              5.40 m
            </text>
          </g>

          {/* Zona B: Cronograma Gantt y presupuesto */}
          <g transform="translate(268, 46)" opacity={is1 ? 1 : 0.45}>
            <rect
              x="0"
              y="0"
              width="178"
              height="146"
              fill={is1 ? 'rgba(206,39,69,0.05)' : '#FFFFFF'}
              stroke={is1 ? '#CE2745' : '#0C172D'}
              strokeWidth={is1 ? 1.8 : 1.2}
            />
            <text x="10" y="14" fill={is1 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
              CRONOGRAMA GANTT &amp; COSTOS
            </text>
            <text x="10" y="28" fill="#526078" fontFamily="JetBrains Mono, monospace" fontSize="6.5">
              M1      M2      M3      M4      M5
            </text>
            {[
              { y: 38, x: 10, w: 38, c: '#0C172D', lbl: '01 Prelim.' },
              { y: 58, x: 34, w: 54, c: '#CE2745', lbl: '02 Estruct.' },
              { y: 78, x: 66, w: 52, c: '#0C172D', lbl: '03 Arquit.' },
              { y: 98, x: 96, w: 46, c: '#CE2745', lbl: '04 Instal.' },
              { y: 118, x: 124, w: 40, c: '#0C172D', lbl: '05 Cierre' },
            ].map((bar) => (
              <g key={bar.lbl}>
                <line x1="10" y1={bar.y + 6} x2="168" y2={bar.y + 6} stroke="rgba(12,23,45,0.08)" />
                <rect x={bar.x} y={bar.y} width={bar.w} height="10" fill={bar.c} />
                <text x={bar.x} y={bar.y - 2} fill="#526078" fontFamily="JetBrains Mono, monospace" fontSize="6">
                  {bar.lbl}
                </text>
              </g>
            ))}
          </g>

          {/* Zona C: Índice del expediente y aprobación */}
          <g transform="translate(34, 206)" opacity={is2 ? 1 : 0.45}>
            <rect
              x="0"
              y="0"
              width="412"
              height="60"
              fill={is2 ? 'rgba(206,39,69,0.06)' : '#FFFFFF'}
              stroke={is2 ? '#CE2745' : '#0C172D'}
              strokeWidth={is2 ? 1.8 : 1.1}
            />
            <text x="12" y="15" fill={is2 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
              ÍNDICE DE EXPEDIENTE TÉCNICO PARA APROBACIÓN
            </text>
            {[
              { x: 12, label: 'VOL. I', desc: 'Memoria Descriptiva' },
              { x: 114, label: 'VOL. II', desc: 'Cálculos y Metrados' },
              { x: 216, label: 'VOL. III', desc: 'Presupuesto & APU' },
              { x: 318, label: 'VOL. IV', desc: 'Planos Firmados' },
            ].map((v) => (
              <g key={v.label} transform={`translate(${v.x}, 24)`}>
                <rect x="0" y="0" width="88" height="26" fill="#FFFFFF" stroke={is2 ? '#CE2745' : '#DCE2EC'} strokeWidth="1" />
                <text x="6" y="11" fill={is2 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="6.8" fontWeight="700">
                  {v.label}
                </text>
                <text x="6" y="20" fill="#526078" fontFamily="JetBrains Mono, monospace" fontSize="6.2">
                  {v.desc}
                </text>
              </g>
            ))}
          </g>
        </g>
      )}

      {/* ================= FASE 03: EJECUCIÓN DE OBRA ================= */}
      {stepIndex === 2 && (
        <g>
          {/* Zona C: Sección estructural con avance por niveles */}
          <g transform="translate(34, 46)" opacity={is2 ? 1 : 0.45}>
            <rect
              x="0"
              y="0"
              width="216"
              height="218"
              fill="#FFFFFF"
              stroke={is2 ? '#CE2745' : '#0C172D'}
              strokeWidth={is2 ? 1.8 : 1.1}
            />
            <text x="10" y="14" fill={is2 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
              CORTE DE AVANCE / VALORIZACIÓN
            </text>
            {/* Base / niveles */}
            <rect x="26" y="160" width="164" height="34" fill="#0C172D" />
            <text x="108" y="180" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7.2">
              CIMENTACIÓN · 100%
            </text>
            <rect x="38" y="122" width="140" height="36" fill="rgba(12,23,45,0.14)" stroke="#0C172D" strokeWidth="1.4" />
            <text x="108" y="143" textAnchor="middle" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="7.2">
              NIVEL 1 · 85%
            </text>
            <rect
              x="52"
              y="84"
              width="112"
              height="36"
              fill="rgba(206,39,69,0.12)"
              stroke={is2 ? '#CE2745' : '#0C172D'}
              strokeWidth="1.4"
              strokeDasharray="5 3"
            />
            <text x="108" y="105" textAnchor="middle" fill="#CE2745" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fontWeight="600">
              NIVEL 2 · 45%
            </text>
            {/* Grúa */}
            <line x1="20" y1="194" x2="20" y2="38" stroke="#0C172D" strokeWidth="1.6" />
            <line x1="16" y1="42" x2="150" y2="42" stroke="#CE2745" strokeWidth="2" />
            <line x1="112" y1="42" x2="112" y2="74" stroke="#CE2745" strokeDasharray="3 2" />
            <text x="26" y="208" fill="#526078" fontFamily="JetBrains Mono, monospace" fontSize="6.6">
              NPT ±0.00 · f&apos;c=210 kg/cm²
            </text>
          </g>

          {/* Zona A: Curva de laboratorio / probetas */}
          <g transform="translate(268, 46)" opacity={is0 ? 1 : 0.45}>
            <rect
              x="0"
              y="0"
              width="178"
              height="104"
              fill={is0 ? 'rgba(206,39,69,0.05)' : '#FFFFFF'}
              stroke={is0 ? '#CE2745' : '#0C172D'}
              strokeWidth={is0 ? 1.8 : 1.1}
            />
            <text x="10" y="14" fill={is0 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
              ENSAYO PROBETAS f&apos;c
            </text>
            <line x1="24" y1="82" x2="162" y2="82" stroke="#0C172D" strokeWidth="1" />
            <line x1="24" y1="26" x2="24" y2="82" stroke="#0C172D" strokeWidth="1" />
            <path d="M24 80 Q60 40 108 38 T160 32" stroke={is0 ? '#CE2745' : '#0C172D'} strokeWidth="2" fill="none" />
            {[
              { x: 60, y: 50, l: '7d' },
              { x: 108, y: 38, l: '14d' },
              { x: 154, y: 33, l: '28d' },
            ].map((p) => (
              <g key={p.l}>
                <circle cx={p.x} cy={p.y} r="3" fill="#CE2745" />
                <text x={p.x} y={p.y + 42} textAnchor="middle" fill="#526078" fontFamily="JetBrains Mono, monospace" fontSize="6.5">
                  {p.l}
                </text>
              </g>
            ))}
            <text x="158" y="25" textAnchor="end" fill="#CE2745" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700">
              SLUMP 4&quot; OK
            </text>
          </g>

          {/* Zona B: Perímetro SST y radio de izaje */}
          <g transform="translate(268, 162)" opacity={is1 ? 1 : 0.45}>
            <rect
              x="0"
              y="0"
              width="178"
              height="102"
              fill={is1 ? 'rgba(206,39,69,0.06)' : '#FFFFFF'}
              stroke={is1 ? '#CE2745' : '#0C172D'}
              strokeWidth={is1 ? 1.8 : 1.1}
            />
            <text x="10" y="14" fill={is1 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
              PLAN SST / RADIO IZAJE
            </text>
            <circle
              cx="66"
              cy="58"
              r="30"
              fill={is1 ? 'rgba(206,39,69,0.1)' : 'rgba(12,23,45,0.05)'}
              stroke={is1 ? '#CE2745' : '#0C172D'}
              strokeDasharray="4 3"
              strokeWidth="1.4"
            />
            <circle cx="66" cy="58" r="5" fill="#0C172D" />
            <text x="110" y="42" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="6.8">
              • EPP obligatorio
            </text>
            <text x="110" y="56" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="6.8">
              • Cerco perimetral
            </text>
            <text x="110" y="70" fill={is1 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="6.8" fontWeight="600">
              • Ruta evacuación
            </text>
          </g>
        </g>
      )}

      {/* ================= FASE 04: ENTREGA Y CIERRE ================= */}
      {stepIndex === 3 && (
        <g>
          {/* Zona A: Elevación AS-BUILT verificada */}
          <g transform="translate(34, 46)" opacity={is0 ? 1 : 0.45}>
            <rect
              x="0"
              y="0"
              width="216"
              height="148"
              fill="#FFFFFF"
              stroke={is0 ? '#CE2745' : '#0C172D'}
              strokeWidth={is0 ? 1.8 : 1.1}
            />
            <text x="10" y="14" fill={is0 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
              ELEVACIÓN AS-BUILT VERIFICADA
            </text>
            <path d="M36 126 L36 66 L70 46 L104 66 L104 126" fill="rgba(12,23,45,0.05)" stroke="#0C172D" strokeWidth="1.6" />
            <path d="M92 126 L92 42 L126 24 L160 42 L160 126" fill="#FFFFFF" stroke="#0C172D" strokeWidth="2" />
            <path d="M160 126 L160 72 L188 58 L188 126" fill="rgba(12,23,45,0.05)" stroke="#0C172D" strokeWidth="1.6" />
            <circle cx="126" cy="78" r="16" fill={is0 ? '#CE2745' : '#0C172D'} />
            <path d="M119 78 L124 83 L134 72" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="22" y1="126" x2="198" y2="126" stroke="#0C172D" strokeWidth="1.8" />
          </g>

          {/* Zona B: Esquema de pruebas hidráulicas y eléctricas */}
          <g transform="translate(268, 46)" opacity={is1 ? 1 : 0.45}>
            <rect
              x="0"
              y="0"
              width="178"
              height="148"
              fill={is1 ? 'rgba(206,39,69,0.05)' : '#FFFFFF'}
              stroke={is1 ? '#CE2745' : '#0C172D'}
              strokeWidth={is1 ? 1.8 : 1.1}
            />
            <text x="10" y="14" fill={is1 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
              PROTOCOLO DE PRUEBAS MEP
            </text>
            {/* Bomba + tubería + manómetro */}
            <rect x="20" y="42" width="46" height="44" fill="#FFFFFF" stroke="#0C172D" strokeWidth="1.5" />
            <text x="43" y="67" textAnchor="middle" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="6.8" fontWeight="700">
              TABLERO
            </text>
            <line x1="66" y1="64" x2="94" y2="64" stroke={is1 ? '#CE2745' : '#0C172D'} strokeWidth="2" />
            <circle cx="108" cy="64" r="14" fill={is1 ? 'rgba(206,39,69,0.12)' : '#FFFFFF'} stroke={is1 ? '#CE2745' : '#0C172D'} strokeWidth="1.6" />
            <text x="108" y="66" textAnchor="middle" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700">
              B-01
            </text>
            <line x1="122" y1="64" x2="156" y2="64" stroke={is1 ? '#CE2745' : '#0C172D'} strokeWidth="2" />
            <circle cx="144" cy="40" r="11" fill="#FFFFFF" stroke="#0C172D" strokeWidth="1.2" />
            <text x="144" y="42" textAnchor="middle" fill="#CE2745" fontFamily="JetBrains Mono, monospace" fontSize="6" fontWeight="700">
              PSI
            </text>
            <line x1="144" y1="51" x2="144" y2="64" stroke="#0C172D" strokeWidth="1.1" />
            <text x="16" y="112" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="6.8">
              • Presión nominal: 60 PSI OK
            </text>
            <text x="16" y="128" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="6.8">
              • Aislamiento eléc.: CONFORME
            </text>
          </g>

          {/* Zona C: Liquidación y garantía */}
          <g transform="translate(34, 206)" opacity={is2 ? 1 : 0.45}>
            <rect
              x="0"
              y="0"
              width="412"
              height="60"
              fill={is2 ? 'rgba(206,39,69,0.06)' : '#FFFFFF'}
              stroke={is2 ? '#CE2745' : '#0C172D'}
              strokeWidth={is2 ? 1.8 : 1.1}
            />
            <text x="12" y="15" fill={is2 ? '#CE2745' : '#0C172D'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
              ACTA DE RECEPCIÓN, LIQUIDACIÓN Y GARANTÍAS
            </text>
            {[
              { x: 14, label: '01', desc: 'Acta de recepción' },
              { x: 148, label: '02', desc: 'Liquidación final' },
              { x: 282, label: '03', desc: 'Soporte y garantía' },
            ].map((item) => (
              <g key={item.label} transform={`translate(${item.x}, 25)`}>
                <circle cx="9" cy="11" r="9" fill={is2 ? '#CE2745' : '#0C172D'} />
                <text x="9" y="14" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">
                  {item.label}
                </text>
                <text x="24" y="14" fill="#0C172D" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
                  {item.desc}
                </text>
              </g>
            ))}
          </g>
        </g>
      )}

      {/* Membrete técnico / Cajetín oficial */}
      <g>
        <rect x="12" y="278" width="456" height="30" fill="#0C172D" />
        <line x1="118" y1="278" x2="118" y2="308" stroke="rgba(255,255,255,0.22)" />
        <line x1="364" y1="278" x2="364" y2="308" stroke="rgba(255,255,255,0.22)" />
        <text x="24" y="297" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
          PROJECTS PERÚ
        </text>
        <text x="128" y="291" fill="rgba(255,255,255,0.65)" fontFamily="JetBrains Mono, monospace" fontSize="6.5">
          PLANO TÉCNICO · {sheetMeta.scale}
        </text>
        <text x="128" y="302" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600">
          {sheetMeta.title}
        </text>
        <rect x="378" y="285" width="76" height="16" fill="#CE2745" />
        <text x="416" y="296" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
          {sheetMeta.code}.{subCode}
        </text>
      </g>
    </svg>
  );
};
