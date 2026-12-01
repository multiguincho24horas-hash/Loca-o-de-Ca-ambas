import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryPhoto } from '../config/galleryConfig';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, photos.length, onClose, onChangeIndex]);

  if (activeIndex === null || !photos[activeIndex]) return null;

  const currentPhoto = photos[activeIndex];

  const goNext = () => onChangeIndex((activeIndex + 1) % photos.length);
  const goPrev = () => onChangeIndex((activeIndex - 1 + photos.length) % photos.length);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#151515]/95 text-white flex flex-col justify-between p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Visualização ampliada: ${currentPhoto.title}`}
      onClick={onClose}
    >
      {/* Topo */}
      <div
        className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-sm font-semibold text-white/80 tabular-nums">
          {activeIndex + 1} / {photos.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-semibold text-white transition-colors cursor-pointer"
          aria-label="Fechar visualizador"
        >
          <span>Fechar</span>
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Área da fotografia com suporte a toque */}
      <div
        className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          if (Math.abs(delta) > 45) {
            if (delta < 0) goNext();
            else goPrev();
          }
          touchStartX.current = null;
        }}
      >
        <button
          type="button"
          onClick={goPrev}
          className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-black/50 hover:bg-[#FFC400] hover:text-[#151515] text-white transition-colors mr-3 shrink-0 cursor-pointer"
          aria-label="Foto anterior"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="relative max-h-full max-w-full flex items-center justify-center overflow-hidden rounded-xl bg-[#292929]">
          <img
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto object-contain rounded-xl"
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-black/50 hover:bg-[#FFC400] hover:text-[#151515] text-white transition-colors ml-3 shrink-0 cursor-pointer"
          aria-label="Próxima foto"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Legenda e navegação mobile */}
      <div
        className="max-w-3xl w-full mx-auto text-center space-y-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white">{currentPhoto.title}</h3>
          <p className="text-xs sm:text-sm text-white/75 mt-1">{currentPhoto.description}</p>
        </div>

        <div className="flex sm:hidden items-center justify-center gap-4 pt-1">
          <button
            type="button"
            onClick={goPrev}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-white/10 text-sm font-semibold text-white cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>
          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-white/10 text-sm font-semibold text-white cursor-pointer"
          >
            <span>Próxima</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
