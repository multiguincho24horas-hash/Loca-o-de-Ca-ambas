/**
 * Arquivo central de configuração do site.
 *
 * IMPORTANTE — ESTADO DE PRÉ-PUBLICAÇÃO:
 * Não insira dados fictícios. Preencha os campos abaixo exclusivamente
 * com as informações reais da empresa antes de publicar e anunciar no Google Ads.
 */

export const WHATSAPP_NUMBER = ''; // Exemplo após confirmação: '5511999999999' (DDI + DDD + número, sem símbolos)

export const SITE_STATUS = {
  /** Defina como false somente após preencher todos os dados reais, fotos próprias e revisão legal */
  isPrePublication: true,
  /** Exibe legenda discreta identificando imagens ilustrativas de prévia */
  showIllustrativeLabelsInPreview: true,
};

export interface CompanyInfo {
  /** Nome fantasia ou marca provisória neutra */
  brandName: string;
  /** Razão social oficial (obrigatório para transparência Google Ads) */
  legalName: string;
  /** CNPJ real da empresa */
  cnpj: string;
  /** Endereço comercial completo */
  address: string;
  /** Telefone comercial formatado */
  phone: string;
  /** E-mail comercial oficial */
  email: string;
  /** Cidade e bairros/regiões efetivamente atendidos */
  serviceArea: string;
  /** Horário real de atendimento */
  businessHours: string;
  /** Domínio oficial para tag canonical (ex: https://www.suaempresa.com.br) */
  canonicalDomain: string;
}

export const COMPANY_INFO: CompanyInfo = {
  brandName: 'Locação de Caçambas',
  legalName: '',
  cnpj: '',
  address: '',
  phone: '',
  email: '',
  serviceArea: '',
  businessHours: '',
  canonicalDomain: '',
};

export interface TrackingConfig {
  /** ID do Google Tag Manager (ex: GTM-XXXXXXX) */
  gtmId: string;
  /** ID do Google Analytics 4 (ex: G-XXXXXXXXXX) */
  ga4Id: string;
  /** ID de conversão do Google Ads (ex: AW-XXXXXXXXX) */
  googleAdsId: string;
  /** Rótulo de conversão do Google Ads (ex: AbCdEfGhIjKlMnOpQrSt) */
  googleAdsConversionLabel: string;
  /** Ativa sinalização de consentimento compatível com Google Consent Mode v2 */
  enableConsentModeV2: boolean;
}

export const TRACKING_CONFIG: TrackingConfig = {
  gtmId: '',
  ga4Id: '',
  googleAdsId: '',
  googleAdsConversionLabel: '',
  enableConsentModeV2: true,
};

export interface DumpsterSizeOption {
  id: string;
  title: string;
  /** Preencher somente com capacidade real confirmada (ex: "4 m³") */
  confirmedCapacityLabel: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  /** Indique true quando a categoria e a capacidade forem confirmadas pela empresa */
  confirmedAvailable: boolean;
  /** Mantém exibição estrutural em pré-publicação para conferência de layout */
  showInPrePublication: boolean;
  whatsappMessage: string;
}

export const DUMPSTER_SIZES: DumpsterSizeOption[] = [
  {
    id: 'menor',
    title: 'Caçamba Menor',
    confirmedCapacityLabel: '',
    shortDescription: 'Opção compacta para pequenas retiradas de entulho e espaços reduzidos.',
    image: '/src/assets/images/cacamba_reforma_urbana_1796099255062.jpg',
    imageAlt: 'Caçamba compacta estacionada em área residencial durante reforma',
    confirmedAvailable: false,
    showInPrePublication: true,
    whatsappMessage:
      'Olá! Gostaria de saber quais tamanhos de caçambas menores estão disponíveis para locação.',
  },
  {
    id: 'intermediaria',
    title: 'Caçamba Intermediária',
    confirmedCapacityLabel: '',
    shortDescription: 'Alternativa equilibrada para reformas residenciais e etapas de obra.',
    image: '/src/assets/images/cacamba_estacionada_angulo_1796099256300.jpg',
    imageAlt: 'Caçamba metálica amarela de porte intermediário estacionada',
    confirmedAvailable: false,
    showInPrePublication: true,
    whatsappMessage:
      'Olá! Gostaria de saber quais tamanhos de caçambas estão disponíveis e consultar o orçamento.',
  },
  {
    id: 'maior',
    title: 'Caçamba Maior Porte',
    confirmedCapacityLabel: '',
    shortDescription: 'Estrutura voltada para demandas maiores de obras e construção civil.',
    image: '/src/assets/images/cacamba_obra_comercial_1796099256976.jpg',
    imageAlt: 'Caçamba de maior porte posicionada em canteiro de obra civil',
    confirmedAvailable: false,
    showInPrePublication: true,
    whatsappMessage:
      'Olá! Gostaria de consultar a disponibilidade de caçambas maiores para obra.',
  },
];

export interface RentalPeriodOption {
  id: '1_dia' | '3_dias' | '7_dias';
  daysNumber: string;
  daysUnit: string;
  title: string;
  description: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  /** Defina como true somente após confirmar que este período é oferecido comercialmente */
  confirmedAvailable: boolean;
  showInPrePublication: boolean;
  whatsappMessage: string;
  trackingOrigin: 'periodo_1_dia' | 'periodo_3_dias' | 'periodo_7_dias';
}

