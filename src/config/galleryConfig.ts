/**
 * Gerenciador central da galeria de fotografias das caçambas.
 *
 * Como personalizar:
 * 1. Adicione suas fotografias reais na pasta: public/images/cacambas/
 * 2. Atualize o campo `src` para `/images/cacambas/seu-arquivo.webp`
 * 3. Ajuste `order`, `title`, `description`, `alt` e `isPrimary` conforme desejado
 * 4. Altere `isIllustrativePreview` para `false` nas fotos próprias reais
 */

export type GalleryCategory = 'todas' | 'obra' | 'reforma' | 'transporte' | 'estacionada';

export interface GalleryPhoto {
  id: string;
  order: number;
  src: string;
  alt: string;
  title: string;
  description: string;
  category: Exclude<GalleryCategory, 'todas'>;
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
    src: '/src/assets/images/hero_cacamba_obra_1796099254734.jpg',
    alt: 'Caçamba estacionada em frente a obra residencial para coleta de entulho',
    title: 'Caçamba posicionada em obra residencial',
    description: 'Equipamento posicionado para organização de resíduos da construção.',
    category: 'obra',
    isPrimary: true,
    isIllustrativePreview: true,
    width: 1600,
    height: 900,
  },
  {
    id: 'foto-02',
    order: 2,
    src: '/src/assets/images/cacamba_reforma_urbana_1796099255062.jpg',
    alt: 'Caçamba para entulho instalada em entrada residencial durante reforma',
    title: 'Caçamba para reforma residencial',
    description: 'Posicionamento prático para descarte de restos de alvenaria e reforma.',
    category: 'reforma',
    isIllustrativePreview: true,
    width: 1200,
    height: 900,
  },
  {
    id: 'foto-03',
    order: 3,
    src: '/src/assets/images/cacamba_caminhao_transporte_1796099256293.jpg',
    alt: 'Caminhão transportando caçamba metálica amarela em via urbana',
    title: 'Transporte e movimentação de caçamba',
    description: 'Logística de entrega e retirada programada conforme combinação comercial.',
    category: 'transporte',
    isIllustrativePreview: true,
    width: 1200,
    height: 900,
  },
  {
    id: 'foto-04',
    order: 4,
    src: '/src/assets/images/cacamba_estacionada_angulo_1796099256300.jpg',
    alt: 'Vista em ângulo de caçamba metálica amarela vazia e higienizada',
    title: 'Estrutura metálica reforçada',
    description: 'Visualização em ângulo da caçamba preparada para locação.',
    category: 'estacionada',
    isIllustrativePreview: true,
    width: 1200,
    height: 900,
  },
  {
    id: 'foto-05',
    order: 5,
    src: '/src/assets/images/cacamba_obra_comercial_1796099256976.jpg',
    alt: 'Caçamba de entulho posicionada em canteiro de obra comercial de concreto',
    title: 'Caçamba em obra comercial',
    description: 'Apoio à organização de resíduos em canteiros de construção civil.',
    category: 'obra',
    isIllustrativePreview: true,
    width: 1200,
    height: 900,
  },
  {
    id: 'foto-06',
    order: 6,
    src: '/src/assets/images/cacamba_entulho_banner_1796099257342.jpg',
    alt: 'Caçamba metálica para entulho em canteiro ao entardecer',
    title: 'Equipamento em área de construção',
    description: 'Espaço reservado para fotografias de diferentes ângulos e tamanhos.',
    category: 'estacionada',
    isIllustrativePreview: true,
    width: 1600,
    height: 900,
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
  return GALLERY_PHOTOS.some((p) => !p.isIllustrativePreview);
}
