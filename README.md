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

As categorias disponíveis (e seus nomes em cada idioma) estão em `src/i18n.ts`.

## Idiomas

O site existe em português (na raiz, `/`) e em inglês, espanhol, francês, italiano e alemão
(`/en/`, `/es/`, `/fr/`, `/it/`, `/de/`). O seletor no topo leva à mesma página no outro idioma.

- **Textos da interface** (menu, botões, categorias, contato, vídeos): `src/i18n.ts`.
- **Página "O site"**: `src/components/sobre/<idioma>.astro`.
- **Notícias traduzidas**: `src/content/traducoes/<idioma>/<mesmo nome da notícia>.md`, só com o
  título e o texto:

  ```markdown
  ---
  titulo: "Title of the story"
  ---
  Translated text. Links para outras notícias levam o prefixo do idioma: [Título](/en/9-slug/).
  ```

Se uma notícia nova ainda não tiver tradução, as versões em outros idiomas mostram o texto em
português até a tradução ser adicionada.

## Estrutura

| Caminho | O que é |
| --- | --- |
| `src/content/noticias/` | As notícias, uma por arquivo |
| `src/content/traducoes/` | Traduções das notícias, uma pasta por idioma |
| `src/views/` | Páginas (inicial, índice, categoria, notícia, o site, contato, vídeos) para qualquer idioma |
| `src/pages/` | Rotas: português na raiz e `[lang]/` para os demais idiomas; RSS e índices de busca |
| `src/i18n.ts` | Idiomas, textos da interface e nomes das categorias |
| `src/components/Indice.astro` | Lista com busca e filtro por categoria |
| `src/styles/global.css` | Cores, tipografia e layout |
| `public/media/` | Anexos herdados do site antigo |
| `scripts/migrate-wp.mjs` | Importação feita a partir do WordPress (não precisa rodar de novo) |
| `astro.config.mjs` | Configuração e redirecionamentos de endereços antigos |

## Publicação (Hostinger)

Trabalhe e faça commits à vontade: cada push só compila o site, para avisar de erros. O site
no ar só muda quando você publica:

1. No GitHub, abra **Actions → Publicar site**.
2. Clique em **Run workflow**, escolha a branch `main` e confirme.

O workflow gera o site e grava o resultado (conteúdo de `dist/`) no branch **`site`**. O Git do
Hostinger acompanha esse branch e publica no `public_html` automaticamente.

Configuração no hPanel (**Sites → Gerenciar → Avançado → Git**, uma vez só, com
`public_html` vazio):

| Campo | Valor |
| --- | --- |
| Repositório | `alexpmr/boasnoticiasdebrasilia` |
| Branch | `site` |
| Diretório | `public_html` (em branco, se o campo for relativo a ele) |
| Auto-deployment | ligado |

Não aponte o Hostinger para a `main`: ela tem o código-fonte, não o site pronto.

`public/.htaccess` configura o servidor: página 404, HTTPS sem `www`, redirecionamentos 301
dos endereços antigos do WordPress, cache e bloqueio da pasta `.git`.