export const RENTAL_PERIODS: RentalPeriodOption[] = [
  {
    id: '1_dia',
    daysNumber: '1',
    daysUnit: 'DIA',
    title: 'CAÇAMBA POR 1 DIA',
    description: 'Uma opção para necessidades pontuais de retirada de entulho.',
    ctaLabel: 'CONSULTAR 1 DIA',
    image: '/src/assets/images/cacamba_caminhao_transporte_1796099256293.jpg',
    imageAlt: 'Caminhão transportando caçamba amarela para atendimento de curta duração',
    confirmedAvailable: false,
    showInPrePublication: true,
    whatsappMessage: 'Olá! Gostaria de consultar o aluguel de uma caçamba por 1 dia.',
    trackingOrigin: 'periodo_1_dia',
  },
  {
    id: '3_dias',
    daysNumber: '3',
    daysUnit: 'DIAS',
    title: 'CAÇAMBA POR 3 DIAS',
    description: 'Uma alternativa para pequenas obras e reformas.',
    ctaLabel: 'CONSULTAR 3 DIAS',
    image: '/src/assets/images/cacamba_reforma_urbana_1796099255062.jpg',
    imageAlt: 'Caçamba amarela posicionada para reforma residencial',
    confirmedAvailable: false,
    showInPrePublication: true,
    whatsappMessage: 'Olá! Gostaria de consultar o aluguel de uma caçamba por 3 dias.',
    trackingOrigin: 'periodo_3_dias',
  },
  {
    id: '7_dias',
    daysNumber: '7',
    daysUnit: 'DIAS',
    title: 'CAÇAMBA POR 7 DIAS',
    description: 'Uma opção para serviços que precisam de mais tempo.',
    ctaLabel: 'CONSULTAR 7 DIAS',
    image: '/src/assets/images/hero_cacamba_obra_1796099254734.jpg',
    imageAlt: 'Caçamba instalada em obra residencial em andamento',
    confirmedAvailable: false,
    showInPrePublication: true,
    whatsappMessage: 'Olá! Gostaria de consultar o aluguel de uma caçamba por 7 dias.',
    trackingOrigin: 'periodo_7_dias',
  },
];

export interface PendingRequirement {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  category: 'comercial' | 'conteudo' | 'ads' | 'legal';
}

export function getPrePublicationChecklist(hasRealGalleryPhotos: boolean): PendingRequirement[] {
  const cleanPhone = WHATSAPP_NUMBER.replace(/\D/g, '');
  return [
    {
      id: 'whatsapp',
      title: 'Configurar WHATSAPP_NUMBER oficial',
      description: 'Inserir o número internacional no arquivo src/config/siteConfig.ts (ex: 5511999999999).',
      completed: cleanPhone.length >= 12,
      category: 'comercial',
    },
    {
      id: 'company-identity',
      title: 'Informar Nome Oficial, Razão Social e CNPJ',
      description: 'Dados obrigatórios para transparência comercial e conformidade no Google Ads.',
      completed: Boolean(COMPANY_INFO.legalName && COMPANY_INFO.cnpj),
      category: 'legal',
    },
    {
      id: 'contact-area',
      title: 'Definir Endereço, E-mail, Telefone e Região de Atendimento',
      description: 'Preencher apenas regiões, horários e canais reais de atendimento.',
      completed: Boolean(
        COMPANY_INFO.address && COMPANY_INFO.email && COMPANY_INFO.serviceArea
      ),
      category: 'comercial',
    },
    {
      id: 'real-photos',
      title: 'Substituir prévias por fotografias reais em public/images/cacambas/',
      description: 'Adicionar fotos próprias dos equipamentos e atualizar src/config/galleryConfig.ts.',
      completed: hasRealGalleryPhotos,
      category: 'conteudo',
    },
    {
      id: 'sizes-periods',
      title: 'Confirmar tamanhos e períodos oferecidos (1, 3 e 7 dias)',
      description: 'Marcar confirmedAvailable: true apenas para categorias e prazos realmente praticados.',
      completed:
        RENTAL_PERIODS.some((p) => p.confirmedAvailable) &&
        DUMPSTER_SIZES.some((s) => s.confirmedAvailable),
      category: 'conteudo',
    },
    {
      id: 'domain-seo',
      title: 'Configurar domínio real, canonical, robots.txt e sitemap.xml',
      description: 'Trocar noindex por indexação pública e informar o domínio definitivo.',
      completed: Boolean(COMPANY_INFO.canonicalDomain) && !SITE_STATUS.isPrePublication,
      category: 'ads',
    },
    {
      id: 'tracking',
      title: 'Inserir IDs reais de Google Ads / GTM / GA4',
      description: 'Configurar TRACKING_CONFIG caso utilize medição de conversões.',
      completed: Boolean(TRACKING_CONFIG.gtmId || TRACKING_CONFIG.googleAdsId),
      category: 'ads',
    },
  ];
}
