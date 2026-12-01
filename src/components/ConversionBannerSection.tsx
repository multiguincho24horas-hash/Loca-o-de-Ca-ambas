import React, { useState, useMemo } from 'react';
import { SECTION_IMAGES } from '../config/galleryConfig';
import { WhatsAppButton } from './WhatsAppButton';

const PURPOSE_OPTIONS = ['Obra', 'Reforma', 'Retirada de entulho'] as const;
const PERIOD_OPTIONS = [
  '1 dia',
  '3 dias',
  '7 dias',
  '15 dias',
  'Mensal (30 dias)',
  'Outro prazo',
] as const;

export function ConversionBannerSection() {
  const [purpose, setPurpose] = useState<(typeof PURPOSE_OPTIONS)[number]>('Reforma');
  const [period, setPeriod] = useState<(typeof PERIOD_OPTIONS)[number]>('7 dias');
  const [locationText, setLocationText] = useState('');

  const customMessage = useMemo(() => {
    const cleanLocation = locationText.trim();
    const locationPart = cleanLocation ? ` Local / Bairro: ${cleanLocation}.` : '';
    return `Olá! Gostaria de solicitar um orçamento de caçamba para ${purpose}, pelo período de ${period}.${locationPart}`;
  }, [purpose, period, locationText]);

  return (
    <section
      aria-label="Solicitação rápida de orçamento pelo WhatsApp"
      className="relative bg-[#151515] text-white overflow-hidden"
    >
      <img
        src={SECTION_IMAGES.conversionBanner.src}
        alt={SECTION_IMAGES.conversionBanner.alt}
        width={1600}
        height={900}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-[center_58%] opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#151515]/95 via-[#151515]/88 to-[#151515]/80"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna esquerda: Chamada direta */}
          <div className="lg:col-span-6">
            <div className="w-16 h-1.5 bg-[#FFC400] mb-5 rounded-full" aria-hidden="true" />
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              PRECISANDO DE UMA CAÇAMBA?
            </h2>
            <p className="mt-4 text-base sm:text-xl text-white/85 leading-relaxed max-w-xl">
              Solicite seu orçamento de forma simples pelo WhatsApp. Escolha a opção ao lado ou
              chame o atendimento agora mesmo.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                label="CHAMAR NO WHATSAPP AGORA"
                origin="cta_intermediario"
                size="lg"
                message="Olá! Estou precisando de uma caçamba e gostaria de solicitar um orçamento."
              />
            </div>
          </div>

          {/* Coluna direita: Montador rápido de pedido para WhatsApp */}
          <div className="lg:col-span-6">
            <div className="bg-[#292929]/95 border border-white/15 rounded-xl p-6 sm:p-7 shadow-2xl space-y-5">
              <div>
                <h3 className="font-display text-xl font-extrabold text-white">
                  Orçamento rápido no WhatsApp
                </h3>
                <p className="text-xs sm:text-sm text-white/70 mt-1">
                  Selecione o tipo de serviço e o prazo para enviar a mensagem pronta.
                </p>
              </div>

              {/* Finalidade */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-[#FFC400]">
                  1. Qual a finalidade?
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {PURPOSE_OPTIONS.map((opt) => {
                    const active = purpose === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPurpose(opt)}
                        className={`min-h-[42px] px-2.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                          active
                            ? 'bg-[#FFC400] text-[#151515]'
                            : 'bg-[#151515] text-white/85 hover:bg-black border border-white/10'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Período */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-[#FFC400]">
                  2. Por quanto tempo precisa?
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PERIOD_OPTIONS.map((opt) => {
                    const active = period === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPeriod(opt)}
                        className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                          active
                            ? 'bg-[#FFC400] text-[#151515]'
                            : 'bg-[#151515] text-white/85 hover:bg-black border border-white/10'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bairro / Cidade opcional */}
              <div className="space-y-1.5">
                <label
                  htmlFor="quick-quote-location"
                  className="block text-xs font-bold text-[#FFC400]"
                >
                  3. Bairro ou local da entrega (opcional)
                </label>
                <input
                  id="quick-quote-location"
                  type="text"
                  maxLength={80}
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
                  placeholder="Ex: Centro, bairro ou referência"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-[#151515] border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-[#FFC400]"
                />
              </div>

              <div className="pt-1">
                <WhatsAppButton
                  label="ENVIAR PEDIDO NO WHATSAPP"
                  origin="orcamento_rapido"
                  size="lg"
                  fullWidth
                  message={customMessage}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
