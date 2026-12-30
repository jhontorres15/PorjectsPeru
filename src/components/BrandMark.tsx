import React from 'react';

export type BrandVariant = 'light' | 'dark' | 'crimson' | 'mono-white';

interface BrandMarkProps {
  variant?: BrandVariant;
  className?: string;
  animated?: boolean;
  title?: string;
}

/**
 * Recreación vectorial fiel del isotipo oficial de Projects Perú
 * basado en el manual de marca (Pág. 2 y 6: anillo #CE2745 + torres geométricas #0C172D).
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'light',
  className = 'w-10 h-10',
  animated = false,
  title = 'Projects Perú',
}) => {
  const palette = {
    light: { ring: '#CE2745', tower: '#0C172D' },
    dark: { ring: '#CE2745', tower: '#FFFFFF' },
    crimson: { ring: '#0C172D', tower: '#0C172D' },
    'mono-white': { ring: '#FFFFFF', tower: '#FFFFFF' },
  }[variant];

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      {/* Anillo circular exterior abierto en la cúspide de la torre central */}
      <path
        d="M 101 31 C 59 31 28 63 28 106 C 28 148 61 180 103 180 C 145 180 177 148 177 106 C 177 77 161 52 135 40"
        stroke={palette.ring}
        strokeWidth="6.2"
        strokeLinecap="round"
        className={animated ? 'animate-draw' : undefined}
        style={animated ? ({ '--dash-len': 440 } as React.CSSProperties) : undefined}
      />
      <path
        d="M 134 40 C 154 51 171 75 171 104 C 171 143 141 173 102 173 C 63 173 34 144 34 106 C 34 69 61 39 97 32"
        stroke={palette.ring}
        strokeWidth="1.6"
        opacity="0.45"
      />

      {/* Torre izquierda baja con corte diagonal y franjas verticales */}
      <g
        className={animated ? 'animate-draw' : undefined}
        style={animated ? ({ '--dash-len': 320 } as React.CSSProperties) : undefined}
      >
        <path
          d="M 60 148 L 60 95 L 78 82 L 78 156"
          stroke={palette.tower}
          strokeWidth="3.8"
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
        <line x1="70" y1="88" x2="70" y2="154" stroke={palette.tower} strokeWidth="2.4" />
        <line x1="74" y1="85" x2="74" y2="155" stroke={palette.tower} strokeWidth="2.4" />
      </g>

      {/* Torre izquierda media con techo en punta */}
      <g
        className={animated ? 'animate-draw' : undefined}
        style={animated ? ({ '--dash-len': 360 } as React.CSSProperties) : undefined}
      >
        <path
          d="M 73 102 L 73 61 L 87 48 L 101 61 L 101 159"
          stroke={palette.tower}
          strokeWidth="4.2"
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
      </g>

      {/* Torre central principal (más alta) */}
      <g
        className={animated ? 'animate-draw' : undefined}
        style={animated ? ({ '--dash-len': 420 } as React.CSSProperties) : undefined}
      >
        <path
          d="M 103 161 L 103 33 L 117 19 L 131 33 L 131 154 L 116 159"
          stroke={palette.tower}
          strokeWidth="4.8"
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
      </g>

      {/* Torre derecha con textura de celosía vertical */}
      <g
        className={animated ? 'animate-draw' : undefined}
        style={animated ? ({ '--dash-len': 380 } as React.CSSProperties) : undefined}
      >
        <path
          d="M 116 158 L 116 55 L 131 44 L 146 57 L 146 146"
          stroke={palette.tower}
          strokeWidth="4.2"
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
        <line x1="122" y1="51" x2="122" y2="156" stroke={palette.tower} strokeWidth="2.1" />
        <line x1="127" y1="47" x2="127" y2="154" stroke={palette.tower} strokeWidth="2.1" />
        <line x1="132" y1="47" x2="132" y2="152" stroke={palette.tower} strokeWidth="2.1" />
        <line x1="137" y1="51" x2="137" y2="149" stroke={palette.tower} strokeWidth="2.1" />
        <line x1="142" y1="54" x2="142" y2="147" stroke={palette.tower} strokeWidth="2.1" />
      </g>

      {/* Anexo lateral derecho */}
      <path
        d="M 146 66 L 154 73 L 154 111 L 164 120 L 164 142"
        stroke={palette.tower}
        strokeWidth="3.8"
        strokeLinejoin="miter"
        strokeLinecap="square"
        className={animated ? 'animate-draw' : undefined}
        style={animated ? ({ '--dash-len': 200 } as React.CSSProperties) : undefined}
      />
    </svg>
  );
};

interface BrandLockupProps {
  variant?: BrandVariant;
  className?: string;
  compact?: boolean;
}

export const BrandLockup: React.FC<BrandLockupProps> = ({
  variant = 'light',
  className = '',
  compact = false,
}) => {
  const textColor = {
    light: 'text-[#CE2745]',
    dark: 'text-[#FFFFFF]',
    crimson: 'text-[#0C172D]',
    'mono-white': 'text-white',
  }[variant];

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <BrandMark
        variant={variant}
        className={compact ? 'w-8 h-8 shrink-0' : 'w-9 h-9 shrink-0'}
      />
      <span
        className={`font-wordmark uppercase font-normal tracking-[0.02em] ${compact ? 'text-[12.5px] sm:text-[14px]' : 'text-[14px] sm:text-[16px]'} leading-none ${textColor}`}
      >
        Projects Perú
      </span>
    </span>
  );
};
