import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { SITE_STATUS, WHATSAPP_NUMBER } from '../config/siteConfig';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  isWhatsAppConfigured,
  type WhatsAppOrigin,
} from '../utils/whatsapp';
import { initConfiguredTracking, trackWhatsAppClick } from '../utils/analytics';

interface PendingWhatsAppAction {
  origin: WhatsAppOrigin;
  message: string;
  label: string;
}

interface SiteContextValue {
  effectiveWhatsAppNumber: string;
  hasWhatsAppConfigured: boolean;
  setPreviewWhatsAppNumber: (num: string) => void;
  isPrePubModalOpen: boolean;
  pendingWhatsAppAction: PendingWhatsAppAction | null;
  openPrePubChecklist: () => void;
  closePrePubModal: () => void;
  handleWhatsAppIntent: (origin: WhatsAppOrigin, message: string, label: string) => void;
  getWhatsAppHref: (message?: string) => string;
  isPrePublication: boolean;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [previewNumber, setPreviewNumber] = useState<string>('');
  const [isPrePubModalOpen, setIsPrePubModalOpen] = useState<boolean>(false);
  const [pendingWhatsAppAction, setPendingWhatsAppAction] =
    useState<PendingWhatsAppAction | null>(null);

  useEffect(() => {
    initConfiguredTracking();
  }, []);

  const effectiveWhatsAppNumber = WHATSAPP_NUMBER || previewNumber;
  const hasWhatsAppConfigured = isWhatsAppConfigured(effectiveWhatsAppNumber);

  const openPrePubChecklist = useCallback(() => {
    setPendingWhatsAppAction(null);
    setIsPrePubModalOpen(true);
  }, []);

  const closePrePubModal = useCallback(() => {
    setIsPrePubModalOpen(false);
    setPendingWhatsAppAction(null);
  }, []);

  const handleWhatsAppIntent = useCallback(
    (origin: WhatsAppOrigin, message: string, label: string) => {
      trackWhatsAppClick(origin, label);
      if (!hasWhatsAppConfigured) {
        setPendingWhatsAppAction({ origin, message, label });
        setIsPrePubModalOpen(true);
      }
    },
    [hasWhatsAppConfigured]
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
        setPreviewWhatsAppNumber: setPreviewNumber,
        isPrePubModalOpen,
        pendingWhatsAppAction,
        openPrePubChecklist,
        closePrePubModal,
        handleWhatsAppIntent,
        getWhatsAppHref,
        isPrePublication: SITE_STATUS.isPrePublication,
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
