import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getSavedConsentChoice, updateConsentState } from '../utils/analytics';

export function CookieConsentBanner() {
  const [visible, setVisible] = useState<boolean>(() => getSavedConsentChoice() === null);

  if (!visible) return null;

  const handleChoice = (accepted: boolean) => {
    updateConsentState(accepted);
    setVisible(false);
  };

  return (
    <aside
      aria-label="Preferências de cookies e privacidade"
      className="fixed bottom-16 md:bottom-5 left-4 right-4 md:right-auto md:max-w-md z-40 bg-[#151515] text-white rounded-xl p-4 shadow-xl border border-white/15"
    >
      <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
        Este site utiliza cookies essenciais e, mediante seu consentimento, medição de acessos e
        conversões (Google Consent Mode v2). Consulte a{' '}
        <Link
          to="/privacidade"
          className="text-[#FFC400] underline underline-offset-2 hover:text-white"
        >
          Política de Privacidade
        </Link>
        .
      </p>
      <div className="mt-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice(true)}
          className="min-h-[38px] px-4 py-1.5 text-xs font-bold bg-[#FFC400] text-[#151515] rounded-lg hover:bg-[#eab308] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Aceitar medição
        </button>
        <button
          type="button"
          onClick={() => handleChoice(false)}
          className="min-h-[38px] px-4 py-1.5 text-xs font-semibold bg-[#292929] text-white rounded-lg hover:bg-neutral-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Apenas essenciais
        </button>
      </div>
    </aside>
  );
}
