import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { COMPANY_INFO, WHATSAPP_NUMBER } from '../config/siteConfig';
import { formatWhatsAppDisplay } from '../utils/whatsapp';

export function TermsPage() {
  return (
    <>
      <PageHead
        title={`Termos de Uso e Condições | ${COMPANY_INFO.brandName}`}
        description="Condições gerais de utilização do site e solicitação de orçamento para locação de caçambas."
        path="/termos"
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
              Termos de Uso e Condições Comerciais
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Informações gerais sobre o uso deste site e solicitação de orçamentos.
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-neutral-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-extrabold text-[#151515]">
                1. Finalidade do Site
              </h2>
              <p>
                Este site tem como finalidade apresentar os serviços de locação de caçambas de
                entulho da <strong>{COMPANY_INFO.brandName}</strong> (CNPJ{' '}
                <span className="tabular-nums">{COMPANY_INFO.cnpj}</span>) e facilitar o contato
                direto para solicitação de orçamento pelo WhatsApp{' '}
                <span className="tabular-nums">{formatWhatsAppDisplay(WHATSAPP_NUMBER)}</span>.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-extrabold text-[#151515]">
                2. Orçamentos, Disponibilidade e Prazos
              </h2>
              <p>
                O envio de mensagem pelo WhatsApp inicia o atendimento comercial e não representa
                contratação automática. Valores, disponibilidade de equipamentos, tamanhos, prazos de
                locação (1, 3, 7, 15 dias, mensal ou sob medida), áreas atendidas e horários de
                entrega e retirada são sempre confirmados previamente no orçamento.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-extrabold text-[#151515]">
                3. Resíduos Permitidos e Posicionamento
              </h2>
              <p>
                Os materiais aceitos na caçamba e as orientações sobre local de estacionamento
                seguem as normas aplicáveis e as instruções informadas pela empresa no momento da
                contratação.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
