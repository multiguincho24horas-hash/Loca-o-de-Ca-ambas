import React from 'react';
import { Calendar, Expand } from 'lucide-react';
import { RENTAL_PERIODS, SITE_STATUS } from '../config/siteConfig';
import { useSite } from '../context/SiteContext';
import { ResponsiveImage } from './ResponsiveImage';
import { WhatsAppButton } from './WhatsAppButton';

export function PeriodsSection() {
  const { openLightbox } = useSite();
  const visiblePeriods = RENTAL_PERIODS.filter(
    (period) =>
      period.confirmedAvailable || (SITE_STATUS.isPrePublication && period.showInPrePublication)
  );

  if (visiblePeriods.length === 0) return null;

  const lightboxList = visiblePeriods.map((p) => ({
    src: p.image,
    alt: p.imageAlt,
    title: p.title,
    description: p.description,
  }));

  return (
    <section id="periodos" className="py-16 sm:py-24 bg-[#151515] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="w-12 h-1 bg-[#FFC400] mb-3 rounded-full" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              ESCOLHA O PERÍODO DE LOCAÇÃO
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-white/80">
              Opções de 1, 3, 7 e 15 dias, locação mensal ou prazo sob medida. Consulte as
              condições para a sua obra.
            </p>
          </div>
          <div className="shrink-0">
            <WhatsAppButton
              label="CONSULTAR DISPONIBILIDADE"
              origin="periodo_personalizado"
              size="md"
              message="Olá! Gostaria de consultar a disponibilidade e os valores dos períodos de locação de caçamba."
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {visiblePeriods.map((period, index) => (
            <article
              key={period.id}
              className="bg-[#292929] rounded-xl overflow-hidden border border-white/10 hover:border-[#FFC400]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openLightbox(lightboxList, index)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#151515] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400]"
                  aria-label={`Ampliar foto: ${period.title}`}
                >
                  <div className="absolute inset-0">
                    <ResponsiveImage
                      src={period.image}
                      alt={period.imageAlt}
                      title={period.title}
                      loading="lazy"
                      isIllustrativePreview={period.isIllustrativePreview}
                      hidePreviewTag={true}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#292929] via-[#151515]/40 to-transparent pointer-events-none"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#151515]/75 text-white flex items-center justify-center group-hover:bg-[#FFC400] group-hover:text-[#151515] transition-colors pointer-events-none"
                  >
                    <Expand className="w-4 h-4" />
                  </span>

                  <div className="absolute bottom-3 left-5 flex items-baseline gap-2 pointer-events-none">
                    <span className="font-display text-5xl sm:text-6xl font-extrabold text-[#FFC400] leading-none tabular-nums">
                      {period.daysNumber}
                    </span>
                    <span className="font-display text-base sm:text-lg font-bold text-white tracking-wide">
                      {period.daysUnit}
                    </span>
                  </div>
                </button>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FFC400]">
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {period.confirmedAvailable
                        ? 'Período disponível sob consulta'
                        : 'Período sujeito a confirmação'}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-extrabold text-white mt-2">
                    {period.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/80 mt-2 leading-relaxed">
                    {period.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-1">
                <WhatsAppButton
                  label={period.ctaLabel}
                  origin={period.trackingOrigin}
                  message={period.whatsappMessage}
                  size="md"
                  fullWidth
                />
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs sm:text-sm text-white/65 text-center">
          Períodos, disponibilidade e condições sujeitos à confirmação no orçamento.
        </p>
      </div>
    </section>
  );
}
