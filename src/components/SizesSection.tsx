import React from 'react';
import { DUMPSTER_SIZES, SITE_STATUS } from '../config/siteConfig';
import { ResponsiveImage } from './ResponsiveImage';
import { WhatsAppButton } from './WhatsAppButton';

export function SizesSection() {
  const visibleSizes = DUMPSTER_SIZES.filter(
    (item) => item.confirmedAvailable || (SITE_STATUS.isPrePublication && item.showInPrePublication)
  );

  if (visibleSizes.length === 0) return null;

  return (
    <section id="tamanhos" className="py-16 sm:py-24 bg-[#F5F5F5] border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="w-12 h-1 bg-[#FFC400] mb-3 rounded-full" aria-hidden="true" />
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#151515] [text-wrap:balance]">
            CAÇAMBAS DE DIFERENTES TAMANHOS
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-neutral-600">
            Consulte as opções disponíveis para sua necessidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {visibleSizes.map((size) => (
            <article
              key={size.id}
              className="bg-white rounded-xl overflow-hidden border border-neutral-200 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#292929]">
                  <ResponsiveImage
                    src={size.image}
                    alt={size.imageAlt}
                    title={size.title}
                    loading="lazy"
                    isIllustrativePreview={size.isIllustrativePreview}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold text-neutral-500">
                    {size.confirmedCapacityLabel
                      ? `Capacidade: ${size.confirmedCapacityLabel}`
                      : 'Dimensões e disponibilidade sob consulta'}
                  </p>
                  <h3 className="font-display text-xl font-extrabold text-[#151515] mt-1.5">
                    {size.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 mt-2 leading-relaxed">
                    {size.shortDescription}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-1">
                <WhatsAppButton
                  label="CONSULTAR PELO WHATSAPP"
                  origin="tamanhos"
                  message={size.whatsappMessage}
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
