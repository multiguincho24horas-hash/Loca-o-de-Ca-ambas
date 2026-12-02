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

export function formatWhatsAppDisplay(rawNumber: string = WHATSAPP_NUMBER): string {
  const digits = normalizeWhatsAppNumber(rawNumber);
  const local = digits.startsWith('55') && digits.length >= 12 ? digits.slice(2) : digits;
  if (local.length === 11) {
    return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
  }
  if (local.length === 10) {
    return `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
  }
  return rawNumber;
}
