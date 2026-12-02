import React from 'react';
import { COMPANY_INFO } from '../config/siteConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

/**
 * Marca visual da LOCA CAÇAMBAS: ícone vetorial de caçamba industrial + nome ao lado em linha única.
 */
export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const isDarkSurface = variant === 'dark';
  const iconBoxSize = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10 sm:w-11 sm:h-11';
  const textSize = size === 'sm' ? 'text-base sm:text-lg' : 'text-lg sm:text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {/* Emblema geométrico de caçamba trapezoidal */}
      <span
        className={`${iconBoxSize} rounded-lg flex items-center justify-center shrink-0 shadow-xs ${
          isDarkSurface ? 'bg-[#FFC400] text-[#151515]' : 'bg-[#151515] text-[#FFC400]'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 sm:w-7 sm:h-7"
        >
          {/* Borda superior reforçada da caçamba */}
          <rect x="4" y="10" width="28" height="3" rx="1" fill="currentColor" />
          {/* Corpo trapezoidal da caçamba */}
          <path
            d="M6.5 14H29.5L26.5 26H9.5L6.5 14Z"
            fill="currentColor"
          />
          {/* Nervuras laterais estruturais (contraste negativo) */}
          <path
            d="M13 16.5L14 23.5M18 16.5V23.5M23 16.5L22 23.5"
            stroke={isDarkSurface ? '#151515' : '#FFC400'}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Pinos de içamento */}
          <circle cx="8" cy="18" r="1.4" fill={isDarkSurface ? '#151515' : '#FFC400'} />
          <circle cx="28" cy="18" r="1.4" fill={isDarkSurface ? '#151515' : '#FFC400'} />
          {/* Base de apoio */}
          <rect
            x="10.5"
            y="27"
            width="15"
            height="2"
            rx="1"
            fill={isDarkSurface ? '#151515' : '#FFFFFF'}
            opacity="0.9"
          />
        </svg>
      </span>

      {/* Nome da marca ao lado do ícone */}
      <span
        className={`font-display ${textSize} font-extrabold tracking-tight leading-none ${
          isDarkSurface ? 'text-white' : 'text-[#151515]'
        }`}
      >
        LOCA <span className={isDarkSurface ? 'text-[#FFC400]' : 'text-[#151515]'}>CAÇAMBAS</span>
      </span>
      <span className="sr-only">{COMPANY_INFO.brandName}</span>
    </span>
  );
}
