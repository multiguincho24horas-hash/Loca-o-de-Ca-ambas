import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { COMPANY_INFO, WHATSAPP_NUMBER } from '../config/siteConfig';
import { formatWhatsAppDisplay } from '../utils/whatsapp';

export function LegalPage() {
  return (
    <>
      <PageHead
        title={`Informações Legais | ${COMPANY_INFO.brandName}`}
        description="Identificação legal, transparência comercial e canais oficiais de atendimento."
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
        </div>
      </section>
    </>
  );
}
