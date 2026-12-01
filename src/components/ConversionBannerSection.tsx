import React from 'react';
import { WhatsAppButton } from './WhatsAppButton';

export function ConversionBannerSection() {
  return (
    <section
      aria-label="Solicitação de orçamento pelo WhatsApp"
      className="relative bg-[#151515] text-white overflow-hidden"
    >
      <img
        src="/src/assets/images/cacamba_entulho_banner_1796099257342.jpg"
        alt="Caçamba metálica amarela em canteiro de obras ao entardecer"
        width={1600}
        height={900}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#151515]/95 via-[#151515]/80 to-[#151515]/65"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl">
          <div className="w-16 h-1.5 bg-[#FFC400] mb-5 rounded-full" aria-hidden="true" />
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
            PRECISANDO DE UMA CAÇAMBA?
          </h2>
          <p className="mt-4 text-base sm:text-xl text-white/85 leading-relaxed">
            Solicite seu orçamento de forma simples pelo WhatsApp.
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
      </div>
    </section>
  );
}
