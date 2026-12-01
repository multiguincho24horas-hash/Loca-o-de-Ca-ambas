import React from 'react';
import { Layers, MessageCircle, CalendarCheck } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';

const STEPS = [
  {
    number: '01.',
    title: 'ESCOLHA SUA CAÇAMBA',
    description: 'Consulte tamanhos e opções de locação.',
    icon: Layers,
  },
  {
    number: '02.',
    title: 'FALE NO WHATSAPP',
    description: 'Informe sua necessidade e solicite o orçamento.',
    icon: MessageCircle,
  },
  {
    number: '03.',
    title: 'COMBINE OS DETALHES',
    description: 'Confirme as condições, a entrega e a retirada com a empresa.',
    icon: CalendarCheck,
  },
];

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="py-16 sm:py-24 bg-[#F5F5F5] border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="w-12 h-1 bg-[#FFC400] mb-3 rounded-full" aria-hidden="true" />
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#151515] [text-wrap:balance]">
            COMO FUNCIONA
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-neutral-600">
            Solicitação direta em três etapas simples pelo WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-xl p-6 sm:p-7 border border-neutral-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-display text-3xl font-extrabold text-[#151515] tabular-nums">
                      {step.number}
                    </span>
                    <div className="w-11 h-11 rounded-lg bg-[#FFC400] text-[#151515] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#151515]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 mt-2 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 sm:mt-12 flex justify-center">
          <WhatsAppButton
            label="PEDIR MINHA CAÇAMBA"
            origin="como_funciona"
            size="lg"
            message="Olá! Gostaria de solicitar um orçamento para aluguel de caçamba."
          />
        </div>
      </div>
    </section>
  );
}
