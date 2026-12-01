import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { COMPANY_INFO, WHATSAPP_NUMBER } from '../config/siteConfig';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function ContactPage() {
  return (
    <>
      <PageHead
        title={`Contato | ${COMPANY_INFO.brandName}`}
        description="Canais oficiais de contato e solicitação de orçamento para locação de caçambas."
        path="/contato"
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
              Contato e Orçamentos
            </h1>
            <p className="mt-2.5 text-base text-neutral-600">
              Utilize os canais oficiais abaixo para consultar disponibilidade, prazos e condições
              de locação de caçamba.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-xl bg-[#151515] text-white space-y-4">
            <h2 className="font-display text-xl font-extrabold">Atendimento pelo WhatsApp</h2>
            <p className="text-sm sm:text-base text-white/80">
              {WHATSAPP_NUMBER
                ? `Número configurado: ${WHATSAPP_NUMBER}`
                : 'O número oficial de WhatsApp será configurado antes da publicação comercial.'}
            </p>
            <WhatsAppButton
              label="SOLICITAR ORÇAMENTO PELO WHATSAPP"
              origin="contato"
              size="lg"
              message="Olá! Entrei pela página de contato e gostaria de solicitar um orçamento de caçamba."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-[#F5F5F5] border border-neutral-200 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#151515]">
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Telefone Comercial</span>
              </div>
              <p className="text-sm text-neutral-700 tabular-nums">
                {COMPANY_INFO.phone || 'A definir antes da publicação'}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F5F5F5] border border-neutral-200 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#151515]">
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>E-mail Comercial</span>
              </div>
              <p className="text-sm text-neutral-700 break-all">
                {COMPANY_INFO.email || 'A definir antes da publicação'}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F5F5F5] border border-neutral-200 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#151515]">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Endereço e Região</span>
              </div>
              <p className="text-sm text-neutral-700">
                {COMPANY_INFO.address || 'Endereço a definir antes da publicação'}
              </p>
              {COMPANY_INFO.serviceArea && (
                <p className="text-xs text-neutral-600">
                  Atendimento: {COMPANY_INFO.serviceArea}
                </p>
              )}
            </div>

            <div className="p-5 rounded-xl bg-[#F5F5F5] border border-neutral-200 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#151515]">
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Horário de Atendimento</span>
              </div>
              <p className="text-sm text-neutral-700">
                {COMPANY_INFO.businessHours || 'A definir antes da publicação'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
