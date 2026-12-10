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

Trabalhe e faça commits à vontade: pushes comuns só compilam o site, para avisar de erros. O site
no ar só muda quando você publica. Alternativamente, um commit explícito na `main` cuja mensagem comece com `Publicar site: ` também aciona a publicação após build bem-sucedido.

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

## Estatísticas de acesso (/stats/)

Painel **público** (sem senha, só leitura) em
[boasnoticiasdebrasilia.com.br/stats/](https://boasnoticiasdebrasilia.com.br/stats/), feito em PHP + SQLite,
sem cookies. É o pacote reutilizável do Mountain Bike Brasília, em `public/stats/` (o Astro copia a pasta como
está para `dist/stats/`, inclusive os `.htaccess`).

- **Coleta**: `public/stats/beacon.js`, incluído em todas as páginas pelo layout `src/layouts/Base.astro`, envia
  para `stats/hit.php` cada página aberta (caminho, título, origem, largura da tela, idioma) e, ao sair, o tempo em
  que ela ficou visível. Robôs e navegadores automatizados são descartados.
- **Dados**: ficam em `../bndb-stats/`, ao lado do `public_html` (ou, se não der, em `stats/dados/`, bloqueada por
  `.htaccess` e fora do Git). O IP é guardado sem o último número e nunca é exibido. A base de localização
  (DB-IP, gratuita) é baixada sozinha uma vez por mês.
- **Configuração**: só `public/stats/config.php` é próprio deste site (nome, domínio, pasta de dados, cores). Os
  demais arquivos do pacote não devem ser alterados aqui.
- **Não contar o próprio navegador**: abra `/stats/`, vá em "Sobre estes dados" e clique em "Não contar os
  acessos deste navegador" (repita em cada navegador/aparelho seu).
- `/stats/` fica fora dos buscadores (`robots.txt` e cabeçalho `X-Robots-Tag`). Precisa de PHP com `pdo_sqlite`
  e `.htaccess`, como a Hostinger compartilhada; não funciona no `npm run dev` nem no `npm run preview`.

## Imagens editoriais

O banner usa fotografias licenciadas do Wikimedia Commons, com créditos e links de licença visíveis. Os ícones temáticos são ilustrações vetoriais locais. As notícias sem foto usam uma ilustração identificada, sem sugerir que seja registro fotográfico do fato. Para uma fotografia real, obtenha permissão/licença, armazene o arquivo otimizado em `public/media/noticias/` e acrescente ao frontmatter da notícia:

```yaml
imagem:
  src: /media/noticias/exemplo.webp
  alt: "Descrição objetiva do conteúdo da foto"
  credito: "Nome do fotógrafo / fonte e licença"
  largura: 1200
  altura: 675
```

Use as dimensões reais e mantenha o crédito e as condições da licença. Não copie imagens de jornais ou use fotografias genéricas como se retratassem a notícia.

Imagens locais com crédito explícito no início do Markdown também são reaproveitadas automaticamente na página inicial, sem duplicação na notícia.

### Fotografias da capa

- Ponte JK: [Eric Gaba (Sting)](https://commons.wikimedia.org/wiki/File:Brasilia_JK_bridge_1.jpg), [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/).
- Os Candangos: [José Cruz/Agência Brasil](https://commons.wikimedia.org/wiki/File:Os_Candangos.jpg), [CC BY 3.0 BR](https://creativecommons.org/licenses/by/3.0/br/).

As fotos são exibidas com recorte visual CSS e carregadas da Wikimedia Commons. A arte vetorial local permanece como fundo de reserva. Para independência de serviços externos, baixar os originais licenciados em `public/media/` e atualizar os caminhos na página inicial.

### Acervo ilustrado

O manifesto `src/data/artes.json` associa cada matéria histórica à sua capa local em `public/media/artes/`. São 197 composições vetoriais editoriais com motivos escolhidos por assunto, não fotografias nem recriações documentais. As imagens já creditadas em Markdown ou frontmatter têm prioridade. As miniaturas do índice usam lazy loading. As artes não alteram o texto nem as datas das matérias.

### Fotografias temáticas do acervo

`src/data/temas-fotograficos.json` contém uma consulta editorial específica por slug. Na publicação explícita, `node scripts/fotos-editoriais.mjs` consulta Wikimedia Commons, aceita apenas fotografias com metadados de licença permitida, crédito e origem, armazena arquivos locais e gera o manifesto de fotos. Fotos temáticas são identificadas como ilustrativas; não comprovam o evento da matéria. Quando não há foto elegível ou a rede falha, permanece a arte vetorial. A seleção automatizada ainda exige revisão humana de adequação antes de tratar imagens como documentais. Os arquivos gerados são publicados no branch `site`.
