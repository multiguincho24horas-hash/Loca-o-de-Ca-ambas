import React from 'react';
import { getPrimaryHeroPhoto } from '../config/galleryConfig';
import { SITE_STATUS } from '../config/siteConfig';
import { WhatsAppButton } from './WhatsAppButton';

export function HeroSection() {
  const heroPhoto = getPrimaryHeroPhoto();

  return (
    <section
      aria-label="Apresentação do serviço de locação de caçambas"
      className="relative bg-[#151515] text-white overflow-hidden"
    >
      {/* Fotografia principal em destaque */}
      <div className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[620px] flex items-center">
        <img
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          width={heroPhoto.width}
          height={heroPhoto.height}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Degradê escuro medido para alto contraste (>= 4.5:1) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#151515]/92 via-[#151515]/75 to-[#151515]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#151515]/85 via-transparent to-[#151515]/30"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl">
            <div className="w-16 h-1.5 bg-[#FFC400] mb-5 rounded-full" aria-hidden="true" />

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08] text-white [text-wrap:balance]">
              ALUGUEL DE CAÇAMBAS PARA ENTULHO
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-xl text-white/90 leading-relaxed max-w-xl">
              Caçambas para obras, reformas e construção. Solicite seu orçamento pelo WhatsApp!
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <WhatsAppButton
                label="ALUGAR CAÇAMBA AGORA"
                origin="hero"
                size="lg"
                message="Olá! Vi o site de locação de caçambas e gostaria de solicitar um orçamento."
              />
            </div>

            {SITE_STATUS.isPrePublication && SITE_STATUS.showIllustrativeLabelsInPreview && heroPhoto.isIllustrativePreview && (
              <p className="mt-5 text-xs text-white/70">
                Imagem ilustrativa de prévia — substituir por fotografia própria da empresa.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Faixa inferior de transição em amarelo industrial */}
      <div className="h-1.5 w-full bg-[#FFC400]" aria-hidden="true" />
    </section>
  );
}
