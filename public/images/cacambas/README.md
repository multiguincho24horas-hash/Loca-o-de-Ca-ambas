# Pasta de Fotografias Reais das Caçambas

Coloque nesta pasta (`public/images/cacambas/`) as fotografias reais dos equipamentos e caminhões da empresa.

## Recomendações para otimização e performance mobile:
1. Prefira formatos modernos **WebP** ou **AVIF** (com fallback `.jpg` se necessário).
2. Dimensões sugeridas:
   - Banner principal (Hero): `1920x1080` (proporção 16:9), máximo ~250 KB.
   - Galeria e cartões: `1200x900` (proporção 4:3), máximo ~180 KB.
3. Após adicionar os arquivos aqui, abra `src/config/galleryConfig.ts` e substitua os caminhos de prévia pelos caminhos reais, por exemplo:
   `/images/cacambas/cacamba-obra-01.webp`
   e defina `isIllustrativePreview: false`.
