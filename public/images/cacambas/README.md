# Como trocar todas as fotos pelas suas (GitHub + Cloudflare Pages)

Você pode substituir todas as imagens de fundo, cartões e galeria sem precisar alterar vários arquivos de código.

## Passo 1: Envie suas fotos para esta pasta no GitHub
Coloque seus arquivos dentro de `public/images/cacambas/` (no GitHub: botão **Add file → Upload files**).

Formatos recomendados:
- `.webp` ou `.jpg` (otimizados, até ~200 KB para carregamento rápido no celular)
- Banner principal (Hero) e banner escuro: proporção horizontal `16:9` (ex: `1920x1080`)
- Galeria e cartões: proporção `4:3` (ex: `1200x900`)

Exemplo de arquivos enviados:
- `public/images/cacambas/hero.webp`
- `public/images/cacambas/banner-cta.webp`
- `public/images/cacambas/foto-01.webp`
- `public/images/cacambas/foto-02.webp`
- `public/images/cacambas/caminhao.webp`

## Passo 2: Atualize os caminhos em um único arquivo
Abra `src/config/galleryConfig.ts` e substitua os caminhos de exemplo pelo caminho da sua pasta:

```ts
src: '/images/cacambas/hero.webp',
isIllustrativePreview: false,
```

> Importante: nos caminhos do código, **não** escreva `public/` na frente — comece direto com `/images/cacambas/...`.

## Passo 3: Publicação automática na Cloudflare Pages
Ao salvar (Commit) no GitHub na branch conectada à Cloudflare Pages, a Cloudflare executa `npm run build` automaticamente e publica as novas fotos no ar em poucos instantes.
