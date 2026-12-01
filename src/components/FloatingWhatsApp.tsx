import React from 'react';
import { useSite } from '../context/SiteContext';
import { DEFAULT_WHATSAPP_MESSAGE } from '../utils/whatsapp';
import { trackWhatsAppClick } from '../utils/analytics';
import { WhatsAppIcon } from './WhatsAppButton';

export function FloatingWhatsApp() {
  const { hasWhatsAppConfigured, getWhatsAppHref, handleWhatsAppIntent } = useSite();
  const href = getWhatsAppHref(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <>
      {/* Botão flutuante para Desktop */}
      <div className="hidden md:block fixed bottom-6 right-6 z-40">
        {hasWhatsAppConfigured && href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('whatsapp_flutuante', 'WhatsApp Flutuante')}
            className="inline-flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#25D366] text-[#0D2114] font-bold text-sm shadow-lg hover:bg-[#1FB858] hover:scale-[1.03] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400]"
            aria-label="Solicitar orçamento pelo WhatsApp"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span className="whitespace-nowrap">Orçamento no WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              handleWhatsAppIntent(
                'whatsapp_flutuante',
                DEFAULT_WHATSAPP_MESSAGE,
                'WhatsApp Flutuante'
              )
            }
            className="inline-flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#25D366] text-[#0D2114] font-bold text-sm shadow-lg hover:bg-[#1FB858] hover:scale-[1.03] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] cursor-pointer"
            aria-label="Solicitar orçamento pelo WhatsApp"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span className="whitespace-nowrap">Orçamento no WhatsApp</span>
          </button>
        )}
      </div>

      {/* Barra fixa inferior para Celular (altura compacta respeitando limite <= 15% da viewport) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#151515] border-t border-white/10 px-3 py-2 shadow-2xl">
        {hasWhatsAppConfigured && href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('barra_mobile', 'Barra Fixa Mobile')}
            className="w-full min-h-[44px] flex items-center justify-center gap-2.5 rounded-lg bg-[#25D366] text-[#0D2114] font-bold text-sm px-4 active:scale-[0.99] transition-transform"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span className="whitespace-nowrap">SOLICITAR ORÇAMENTO NO WHATSAPP</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              handleWhatsAppIntent(
                'barra_mobile',
                DEFAULT_WHATSAPP_MESSAGE,
                'Barra Fixa Mobile'
              )
            }
            className="w-full min-h-[44px] flex items-center justify-center gap-2.5 rounded-lg bg-[#25D366] text-[#0D2114] font-bold text-sm px-4 active:scale-[0.99] transition-transform cursor-pointer"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span className="whitespace-nowrap">SOLICITAR ORÇAMENTO NO WHATSAPP</span>
          </button>
        )}
      </div>
    </>
  );
}
