import React from 'react';
import { PageHead } from '../components/PageHead';
import { HeroSection } from '../components/HeroSection';
import { GallerySection } from '../components/GallerySection';
import { SizesSection } from '../components/SizesSection';
import { PeriodsSection } from '../components/PeriodsSection';
import { ServicesSection } from '../components/ServicesSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { ConversionBannerSection } from '../components/ConversionBannerSection';
import { FaqSection } from '../components/FaqSection';
import { FinalCtaSection } from '../components/FinalCtaSection';

export function HomePage() {
  return (
    <>
      <PageHead
        title="Aluguel de Caçambas para Entulho | Orçamento pelo WhatsApp"
        description="Aluguel e locação de caçambas de entulho para obras, reformas e construção. Consulte tamanhos, períodos de 1, 3 e 7 dias e solicite orçamento pelo WhatsApp."
        path="/"
      />
      <HeroSection />
      <GallerySection />
      <SizesSection />
      <PeriodsSection />
      <ServicesSection />
      <HowItWorksSection />
      <ConversionBannerSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
