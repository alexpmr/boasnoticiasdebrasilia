# Boas Notícias de Brasília

Site estático da coletânea [boasnoticiasdebrasilia.com.br](https://boasnoticiasdebrasilia.com.br):
boas notícias e curiosidades sobre Brasília divulgadas pelos jornais da cidade, selecionadas por
Charles Rodrigues. Feito com [Astro](https://astro.build); substitui o antigo site em WordPress
mantendo os mesmos endereços.

## Rodar no computador

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera o site em dist/
```

## Adicionar ou editar uma notícia

Cada notícia é um arquivo Markdown em `src/content/noticias/`. O nome do arquivo é o endereço
da página (`200-nova-noticia.md` vira `/200-nova-noticia/`).

```markdown
---
numero: 200
titulo: "Título da notícia"
categorias: [cultura, qualidade-de-vida]
publicado: 2026-12-08
---
Texto da notícia, com **negrito** e _itálico_. (Fonte, jornal, data)
```

As categorias disponíveis estão em `src/data/categorias.ts`.

## Estrutura

| Caminho | O que é |
| --- | --- |
| `src/content/noticias/` | As notícias, uma por arquivo |
| `src/pages/` | Página inicial, notícia, categoria, vídeos, o site, contato, RSS e índice de busca |
| `src/components/Indice.astro` | Lista numerada com busca e filtro por categoria |
| `src/styles/global.css` | Cores, tipografia e layout |
| `public/media/` | Anexos herdados do site antigo |
| `scripts/migrate-wp.mjs` | Importação feita a partir do WordPress (não precisa rodar de novo) |
| `astro.config.mjs` | Configuração e redirecionamentos de endereços antigos |

## Publicação

O workflow `.github/workflows/deploy.yml` compila o site a cada pull request e publica no
GitHub Pages a cada alteração na branch `main`. Para ativar:

1. Em **Settings → Pages**, escolha **Source: GitHub Actions**.
2. O arquivo `public/CNAME` já define o domínio `boasnoticiasdebrasilia.com.br`.
3. No provedor de DNS do domínio, aponte o domínio para o GitHub Pages
   ([instruções](https://docs.github.com/pt/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)):
   registros `A` do domínio raiz para `185.199.108.153`, `185.199.109.153`, `185.199.110.153`
   e `185.199.111.153`, e `CNAME` de `www` para `alexpmr.github.io`.

O conteúdo de `dist/` também funciona em qualquer hospedagem estática (Netlify, Vercel,
Cloudflare Pages ou a hospedagem atual).
