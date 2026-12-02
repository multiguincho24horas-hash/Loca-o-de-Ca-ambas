import React from 'react';
import { Expand } from 'lucide-react';
import { DUMPSTER_SIZES, SITE_STATUS } from '../config/siteConfig';
import { useSite } from '../context/SiteContext';
import { ResponsiveImage } from './ResponsiveImage';
import { WhatsAppButton } from './WhatsAppButton';

export function SizesSection() {
  const { openLightbox } = useSite();
  const visibleSizes = DUMPSTER_SIZES.filter(
    (item) => item.confirmedAvailable || (SITE_STATUS.isPrePublication && item.showInPrePublication)
  );

  if (visibleSizes.length === 0) return null;

  const lightboxList = visibleSizes.map((s) => ({
    src: s.image,
    alt: s.imageAlt,
    title: s.title,
    description: s.shortDescription,
  }));

  return (
    <section id="tamanhos" className="py-16 sm:py-24 bg-[#F5F5F5] border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="w-12 h-1 bg-[#FFC400] mb-3 rounded-full" aria-hidden="true" />
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#151515] [text-wrap:balance]">
            CAÇAMBAS DE DIFERENTES TAMANHOS
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-neutral-600">
            Consulte as opções disponíveis para sua necessidade. Toque na foto para ampliar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {visibleSizes.map((size, index) => (
            <article
              key={size.id}
              className="bg-white rounded-xl overflow-hidden border border-neutral-200 flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openLightbox(lightboxList, index)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#292929] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400]"
                  aria-label={`Ampliar foto: ${size.title}`}
                >
                  <div className="absolute inset-0">
                    <ResponsiveImage
                      src={size.image}
                      alt={size.imageAlt}
                      title={size.title}
                      loading="lazy"
                      isIllustrativePreview={size.isIllustrativePreview}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#151515]/75 text-white flex items-center justify-center group-hover:bg-[#FFC400] group-hover:text-[#151515] transition-colors pointer-events-none"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>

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
