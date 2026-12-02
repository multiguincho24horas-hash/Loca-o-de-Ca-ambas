import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, WHATSAPP_NUMBER } from '../config/siteConfig';
import { formatWhatsAppDisplay } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#151515] text-white border-t border-white/10 pt-14 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Identificação da empresa */}
          <div className="space-y-3">
            <Link
              to="/"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] rounded-lg"
              aria-label="LOCA CAÇAMBAS — Página inicial"
            >
              <BrandLogo variant="dark" size="md" />
            </Link>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              Locação e aluguel de caçambas de entulho para obras, reformas e construção civil com
              atendimento via WhatsApp.
            </p>
          </div>

          {/* Dados comerciais configurados */}
          <div className="space-y-2.5 text-sm">
            <h2 className="font-display text-sm font-bold text-white tracking-wide">
              Identificação Comercial
            </h2>
            <ul className="space-y-1.5 text-white/70 text-xs sm:text-sm">
              {COMPANY_INFO.legalName && (
                <li>
                  Razão Social: <span className="text-white">{COMPANY_INFO.legalName}</span>
                </li>
              )}
              {COMPANY_INFO.cnpj && (
                <li>
                  CNPJ: <span className="text-white tabular-nums">{COMPANY_INFO.cnpj}</span>
                </li>
              )}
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
                  WhatsApp:{' '}
                  <span className="text-white tabular-nums">
                    {formatWhatsAppDisplay(WHATSAPP_NUMBER)}
                  </span>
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
                to="/termos"
                className="text-white/75 hover:text-[#FFC400] transition-colors w-fit"
              >
                Termos de Uso
              </Link>
              <Link
                to="/informacoes-legais"
                className="text-white/75 hover:text-[#FFC400] transition-colors w-fit"
              >
                Informações Legais
              </Link>
            </nav>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName || COMPANY_INFO.brandName}
            {COMPANY_INFO.cnpj ? ` · CNPJ ${COMPANY_INFO.cnpj}` : ''}.
          </p>
          <p>
            Disponibilidade, valores e condições de locação sujeitos à confirmação no atendimento.
          </p>
        </div>
      </div>
    </footer>
  );
}
