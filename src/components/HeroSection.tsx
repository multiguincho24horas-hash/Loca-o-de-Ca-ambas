import React from 'react';
import { ArrowDownRight, Calendar, Camera, Hammer, MessageCircle } from 'lucide-react';
import { getPrimaryHeroPhoto } from '../config/galleryConfig';
import { SITE_STATUS } from '../config/siteConfig';
import { WhatsAppButton } from './WhatsAppButton';
import { useSite } from '../context/SiteContext';
import { trackWhatsAppClick } from '../utils/analytics';

export function HeroSection() {
  const heroPhoto = getPrimaryHeroPhoto();
  const { hasWhatsAppConfigured, getWhatsAppHref, handleWhatsAppIntent } = useSite();

  const quickWhatsAppMessage =
    'Olá! Vi o site de locação de caçambas e gostaria de solicitar um orçamento rápido.';
  const quickHref = getWhatsAppHref(quickWhatsAppMessage);

  const scrollToSection = (hash: string) => {
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Apresentação do serviço de locação de caçambas"
      className="relative bg-[#151515] text-white overflow-hidden"
    >
      {/* Fotografia principal em destaque */}
      <div className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
        <img
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          width={heroPhoto.width}
          height={heroPhoto.height}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[center_68%]"
        />

        {/* Degradê escuro medido para alto contraste (>= 4.5:1) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#151515]/95 via-[#151515]/80 to-[#151515]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#151515]/90 via-transparent to-[#151515]/35"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="max-w-2xl">
            <div className="w-16 h-1.5 bg-[#FFC400] mb-5 rounded-full" aria-hidden="true" />

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08] text-white [text-wrap:balance]">
              ALUGUEL DE CAÇAMBAS PARA ENTULHO
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-xl text-white/90 leading-relaxed max-w-xl">
              Caçambas para obras, reformas e construção. Solicite seu orçamento pelo WhatsApp!
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <WhatsAppButton
                label="ALUGAR CAÇAMBA AGORA"
                origin="hero"
                size="lg"
                message="Olá! Vi o site de locação de caçambas e gostaria de solicitar um orçamento."
              />
              <a
                href="#periodos"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#periodos');
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[54px] px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Ver períodos (1 dia a mensal)</span>
                <ArrowDownRight className="w-4 h-4 text-[#FFC400]" aria-hidden="true" />
              </a>
            </div>

            {SITE_STATUS.isPrePublication &&
              SITE_STATUS.showIllustrativeLabelsInPreview &&
              heroPhoto.isIllustrativePreview && (
                <p className="mt-5 text-xs text-white/70">
                  Imagem ilustrativa de prévia — substituir por fotografia própria da empresa.
                </p>
              )}
          </div>
        </div>
      </div>

      {/* Faixa rápida de conversão e atalhos (4 colunas abaixo do Hero) */}
      <div className="bg-[#151515] border-t-2 border-[#FFC400] border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {hasWhatsAppConfigured && quickHref ? (
            <a
              href={quickHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('hero', 'Atalho Orçamento Direto')}
              className="flex items-center gap-3 px-4 sm:px-6 py-4 hover:bg-[#292929] transition-colors text-left"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-white truncate">Orçamento Direto</p>
                <p className="text-[11px] sm:text-xs text-white/65 truncate">
                  Atendimento pelo WhatsApp
                </p>
              </div>
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                handleWhatsAppIntent('hero', quickWhatsAppMessage, 'Atalho Orçamento Direto')
              }
              className="flex items-center gap-3 px-4 sm:px-6 py-4 hover:bg-[#292929] transition-colors text-left cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-white truncate">Orçamento Direto</p>
                <p className="text-[11px] sm:text-xs text-white/65 truncate">
                  Atendimento pelo WhatsApp
                </p>
              </div>
            </button>
          )}

          <button
            type="button"
            onClick={() => scrollToSection('#periodos')}
            className="flex items-center gap-3 px-4 sm:px-6 py-4 hover:bg-[#292929] transition-colors text-left cursor-pointer"
          >
            <Calendar className="w-5 h-5 text-[#FFC400] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-white truncate">
                1, 3, 7, 15 dias e Mensal
              </p>
              <p className="text-[11px] sm:text-xs text-white/65 truncate">
                Consulte prazos e opções
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('#galeria')}
            className="flex items-center gap-3 px-4 sm:px-6 py-4 hover:bg-[#292929] transition-colors text-left cursor-pointer"
          >
            <Camera className="w-5 h-5 text-[#FFC400] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-white truncate">
                Galeria de Equipamentos
              </p>
              <p className="text-[11px] sm:text-xs text-white/65 truncate">
                Veja fotos das caçambas
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('#servicos')}
            className="flex items-center gap-3 px-4 sm:px-6 py-4 hover:bg-[#292929] transition-colors text-left cursor-pointer"
          >
            <Hammer className="w-5 h-5 text-[#FFC400] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-white truncate">
                Obra, Reforma e Entulho
              </p>
              <p className="text-[11px] sm:text-xs text-white/65 truncate">
                Escolha o uso ideal
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
