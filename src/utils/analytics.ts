import { TRACKING_CONFIG } from '../config/siteConfig';
import type { WhatsAppOrigin } from './whatsapp';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

const CONSENT_STORAGE_KEY = 'cacambas_consent_choice_v1';
let lastTrackedSignature = '';
let lastTrackedTimestamp = 0;

export type ConsentChoice = 'accepted' | 'rejected' | null;

export function getSavedConsentChoice(): ConsentChoice {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === 'accepted' || value === 'rejected') return value;
    return null;
  } catch {
    return null;
  }
}

export function updateConsentState(accepted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, accepted ? 'accepted' : 'rejected');
  } catch {
    // Ignore storage errors in restricted contexts
  }

  if (!TRACKING_CONFIG.enableConsentModeV2 || typeof window.gtag !== 'function') {
    return;
  }

  const state = accepted ? 'granted' : 'denied';
  window.gtag('consent', 'update', {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  });
}

export function initConfiguredTracking(): void {
  if (typeof window === 'undefined') return;
  const saved = getSavedConsentChoice();
  if (saved) {
    updateConsentState(saved === 'accepted');
  }

  const hasGoogleTagLoaded = Boolean(
    document.querySelector('script[src*="googletagmanager.com"]')
  );

  // Evita duplicar a tag do Google caso já esteja instalada no <head> do index.html
  if (hasGoogleTagLoaded) {
    return;
  }

  // Carrega GTM somente se um ID real for configurado e não estiver no index.html
  if (TRACKING_CONFIG.gtmId && !document.getElementById('gtm-script')) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.id = 'gtm-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(
      TRACKING_CONFIG.gtmId
    )}`;
    document.head.appendChild(script);
  }

  // Carrega gtag (GA4 ou Google Ads) se configurado sem GTM
  const gtagId = TRACKING_CONFIG.ga4Id || TRACKING_CONFIG.googleAdsId;
  if (!TRACKING_CONFIG.gtmId && gtagId && !document.getElementById('gtag-script')) {
    const script = document.createElement('script');
    script.id = 'gtag-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gtagId)}`;
    document.head.appendChild(script);

    window.gtag?.('js', new Date());
    if (TRACKING_CONFIG.ga4Id) {
      window.gtag?.('config', TRACKING_CONFIG.ga4Id);
    }
    if (TRACKING_CONFIG.googleAdsId) {
      window.gtag?.('config', TRACKING_CONFIG.googleAdsId);
    }
  }
}

/**
 * Registra intenção de contato via clique no botão de WhatsApp.
 * Não registra como locação concluída e evita disparos duplicados acidentais (<800ms).
 */
export function trackWhatsAppClick(origin: WhatsAppOrigin, label?: string): void {
  if (typeof window === 'undefined') return;

  const signature = `${origin}:${label ?? ''}`;
  const now = Date.now();
  if (signature === lastTrackedSignature && now - lastTrackedTimestamp < 800) {
    return;
  }
  lastTrackedSignature = signature;
  lastTrackedTimestamp = now;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'whatsapp_click',
    click_origin: origin,
    cta_label: label ?? undefined,
  });

  if (typeof window.gtag === 'function') {
    if (TRACKING_CONFIG.ga4Id) {
      window.gtag('event', 'whatsapp_click', {
        click_origin: origin,
        cta_label: label ?? undefined,
      });
    }

    if (TRACKING_CONFIG.googleAdsId && TRACKING_CONFIG.googleAdsConversionLabel) {
      window.gtag('event', 'conversion', {
        send_to: `${TRACKING_CONFIG.googleAdsId}/${TRACKING_CONFIG.googleAdsConversionLabel}`,
      });
    }
  }
}
