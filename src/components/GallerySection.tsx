import React, { useState, useMemo } from 'react';
import { Expand } from 'lucide-react';
import {
  GALLERY_CATEGORY_LABELS,
  getOrderedGalleryPhotos,
  type GalleryCategory,
} from '../config/galleryConfig';
import { useSite } from '../context/SiteContext';
import { ResponsiveImage } from './ResponsiveImage';
import { WhatsAppButton } from './WhatsAppButton';

const FILTER_CATEGORIES: GalleryCategory[] = [
  'todas',
  'obra',
  'reforma',
  'transporte',
  'estacionada',
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('todas');
  const { openLightbox } = useSite();

  const orderedPhotos = useMemo(() => getOrderedGalleryPhotos(), []);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'todas') return orderedPhotos;
    return orderedPhotos.filter((photo) => photo.category === selectedCategory);
  }, [orderedPhotos, selectedCategory]);

  const handleOpenPhoto = (index: number) => {
    openLightbox(
      filteredPhotos.map((p) => ({
        src: p.src,
        alt: p.alt,
        title: p.title,
        description: p.description,
      })),
      index
    );
  };

  return (
    <section id="galeria" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="w-12 h-1 bg-[#FFC400] mb-3 rounded-full" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#151515] [text-wrap:balance]">
              GALERIA DE CAÇAMBAS E EQUIPAMENTOS
            </h2>
            <p className="mt-2.5 text-base text-neutral-600">
              Toque ou clique em qualquer fotografia para ampliar e navegar entre os ângulos.
            </p>
          </div>

          {/* Controles funcionais de filtro */}
          <div
            role="group"
            aria-label="Filtrar fotografias por tipo"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F5F5F5] rounded-xl border border-neutral-200 w-fit"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#151515] text-white shadow-xs'
                      : 'text-[#292929] hover:text-[#151515] hover:bg-white/70'
                  }`}
                >
                  {GALLERY_CATEGORY_LABELS[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grade editorial responsiva */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredPhotos.map((photo, index) => {
            const isFeatured = index === 0 && selectedCategory === 'todas';
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => handleOpenPhoto(index)}
                className={`group relative block w-full text-left rounded-xl overflow-hidden bg-[#292929] border border-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] cursor-pointer ${
                  isFeatured ? 'sm:col-span-2 lg:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                }`}
                aria-label={`Ampliar foto: ${photo.title}`}
              >
                <div className="absolute inset-0">
                  <ResponsiveImage
                    src={photo.src}
                    alt={photo.alt}
                    title={photo.title}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    isIllustrativePreview={photo.isIllustrativePreview}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#151515]/85 via-[#151515]/20 to-transparent pointer-events-none"
                />

                <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#151515]/75 text-white flex items-center justify-center opacity-90 group-hover:bg-[#FFC400] group-hover:text-[#151515] transition-colors pointer-events-none">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>

                <div className="absolute bottom-3 inset-x-4 flex items-end justify-between gap-3 pointer-events-none">
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-bold text-white leading-snug">
                      {photo.title}
                    </p>
                    <p className="text-xs text-white/80 mt-0.5 line-clamp-1">
                      {photo.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Chamada pós-galeria */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <WhatsAppButton
            label="QUERO ALUGAR UMA CAÇAMBA"
            origin="galeria"
            size="lg"
            message="Olá! Vi as fotos das caçambas no site e gostaria de solicitar um orçamento."
          />
        </div>
      </div>
    </section>
  );
}
