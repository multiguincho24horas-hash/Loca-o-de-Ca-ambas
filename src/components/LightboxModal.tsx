import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { WhatsAppButton } from './WhatsAppButton';

export function LightboxModal() {
  const { lightboxPhotos, lightboxIndex, closeLightbox, setLightboxIndex } = useSite();
  const touchStartX = useRef<number | null>(null);

  const isOpen = lightboxIndex !== null && Boolean(lightboxPhotos[lightboxIndex]);

  useEffect(() => {
    if (!isOpen || lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight' && lightboxPhotos.length > 1) {
        setLightboxIndex((lightboxIndex + 1) % lightboxPhotos.length);
      }
      if (e.key === 'ArrowLeft' && lightboxPhotos.length > 1) {
        setLightboxIndex((lightboxIndex - 1 + lightboxPhotos.length) % lightboxPhotos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, lightboxIndex, lightboxPhotos.length, closeLightbox, setLightboxIndex]);

  if (!isOpen || lightboxIndex === null) return null;

  const currentPhoto = lightboxPhotos[lightboxIndex];
  const hasMultiple = lightboxPhotos.length > 1;

  const goNext = () => setLightboxIndex((lightboxIndex + 1) % lightboxPhotos.length);
  const goPrev = () =>
    setLightboxIndex((lightboxIndex - 1 + lightboxPhotos.length) % lightboxPhotos.length);

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#151515]/95 text-white flex flex-col justify-between p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Visualização ampliada: ${currentPhoto.title}`}
      onClick={closeLightbox}
    >
      {/* Topo */}
      <div
        className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-sm font-semibold text-white/80 tabular-nums">
          {lightboxIndex + 1} / {lightboxPhotos.length}
        </span>
        <button
          type="button"
          onClick={closeLightbox}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-semibold text-white transition-colors cursor-pointer"
          aria-label="Fechar visualizador"
        >
          <span>Fechar</span>
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Área da fotografia com suporte a toque */}
      <div
        className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-3 min-h-0"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (!hasMultiple || touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          if (Math.abs(delta) > 45) {
            if (delta < 0) goNext();
            else goPrev();
          }
          touchStartX.current = null;
        }}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={goPrev}
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-black/60 hover:bg-[#FFC400] hover:text-[#151515] text-white transition-colors mr-3 shrink-0 cursor-pointer"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <div className="relative max-h-full max-w-full flex items-center justify-center overflow-hidden rounded-xl bg-[#292929]">
          <img
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            referrerPolicy="no-referrer"
            className="max-h-[62vh] sm:max-h-[70vh] max-w-[92vw] sm:max-w-[78vw] w-auto object-contain rounded-xl"
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={goNext}
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-black/60 hover:bg-[#FFC400] hover:text-[#151515] text-white transition-colors ml-3 shrink-0 cursor-pointer"
            aria-label="Próxima foto"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Legenda, navegação mobile e botão de WhatsApp */}
      <div
        className="max-w-3xl w-full mx-auto text-center space-y-3 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white">{currentPhoto.title}</h3>
          {currentPhoto.description && (
            <p className="text-xs sm:text-sm text-white/75 mt-1">{currentPhoto.description}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          {hasMultiple && (
            <div className="flex sm:hidden items-center justify-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1 min-h-[44px] px-3.5 py-2 rounded-lg bg-white/10 text-sm font-semibold text-white cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1 min-h-[44px] px-3.5 py-2 rounded-lg bg-white/10 text-sm font-semibold text-white cursor-pointer"
              >
                <span>Próxima</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <WhatsAppButton
            label="SOLICITAR ORÇAMENTO"
            origin="galeria"
            size="sm"
            message={`Olá! Vi a foto "${currentPhoto.title}" no site e gostaria de solicitar um orçamento de caçamba.`}
          />
        </div>
      </div>
    </div>
  );
}
