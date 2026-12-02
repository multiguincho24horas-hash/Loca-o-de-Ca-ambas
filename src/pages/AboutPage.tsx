import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { COMPANY_INFO } from '../config/siteConfig';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function AboutPage() {
  return (
    <>
      <PageHead
        title={`Sobre a Empresa | ${COMPANY_INFO.brandName}`}
        description="Informações institucionais sobre o serviço de aluguel e locação de caçambas de entulho."
        path="/sobre"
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
              Sobre a Empresa
            </h1>
          </div>

          <div className="space-y-4 text-base text-neutral-700 leading-relaxed">
            <p>
              Esta página apresenta a estrutura institucional destinada à empresa responsável pela
              locação de caçambas de entulho para obras, reformas e serviços da construção civil.
            </p>
            <p>
              O atendimento comercial, a verificação de disponibilidade, a definição de tamanhos, os
              prazos de entrega e retirada e o envio de orçamentos são realizados diretamente pela
              empresa responsável por meio dos canais oficiais informados neste site.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#F5F5F5] border border-neutral-200 space-y-3">
            <h2 className="font-display text-lg font-extrabold text-[#151515]">
              Identificação da Empresa Responsável
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-neutral-500 font-medium">Nome / Marca</dt>
                <dd className="text-[#151515] font-semibold mt-0.5">{COMPANY_INFO.brandName}</dd>
              </div>
              {COMPANY_INFO.legalName && (
                <div>
                  <dt className="text-neutral-500 font-medium">Razão Social</dt>
                  <dd className="text-[#151515] font-semibold mt-0.5">{COMPANY_INFO.legalName}</dd>
                </div>
              )}
              {COMPANY_INFO.cnpj && (
                <div>
                  <dt className="text-neutral-500 font-medium">CNPJ</dt>
                  <dd className="text-[#151515] font-semibold mt-0.5 tabular-nums">
                    {COMPANY_INFO.cnpj}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-neutral-500 font-medium">Atendimento</dt>
                <dd className="text-[#151515] font-semibold mt-0.5">
                  {COMPANY_INFO.serviceArea || 'Consulte disponibilidade pelo WhatsApp'}
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-2">
            <WhatsAppButton label="FALAR COM ATENDIMENTO" origin="contato" size="md" />
          </div>
        </div>
      </section>
    </>
  );
}
