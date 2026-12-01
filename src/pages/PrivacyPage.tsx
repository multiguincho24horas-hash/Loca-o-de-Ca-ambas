import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { COMPANY_INFO } from '../config/siteConfig';

export function PrivacyPage() {
  return (
    <>
      <PageHead
        title={`Política de Privacidade | ${COMPANY_INFO.brandName}`}
        description="Política de privacidade, cookies e tratamento de dados referente ao atendimento via WhatsApp e medição de acessos."
        path="/privacidade"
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
              Política de Privacidade
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Documento editável para revisão jurídica antes da publicação comercial.
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-neutral-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-extrabold text-[#151515]">
                1. Controlador dos Dados
              </h2>
              <p>
                Este site é operado por{' '}
                <strong>{COMPANY_INFO.legalName || COMPANY_INFO.brandName}</strong>
                {COMPANY_INFO.cnpj ? `, inscrita no CNPJ ${COMPANY_INFO.cnpj}` : ''}. Caso tenha
                dúvidas sobre privacidade, utilize os canais oficiais informados na página de
                Contato{COMPANY_INFO.email ? ` (${COMPANY_INFO.email})` : ''}.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-extrabold text-[#151515]">
                2. Contato pelo WhatsApp
              </h2>
              <p>
                Este site não coleta formulários extensos nem envia dados pessoais automaticamente.
                Quando o visitante opta por clicar em um botão de WhatsApp, é direcionado ao
                aplicativo ou página externa do WhatsApp para iniciar voluntariamente uma conversa de
                orçamento. O tratamento das mensagens enviadas no WhatsApp segue as condições da
                própria plataforma e o atendimento comercial da empresa.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-extrabold text-[#151515]">
                3. Cookies e Medição de Conversões (Google Consent Mode v2)
              </h2>
              <p>
                Quando ferramentas de análise e medição de anúncios (como Google Tag Manager, Google
                Analytics 4 e Google Ads) estiverem configuradas pelo responsável, os cookies
                opcionais de medição e publicidade permanecem bloqueados por padrão até que você
                manifeste sua escolha no aviso de consentimento.
              </p>
              <p>
                Os eventos técnicos de clique em botões de WhatsApp registram apenas a origem da
                interação na página, sem incluir dados pessoais identificáveis.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-extrabold text-[#151515]">
                4. Direitos do Titular (LGPD)
              </h2>
              <p>
                Nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), o titular pode
                solicitar informações, correção ou eliminação de eventuais dados tratados durante o
                atendimento comercial entrando em contato pelos canais oficiais da empresa após a
                publicação.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
