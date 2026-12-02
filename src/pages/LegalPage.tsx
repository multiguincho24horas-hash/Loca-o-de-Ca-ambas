import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import {
  COMPANY_INFO,
  SITE_STATUS,
  WHATSAPP_NUMBER,
  getPrePublicationChecklist,
} from '../config/siteConfig';
import { hasConfirmedRealPhotos } from '../config/galleryConfig';
import { formatWhatsAppDisplay } from '../utils/whatsapp';

export function LegalPage() {
  const checklist = getPrePublicationChecklist(hasConfirmedRealPhotos());

  return (
    <>
      <PageHead
        title={`Informações Legais | ${COMPANY_INFO.brandName}`}
        description="Estrutura de identificação legal, transparência comercial e requisitos para veiculação em anúncios."
        path="/informacoes-legais"
      />
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#292929] hover:text-[#151515]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar para a página inicial</span>
          </Link>

          <div>
            <div className="w-12 h-1 bg-[#FFC400] mb-4 rounded-full" aria-hidden="true" />
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#151515]">
              Informações Legais e Transparência Comercial
            </h1>
            <p className="mt-2.5 text-base text-neutral-600">
              Identificação do responsável comercial e canais oficiais de atendimento.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#F5F5F5] border border-neutral-200 space-y-3">
            <h2 className="font-display text-lg font-extrabold text-[#151515]">
              Dados do Responsável Legal
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-neutral-500">Nome Comercial</dt>
                <dd className="font-semibold text-[#151515] mt-0.5">{COMPANY_INFO.brandName}</dd>
              </div>
              {COMPANY_INFO.legalName && (
                <div>
                  <dt className="text-neutral-500">Razão Social</dt>
                  <dd className="font-semibold text-[#151515] mt-0.5">{COMPANY_INFO.legalName}</dd>
                </div>
              )}
              {COMPANY_INFO.cnpj && (
                <div>
                  <dt className="text-neutral-500">CNPJ</dt>
                  <dd className="font-semibold text-[#151515] mt-0.5 tabular-nums">
                    {COMPANY_INFO.cnpj}
                  </dd>
                </div>
              )}
              {WHATSAPP_NUMBER && (
                <div>
                  <dt className="text-neutral-500">WhatsApp Comercial</dt>
                  <dd className="font-semibold text-[#151515] mt-0.5 tabular-nums">
                    {formatWhatsAppDisplay(WHATSAPP_NUMBER)}
                  </dd>
                </div>
              )}
              {COMPANY_INFO.address && (
                <div>
                  <dt className="text-neutral-500">Endereço Completo</dt>
                  <dd className="font-semibold text-[#151515] mt-0.5">{COMPANY_INFO.address}</dd>
                </div>
              )}
              {COMPANY_INFO.email && (
                <div>
                  <dt className="text-neutral-500">E-mail de Contato</dt>
                  <dd className="font-semibold text-[#151515] mt-0.5">{COMPANY_INFO.email}</dd>
                </div>
              )}
              {COMPANY_INFO.phone && (
                <div>
                  <dt className="text-neutral-500">Telefone</dt>
                  <dd className="font-semibold text-[#151515] mt-0.5 tabular-nums">
                    {COMPANY_INFO.phone}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {SITE_STATUS.isPrePublication && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-extrabold text-[#151515]">
                Pendências antes de publicar e anunciar no Google Ads
              </h2>
              <p className="text-sm text-neutral-600">
                Este site permanece em condição de pré-publicação até que todos os itens reais
                sejam confirmados. A aprovação de campanhas depende da verificação das políticas
                oficiais da plataforma de anúncios após o preenchimento completo.
              </p>
              <ul className="divide-y divide-neutral-200 border border-neutral-200 rounded-xl">
                {checklist.map((item) => (
                  <li key={item.id} className="p-4 flex items-start gap-3">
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
                    <div>
                      <p className="text-sm font-semibold text-[#151515]">{item.title}</p>
                      <p className="text-xs text-neutral-600 mt-0.5">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
