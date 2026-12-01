/**
 * Gerenciador central de TODAS as fotografias do site (Hero, Banners, Cartões e Galeria).
 *
 * Todas as imagens abaixo utilizam as fotografias reais enviadas para o projeto em /public/assets/aistudio/.
 * Para adicionar ou trocar fotos futuras pelo GitHub + Cloudflare Pages:
 * 1. Envie os novos arquivos para public/assets/aistudio/ ou public/images/cacambas/
 * 2. Atualize os caminhos abaixo e faça commit/push para o GitHub.
 */

export type GalleryCategory = 'todas' | 'obra' | 'reforma' | 'transporte' | 'estacionada';

export interface SectionImageAsset {
  src: string;
  alt: string;
  /** true indica imagem ilustrativa de prévia; false indica foto real da empresa */
  isIllustrativePreview: boolean;
}

/**
 * Imagens das seções fixas e fundos do site.
 */
export const SECTION_IMAGES = {
  /** Banner escuro intermediário ("PRECISANDO DE UMA CAÇAMBA?") */
  conversionBanner: {
    src: '/assets/aistudio/Caminh_o_Munck_com_Ca_amba_Amarela-4_a396f142.png',
    alt: 'Caminhão poliguindaste transportando caçamba amarela em via urbana',
    isIllustrativePreview: false,
  },
  /** Cartões da seção Tamanhos de Caçambas */
  sizeMenor: {
    src: '/assets/aistudio/P_tio_industrial_com_ca_ambas_amarelas-4_ec5e74fc.png',
    alt: 'Caçambas amarelas estacionadas no pátio da empresa',
    isIllustrativePreview: false,
  },
  sizeIntermediaria: {
    src: '/assets/aistudio/P_tio_Industrial_com_Ca_ambas_Amarelas-2_970a464b.png',
    alt: 'Caçambas metálicas amarelas organizadas no pátio operacional',
    isIllustrativePreview: false,
  },
  sizeMaior: {
    src: '/assets/aistudio/P_tio_Industrial_com_Caminh_o_e_Ca_ambas_Amarelas-5_afb1a433.png',
    alt: 'Pátio operacional com caminhão e caçambas amarelas alinhadas',
    isIllustrativePreview: false,
  },
  /** Cartões da seção Períodos de Locação */
  period1Dia: {
    src: '/assets/aistudio/Caminh_o_Munck_com_Ca_amba_Amarela-4_a396f142.png',
    alt: 'Caminhão transportando caçamba amarela para atendimento de 1 dia',
    isIllustrativePreview: false,
  },
  period3Dias: {
    src: '/assets/aistudio/Ca_amba_Amarela_em_Rua_Residencial-1_be780d19.png',
    alt: 'Caçamba amarela estacionada em rua residencial diante de imóvel',
    isIllustrativePreview: false,
  },
  period7Dias: {
    src: '/assets/aistudio/Ca_amba_amarela_diante_de_obra_inacabada-5_c2bf2792.png',
    alt: 'Caçamba amarela instalada diante de obra residencial em andamento',
    isIllustrativePreview: false,
  },
  period15Dias: {
    src: '/assets/aistudio/Caminh_es_industriais_no_p_tio_ensolarado-3_9d298143.png',
    alt: 'Caminhões equipados com caçambas amarelas para locação de 15 dias',
    isIllustrativePreview: false,
  },
  periodMensal: {
    src: '/assets/aistudio/P_tio_Industrial_com_Caminh_o_e_Ca_ambas_Amarelas-5_afb1a433.png',
    alt: 'Pátio operacional com caminhão e caçambas amarelas para atendimento mensal',
    isIllustrativePreview: false,
  },
  periodPersonalizado: {
    src: '/assets/aistudio/P_tio_industrial_com_ca_ambas_amarelas-3_2b95ede8.png',
    alt: 'Conjunto de caçambas metálicas amarelas disponíveis para períodos sob consulta',
    isIllustrativePreview: false,
  },
  /** Cartões da seção Para Que Serve a Caçamba */
  serviceObra: {
    src: '/assets/aistudio/Ca_amba_amarela_diante_de_obra_inacabada-5_c2bf2792.png',
    alt: 'Caçamba amarela diante de obra de construção civil',
    isIllustrativePreview: false,
  },
  serviceReforma: {
    src: '/assets/aistudio/Ca_amba_Amarela_em_Rua_Residencial-1_be780d19.png',
    alt: 'Caçamba amarela posicionada em rua residencial para reforma',
    isIllustrativePreview: false,
  },
  serviceEntulho: {
    src: '/assets/aistudio/Ca_amba_Amarela_com_Entulho_na_Rua-2_15b95c66.png',
    alt: 'Caçamba amarela com entulho de obra e reforma para retirada',
    isIllustrativePreview: false,
  },
} satisfies Record<string, SectionImageAsset>;

export interface GalleryPhoto {
  id: string;
  order: number;
  src: string;
  alt: string;
  title: string;
  description: string;
  category: Exclude<GalleryCategory, 'todas'>;
  /** A foto com isPrimary: true é usada como imagem de fundo do banner principal (Hero) */
  isPrimary?: boolean;
  /** true indica imagem ilustrativa de prévia; false indica foto real da empresa */
  isIllustrativePreview: boolean;
  width: number;
  height: number;
}

