import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, WHATSAPP_NUMBER } from '../config/siteConfig';
import { useSite } from '../context/SiteContext';

export function Footer() {
  const { isPrePublication, openPrePubChecklist } = useSite();

  return (
    <footer className="bg-[#151515] text-white border-t border-white/10 pt-14 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Identificação da empresa */}
          <div className="space-y-3">
            <Link
              to="/"
              className="font-display text-xl font-extrabold tracking-tight text-white inline-block"
            >
              {COMPANY_INFO.brandName}
            </Link>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              Locação e aluguel de caçambas de entulho para obras, reformas e construção civil com
              atendimento via WhatsApp.
            </p>
            {isPrePublication && (
              <p className="text-xs text-[#FFC400]">
                Versão em pré-publicação — dados comerciais completos devem ser confirmados antes
                da veiculação de anúncios.
              </p>
            )}
          </div>

          {/* Dados comerciais configuráveis (sem dados inventados) */}
          <div className="space-y-2.5 text-sm">
            <h2 className="font-display text-sm font-bold text-white tracking-wide">
              Identificação Comercial
            </h2>
            <ul className="space-y-1.5 text-white/70 text-xs sm:text-sm">
              <li>
                Razão Social:{' '}
                <span className="text-white">
                  {COMPANY_INFO.legalName || 'A configurar antes da publicação'}
                </span>
              </li>
              <li>
                CNPJ:{' '}
                <span className="text-white tabular-nums">
                  {COMPANY_INFO.cnpj || 'A configurar antes da publicação'}
                </span>
              </li>
              {COMPANY_INFO.address && (
                <li>
                  Endereço: <span className="text-white">{COMPANY_INFO.address}</span>
                </li>
              )}
              {COMPANY_INFO.serviceArea && (
                <li>
                  Área de atendimento:{' '}
                  <span className="text-white">{COMPANY_INFO.serviceArea}</span>
                </li>
              )}
              {COMPANY_INFO.email && (
                <li>
                  E-mail: <span className="text-white">{COMPANY_INFO.email}</span>
                </li>
              )}
              {WHATSAPP_NUMBER && (
                <li>
                  WhatsApp: <span className="text-white tabular-nums">{WHATSAPP_NUMBER}</span>
                </li>
              )}
            </ul>
          </div>

          {/* Links institucionais */}
          <div className="space-y-2.5">
            <h2 className="font-display text-sm font-bold text-white tracking-wide">
              Institucional e Transparência
            </h2>
            <nav aria-label="Links institucionais" className="flex flex-col space-y-2 text-sm">
              <Link
                to="/sobre"
                className="text-white/75 hover:text-[#FFC400] transition-colors w-fit"
              >
                Sobre a Empresa
              </Link>
              <Link
                to="/contato"
                className="text-white/75 hover:text-[#FFC400] transition-colors w-fit"
              >
                Contato
              </Link>
              <Link
                to="/privacidade"
                className="text-white/75 hover:text-[#FFC400] transition-colors w-fit"
              >
                Política de Privacidade
              </Link>
              <Link
                to="/informacoes-legais"
                className="text-white/75 hover:text-[#FFC400] transition-colors w-fit"
              >
                Informações Legais
              </Link>
              {isPrePublication && (
                <button
                  type="button"
                  onClick={openPrePubChecklist}
                  className="text-left text-[#FFC400] hover:underline underline-offset-2 text-xs font-semibold pt-1 w-fit cursor-pointer"
                >
                  Checklist de Pré-Publicação
                </button>
              )}
            </nav>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName || COMPANY_INFO.brandName}.
          </p>
          <p>
            Disponibilidade, valores e condições de locação sujeitos à confirmação no atendimento.
          </p>
        </div>
      </div>
    </footer>
  );
}
