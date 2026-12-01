import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, MessageSquare, ExternalLink } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { getPrePublicationChecklist, WHATSAPP_NUMBER } from '../config/siteConfig';
import { hasConfirmedRealPhotos } from '../config/galleryConfig';
import { buildWhatsAppUrl, isWhatsAppConfigured } from '../utils/whatsapp';

export function PrePubModal() {
  const {
    isPrePubModalOpen,
    closePrePubModal,
    pendingWhatsAppAction,
    effectiveWhatsAppNumber,
    setPreviewWhatsAppNumber,
  } = useSite();

  const [tempInput, setTempInput] = useState(effectiveWhatsAppNumber);

  useEffect(() => {
    setTempInput(effectiveWhatsAppNumber);
  }, [effectiveWhatsAppNumber]);

  useEffect(() => {
    if (!isPrePubModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePrePubModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPrePubModalOpen, closePrePubModal]);

  if (!isPrePubModalOpen) return null;

  const checklist = getPrePublicationChecklist(hasConfirmedRealPhotos());
  const pendingCount = checklist.filter((item) => !item.completed).length;
  const previewValid = isWhatsAppConfigured(tempInput);
  const previewHref =
    previewValid && pendingWhatsAppAction
      ? buildWhatsAppUrl(pendingWhatsAppAction.message, tempInput)
      : previewValid
        ? buildWhatsAppUrl(
            'Olá! Vi o site de locação de caçambas e gostaria de solicitar um orçamento.',
            tempInput
          )
        : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prepub-modal-title"
      onClick={closePrePubModal}
    >
      <div
        className="w-full max-w-2xl bg-white text-[#151515] rounded-xl shadow-2xl border border-neutral-200 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#151515] text-white px-6 py-4 flex items-center justify-between gap-4 border-b border-white/10">
          <div>
            <p className="text-xs font-semibold text-[#FFC400]">
              Ambiente de pré-publicação
            </p>
            <h2 id="prepub-modal-title" className="text-lg font-bold tracking-tight mt-0.5">
              {pendingWhatsAppAction
                ? 'WhatsApp ainda não configurado para publicação'
                : 'Pendências antes de publicar e anunciar'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closePrePubModal}
            className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Fechar janela de configuração"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {pendingWhatsAppAction && (
            <div className="p-4 rounded-lg bg-[#F5F5F5] border border-neutral-200 space-y-3">
              <div className="flex items-start gap-2.5">
                <MessageSquare className="w-5 h-5 text-[#151515] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#151515]">
                    Mensagem configurada para o botão “{pendingWhatsAppAction.label}”:
                  </p>
                  <p className="text-sm text-neutral-700 mt-1 italic">
                    “{pendingWhatsAppAction.message}”
                  </p>
                  <p className="text-xs text-neutral-500 mt-2">
                    Origem de rastreamento (dataLayer):{' '}
                    <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-neutral-200">
                      whatsapp_click · {pendingWhatsAppAction.origin}
                    </code>
                  </p>
                </div>
              </div>
            </div>
          )}

          {!WHATSAPP_NUMBER && (
            <div className="p-4 rounded-lg border border-neutral-200 bg-white space-y-3">
              <label
                htmlFor="preview-wa-input"
                className="block text-sm font-semibold text-[#151515]"
              >
                Testar link de WhatsApp nesta prévia (opcional, não salvo no código):
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  id="preview-wa-input"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Ex: 5511999999999 (DDI + DDD + número)"
                  value={tempInput}
                  onChange={(e) => {
                    setTempInput(e.target.value);
                    setPreviewWhatsAppNumber(e.target.value);
                  }}
                  className="flex-1 min-h-[42px] px-3.5 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC400] focus:border-[#151515]"
                />
                {previewHref && (
                  <a
                    href={previewHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-sm font-bold rounded-lg bg-[#25D366] text-[#0D2114] hover:bg-[#1FB858] whitespace-nowrap shrink-0"
                  >
                    <span>Testar no WhatsApp</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
              <p className="text-xs text-neutral-600">
                Para configurar em definitivo, preencha{' '}
                <code className="font-mono bg-[#F5F5F5] px-1 py-0.5 rounded">
                  WHATSAPP_NUMBER
                </code>{' '}
                em{' '}
                <code className="font-mono bg-[#F5F5F5] px-1 py-0.5 rounded">
                  src/config/siteConfig.ts
                </code>
                .
              </p>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-bold text-[#151515]">
                Lista de pendências para Google Ads e publicação
              </h3>
              <span className="text-xs font-semibold text-neutral-600 tabular-nums">
                {pendingCount} pendente(s)
              </span>
            </div>
            <ul className="divide-y divide-neutral-200 border border-neutral-200 rounded-lg">
              {checklist.map((item) => (
                <li key={item.id} className="p-3.5 flex items-start gap-3">
                  {item.completed ? (
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="w-5 h-5 text-amber-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#151515]">{item.title}</p>
                    <p className="text-xs text-neutral-600 mt-0.5">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F5F5F5] border-t border-neutral-200 flex justify-end">
          <button
            type="button"
            onClick={closePrePubModal}
            className="min-h-[40px] px-5 py-2 text-sm font-semibold bg-[#151515] text-white rounded-lg hover:bg-[#292929] transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
