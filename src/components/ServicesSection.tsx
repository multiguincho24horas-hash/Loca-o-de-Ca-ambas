import React from 'react';
import { SECTION_IMAGES } from '../config/galleryConfig';
import { ResponsiveImage } from './ResponsiveImage';
import { WhatsAppButton } from './WhatsAppButton';

const SERVICE_CARDS = [
  {
    id: 'obra',
    title: 'CAÇAMBA PARA OBRA',
    description: 'Mais praticidade para organizar os resíduos da construção.',
    ctaLabel: 'SOLICITAR ORÇAMENTO',
    message: 'Olá! Gostaria de solicitar um orçamento de caçamba para obra.',
    image: SECTION_IMAGES.serviceObra.src,
    imageAlt: SECTION_IMAGES.serviceObra.alt,
    isIllustrativePreview: SECTION_IMAGES.serviceObra.isIllustrativePreview,
  },
  {
    id: 'reforma',
    title: 'CAÇAMBA PARA REFORMA',
    description: 'Uma solução para o entulho gerado durante reformas.',
    ctaLabel: 'ALUGAR CAÇAMBA',
    message: 'Olá! Preciso alugar uma caçamba para reforma e gostaria de orçamento.',
    image: SECTION_IMAGES.serviceReforma.src,
    imageAlt: SECTION_IMAGES.serviceReforma.alt,
    isIllustrativePreview: SECTION_IMAGES.serviceReforma.isIllustrativePreview,
  },
  {
    id: 'entulho',
    title: 'CAÇAMBA PARA ENTULHO',
    description: 'Consulte as condições para retirada de resíduos de construção.',
    ctaLabel: 'PEDIR PELO WHATSAPP',
    message: 'Olá! Gostaria de consultar a locação de caçamba para retirada de entulho.',
    image: SECTION_IMAGES.serviceEntulho.src,
    imageAlt: SECTION_IMAGES.serviceEntulho.alt,
    isIllustrativePreview: SECTION_IMAGES.serviceEntulho.isIllustrativePreview,
  },
];

export function ServicesSection() {
  return (
    <section id="servicos" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="w-12 h-1 bg-[#FFC400] mb-3 rounded-full" aria-hidden="true" />
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#151515] [text-wrap:balance]">
            PARA QUE SERVE A CAÇAMBA?
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-neutral-600">
            Consulte pelo WhatsApp a melhor opção e quais resíduos são aceitos no seu atendimento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICE_CARDS.map((card) => (
            <article
              key={card.id}
              className="bg-[#F5F5F5] rounded-xl overflow-hidden border border-neutral-200 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#292929]">
                  <ResponsiveImage
                    src={card.image}
                    alt={card.imageAlt}
                    title={card.title}
                    loading="lazy"
                    isIllustrativePreview={card.isIllustrativePreview}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-extrabold text-[#151515]">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 mt-2 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-1">
                <WhatsAppButton
                  label={card.ctaLabel}
                  origin="servicos"
                  message={card.message}
                  size="md"
                  fullWidth
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
