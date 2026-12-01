import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, AlertTriangle } from 'lucide-react';
import { COMPANY_INFO } from '../config/siteConfig';
import { useSite } from '../context/SiteContext';
import { WhatsAppButton } from './WhatsAppButton';

const NAV_ITEMS = [
  { label: 'Galeria', hash: '#galeria' },
  { label: 'Tamanhos', hash: '#tamanhos' },
  { label: 'Períodos', hash: '#periodos' },
  { label: 'Serviços', hash: '#servicos' },
  { label: 'Dúvidas', hash: '#faq' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isPrePublication, openPrePubChecklist } = useSite();
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchorClick = (hash: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
      setTimeout(() => {
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {isPrePublication && (
        <div className="bg-[#FFC400] text-[#151515] px-4 py-1.5 text-xs font-medium border-b border-black/10">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                Modo pré-publicação: configure WhatsApp, dados comerciais e fotos reais antes de
                veicular anúncios.
              </span>
            </div>
            <button
              type="button"
              onClick={openPrePubChecklist}
              className="font-bold underline underline-offset-2 hover:text-black whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver pendências
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zona 1: Wordmark em linha única */}
          <Link
            to="/"
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#151515] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] rounded"
          >
            {COMPANY_INFO.brandName}
          </Link>

          {/* Zona 2: Links de navegação limpos */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#292929]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.hash}
                href={`/${item.hash}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick(item.hash);
                }}
                className="hover:text-[#151515] hover:underline underline-offset-4 decoration-[#FFC400] decoration-2 transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zona 3: Ação principal WhatsApp + Menu mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <WhatsAppButton
                label="FALAR COM ATENDIMENTO"
                origin="header"
                size="sm"
                message="Olá! Vi o site de locação de caçambas e gostaria de solicitar um orçamento."
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#151515] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-neutral-200 px-4 py-4 space-y-2 shadow-lg">
            <nav aria-label="Menu móvel" className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.hash}
                  href={`/${item.hash}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick(item.hash);
                  }}
                  className="px-3 py-2.5 text-sm font-semibold text-[#151515] rounded-lg hover:bg-[#F5F5F5] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <Link
                to="/contato"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-semibold text-[#151515] rounded-lg hover:bg-[#F5F5F5] transition-colors"
              >
                Contato
              </Link>
            </nav>
            <div className="pt-2 sm:hidden">
              <WhatsAppButton
                label="SOLICITAR ORÇAMENTO"
                origin="header"
                size="md"
                fullWidth
              />
            </div>
          </div>
        )}
      </header>
    </>
  );
}
