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

## Publicação (Hostinger)

Trabalhe e faça commits à vontade: o site no ar só muda quando você publica.

1. A cada push na `main`, o workflow `.github/workflows/deploy.yml` gera o site e grava o
   resultado (conteúdo de `dist/`) no branch **`site`**. Isso não publica nada. Em outros
   branches e pull requests ele só compila, para avisar de erros.
2. Para publicar, abra no hPanel **Sites → Gerenciar → Avançado → Git** e clique em
   **Deploy** no repositório configurado.

Configuração no hPanel (uma vez só, com `public_html` vazio):

| Campo | Valor |
| --- | --- |
| Repositório | `alexpmr/boasnoticiasdebrasilia` |
| Branch | `site` |
| Diretório | `public_html` (deixe em branco, se o campo for relativo a ele) |
| Auto-deployment | desligado (para publicar só quando quiser) |

Não aponte o Hostinger para a `main`: ela tem o código-fonte, não o site pronto.

`public/.htaccess` configura o servidor: página 404, HTTPS sem `www`, redirecionamentos 301
dos endereços antigos do WordPress, cache e bloqueio da pasta `.git`.
