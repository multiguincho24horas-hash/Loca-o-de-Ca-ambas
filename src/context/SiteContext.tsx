import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { WHATSAPP_NUMBER } from '../config/siteConfig';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  isWhatsAppConfigured,
  type WhatsAppOrigin,
} from '../utils/whatsapp';
import { initConfiguredTracking, trackWhatsAppClick } from '../utils/analytics';

export interface LightboxPhotoItem {
  src: string;
  alt: string;
  title: string;
  description?: string;
}

interface SiteContextValue {
  effectiveWhatsAppNumber: string;
  hasWhatsAppConfigured: boolean;
  handleWhatsAppIntent: (origin: WhatsAppOrigin, message: string, label: string) => void;
  getWhatsAppHref: (message?: string) => string;
  lightboxPhotos: LightboxPhotoItem[];
  lightboxIndex: number | null;
  openLightbox: (photos: LightboxPhotoItem[], initialIndex?: number) => void;
  closeLightbox: () => void;
  setLightboxIndex: (index: number) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [lightboxPhotos, setLightboxPhotos] = useState<LightboxPhotoItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    initConfiguredTracking();
  }, []);

  const effectiveWhatsAppNumber = WHATSAPP_NUMBER;
  const hasWhatsAppConfigured = isWhatsAppConfigured(effectiveWhatsAppNumber);

  const openLightbox = useCallback((photos: LightboxPhotoItem[], initialIndex = 0) => {
    if (!photos.length) return;
    setLightboxPhotos(photos);
    setLightboxIndex(Math.max(0, Math.min(initialIndex, photos.length - 1)));
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handleWhatsAppIntent = useCallback(
    (origin: WhatsAppOrigin, _message: string, label: string) => {
      trackWhatsAppClick(origin, label);
    },
    []
  );

  const getWhatsAppHref = useCallback(
    (message: string = DEFAULT_WHATSAPP_MESSAGE) => {
      if (!hasWhatsAppConfigured) return '';
      return buildWhatsAppUrl(message, effectiveWhatsAppNumber);
    },
    [hasWhatsAppConfigured, effectiveWhatsAppNumber]
  );

  return (
    <SiteContext.Provider
      value={{
        effectiveWhatsAppNumber,
        hasWhatsAppConfigured,
        handleWhatsAppIntent,
        getWhatsAppHref,
        lightboxPhotos,
        lightboxIndex,
        openLightbox,
        closeLightbox,
        setLightboxIndex,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite deve ser usado dentro de SiteProvider');
  }
  return ctx;
}
