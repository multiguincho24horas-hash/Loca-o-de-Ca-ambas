import React, { useState } from 'react';
import { Truck } from 'lucide-react';
import { SITE_STATUS } from '../config/siteConfig';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  title?: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  className?: string;
  isIllustrativePreview?: boolean;
  hidePreviewTag?: boolean;
}

export function ResponsiveImage({
  src,
  alt,
  title,
  width,
  height,
  loading = 'lazy',
  fetchPriority = 'auto',
  className = '',
  isIllustrativePreview = false,
  hidePreviewTag = false,
}: ResponsiveImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#292929] text-white/80 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Truck className="w-10 h-10 text-[#FFC400] mb-3" strokeWidth={1.75} />
        <p className="text-sm font-semibold text-white">
          {title || 'Espaço reservado para fotografia real'}
        </p>
        <p className="text-xs text-white/65 mt-1 max-w-xs">
          Adicione a imagem em public/images/cacambas/
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#292929]">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={loading === 'eager' ? 'sync' : 'async'}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
      {SITE_STATUS.isPrePublication &&
        SITE_STATUS.showIllustrativeLabelsInPreview &&
        isIllustrativePreview &&
        !hidePreviewTag && (
          <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 text-[11px] font-medium bg-[#151515]/85 text-white/90 rounded border border-white/15 backdrop-blur-xs pointer-events-none">
            Prévia ilustrativa · Substituir por foto própria
          </span>
        )}
    </div>
  );
}
