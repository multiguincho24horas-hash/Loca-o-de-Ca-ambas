import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'como-funciona',
    question: 'Como funciona o aluguel de caçamba?',
    answer:
      'Você consulta as opções de tamanhos e períodos, entra em contato pelo WhatsApp informando o tipo de material e o local desejado, e combina diretamente com a empresa as condições, a entrega e a retirada.',
  },
  {
    id: 'como-solicitar',
    question: 'Como solicitar uma caçamba?',
    answer:
      'Basta tocar em qualquer botão de WhatsApp nesta página para iniciar o atendimento. Informe o endereço da obra ou reforma, o material a ser descartado e o período pretendido para receber o orçamento.',
  },
  {
    id: 'periodos',
    question: 'Quais são os períodos de locação?',
    answer:
      'O site apresenta referências para períodos de 1, 3, 7 e 15 dias, além de locação mensal ou prazos personalizados. A disponibilidade de cada modalidade, eventuais diárias adicionais e condições específicas devem ser confirmadas diretamente no orçamento pelo WhatsApp.',
  },
  {
    id: 'tamanhos',
    question: 'Quais tamanhos de caçambas estão disponíveis?',
    answer:
      'As dimensões, capacidades disponíveis e adequação ao espaço da sua obra variam conforme a operação da empresa. Consulte pelo WhatsApp para verificar os tamanhos disponíveis para o seu atendimento.',
  },
  {
    id: 'preco',
    question: 'Como consultar o preço de uma caçamba?',
    answer:
      'O valor da locação de caçamba depende de fatores como local de entrega, tipo de resíduo, tamanho e período escolhido. Solicite seu orçamento de caçamba pelo WhatsApp para receber as condições atualizadas.',
  },
  {
    id: 'materiais',
    question: 'Quais materiais podem ser colocados na caçamba?',
    answer:
      'Em geral, caçambas de entulho destinam-se a resíduos de construção civil e reformas. Como as regras municipais e operacionais variam, confirme previamente no WhatsApp quais materiais são aceitos antes do carregamento.',
  },
  {
    id: 'entrega-retirada',
    question: 'Como funciona a entrega e retirada?',
    answer:
      'Os horários, prazos, local de estacionamento (via pública ou área interna) e regras de retirada são combinados diretamente com a empresa no momento da confirmação do pedido pelo WhatsApp.',
  },
  {
    id: 'orcamento-whatsapp',
    question: 'Como solicitar orçamento pelo WhatsApp?',
    answer:
      'Clique em “ALUGAR CAÇAMBA AGORA” ou em qualquer botão verde da página. O atendimento receberá sua solicitação para confirmar disponibilidade, área atendida, valores e agendamento.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-12">
          <div className="w-12 h-1 bg-[#FFC400] mb-3 rounded-full" aria-hidden="true" />
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#151515] [text-wrap:balance]">
            PERGUNTAS FREQUENTES
          </h2>
          <p className="mt-2.5 text-base text-neutral-600">
            Respostas diretas sobre a locação de caçamba de entulho e solicitação de orçamento.
          </p>
        </div>

        <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-xl bg-white overflow-hidden">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F5F5F5] transition-colors cursor-pointer"
                >
                  <span className="font-display text-sm sm:text-base font-bold text-[#151515]">
                    <span className="text-neutral-400 mr-2 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#151515] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-neutral-700 leading-relaxed bg-[#F5F5F5]/50"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