export const GALLERY_CATEGORY_LABELS: Record<GalleryCategory, string> = {
  todas: 'Todas',
  obra: 'Em Obra',
  reforma: 'Reformas',
  transporte: 'Transporte',
  estacionada: 'Equipamentos',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'foto-01',
    order: 1,
    src: '/assets/aistudio/Ca_amba_amarela_diante_de_obra_inacabada-5_c2bf2792.png',
    alt: 'Caçamba amarela estacionada diante de obra residencial para coleta de entulho',
    title: 'Caçamba em obra residencial',
    description: 'Caçamba amarela posicionada em frente à construção para coleta de resíduos.',
    category: 'obra',
    isPrimary: true,
    isIllustrativePreview: false,
    width: 1024,
    height: 1024,
  },
  {
    id: 'foto-02',
    order: 2,
    src: '/assets/aistudio/Ca_amba_Amarela_em_Rua_Residencial-1_be780d19.png',
    alt: 'Caçamba amarela estacionada em rua residencial pronta para carregamento',
    title: 'Caçamba em rua residencial',
    description: 'Equipamento estacionado com faixas refletivas para reforma residencial.',
    category: 'reforma',
    isIllustrativePreview: false,
    width: 1024,
    height: 1024,
  },
  {
    id: 'foto-03',
    order: 3,
    src: '/assets/aistudio/Caminh_o_Munck_com_Ca_amba_Amarela-4_a396f142.png',
    alt: 'Caminhão poliguindaste transportando caçamba amarela em rua urbana',
    title: 'Transporte de caçamba com caminhão',
    description: 'Caminhão equipado para entrega e retirada da caçamba no local combinado.',
    category: 'transporte',
    isIllustrativePreview: false,
    width: 1024,
    height: 1024,
  },
  {
    id: 'foto-04',
    order: 4,
    src: '/assets/aistudio/Ca_amba_Amarela_com_Entulho_na_Rua-2_15b95c66.png',
    alt: 'Caçamba amarela carregada com entulho de alvenaria e reforma na rua',
    title: 'Coleta de entulho de reforma',
    description: 'Caçamba utilizada para descarte organizado de restos de alvenaria e obra.',
    category: 'reforma',
    isIllustrativePreview: false,
    width: 1024,
    height: 1024,
  },
  {
    id: 'foto-05',
    order: 5,
    src: '/assets/aistudio/Caminh_es_industriais_no_p_tio_ensolarado-3_9d298143.png',
    alt: 'Dois caminhões poliguindaste estacionados no pátio operacional',
    title: 'Caminhões no pátio operacional',
    description: 'Veículos preparados para movimentação e transporte de caçambas.',
    category: 'transporte',
    isIllustrativePreview: false,
    width: 1024,
    height: 1024,
  },
  {
    id: 'foto-06',
    order: 6,
    src: '/assets/aistudio/P_tio_Industrial_com_Caminh_o_e_Ca_ambas_Amarelas-5_afb1a433.png',
    alt: 'Pátio com caminhão branco e fileira de caçambas amarelas',
    title: 'Pátio com caminhão e caçambas',
    description: 'Estrutura operacional com caminhão e caçambas prontas para locação.',
    category: 'estacionada',
    isIllustrativePreview: false,
    width: 1024,
    height: 1024,
  },
  {
    id: 'foto-07',
    order: 7,
    src: '/assets/aistudio/P_tio_Industrial_com_Ca_ambas_Amarelas-2_970a464b.png',
    alt: 'Caçambas metálicas amarelas alinhadas em pátio aberto',
    title: 'Caçambas alinhadas no pátio',
    description: 'Equipamentos metálicos organizados no pátio da empresa.',
    category: 'estacionada',
    isIllustrativePreview: false,
    width: 1024,
    height: 1024,
  },
  {
    id: 'foto-08',
    order: 8,
    src: '/assets/aistudio/P_tio_industrial_com_ca_ambas_amarelas-4_ec5e74fc.png',
    alt: 'Caçambas amarelas estacionadas sob área coberta no pátio',
    title: 'Área coberta de equipamentos',
    description: 'Caçambas estacionadas em área de manutenção e preparo.',
    category: 'estacionada',
    isIllustrativePreview: false,
    width: 1024,
    height: 1024,
  },
  {
    id: 'foto-09',
    order: 9,
    src: '/assets/aistudio/P_tio_industrial_com_ca_ambas_amarelas-3_2b95ede8.png',
    alt: 'Conjunto de caçambas amarelas em pátio operacional',
    title: 'Equipamentos disponíveis no pátio',
    description: 'Vista lateral das caçambas metálicas amarelas estacionadas.',
    category: 'estacionada',
    isIllustrativePreview: false,
    width: 1024,
    height: 1024,
  },
  {
    id: 'foto-10',
    order: 10,
    src: '/assets/aistudio/P_tio_Industrial_com_Cont_ineres_Amarelos-1_248fe8c2.png',
    alt: 'Entrada do pátio operacional com caçambas amarelas visíveis',
    title: 'Base operacional',
    description: 'Acesso ao pátio de armazenamento e movimentação das caçambas.',
    category: 'obra',
    isIllustrativePreview: false,
    width: 1024,
    height: 1024,
  },
];

export function getOrderedGalleryPhotos(): GalleryPhoto[] {
  return [...GALLERY_PHOTOS].sort((a, b) => a.order - b.order);
}

export function getPrimaryHeroPhoto(): GalleryPhoto {
  const ordered = getOrderedGalleryPhotos();
  return ordered.find((p) => p.isPrimary) ?? ordered[0];
}

export function hasConfirmedRealPhotos(): boolean {
  return GALLERY_PHOTOS.length > 0 && GALLERY_PHOTOS.every((p) => !p.isIllustrativePreview);
}
