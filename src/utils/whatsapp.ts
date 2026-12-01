import { WHATSAPP_NUMBER } from '../config/siteConfig';

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá! Vi o site de locação de caçambas e gostaria de solicitar um orçamento.';

export type WhatsAppOrigin =
  | 'header'
  | 'hero'
  | 'galeria'
  | 'tamanhos'
  | 'periodo_1_dia'
  | 'periodo_3_dias'
  | 'periodo_7_dias'
  | 'periodo_15_dias'
  | 'periodo_mensal'
  | 'periodo_personalizado'
  | 'servicos'
  | 'como_funciona'
  | 'orcamento_rapido'
  | 'cta_intermediario'
  | 'cta_final'
  | 'whatsapp_flutuante'
  | 'barra_mobile'
  | 'contato';

export function normalizeWhatsAppNumber(rawNumber: string): string {
  return rawNumber.replace(/\D/g, '');
}

export function isWhatsAppConfigured(customNumber?: string): boolean {
  const numberToCheck = normalizeWhatsAppNumber(customNumber ?? WHATSAPP_NUMBER);
  return numberToCheck.length >= 10;
}

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE, customNumber?: string): string {
  const cleanNumber = normalizeWhatsAppNumber(customNumber ?? WHATSAPP_NUMBER);
  if (!cleanNumber) {
    return '';
  }
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}
