import React from 'react';
import { WhatsAppButton } from './WhatsAppButton';

export function FinalCtaSection() {
  return (
    <section
      aria-label="Chamada final para orçamento"
      className="py-16 sm:py-20 bg-[#FFC400] text-[#151515]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#151515] [text-wrap:balance]">
          PRONTO PARA SOLICITAR SEU ORÇAMENTO DE CAÇAMBA?
        </h2>
        <p className="mt-3 text-base sm:text-lg text-[#151515]/85 max-w-2xl mx-auto">
          Fale pelo WhatsApp para consultar disponibilidade, tamanhos e períodos de locação para sua
          obra ou reforma.
        </p>
        <div className="mt-7 flex justify-center">
          <WhatsAppButton
            label="ALUGAR CAÇAMBA AGORA"
            origin="cta_final"
            size="lg"
            message="Olá! Vi o site de locação de caçambas e gostaria de solicitar um orçamento."
          />
        </div>
      </div>
    </section>
  );
}
