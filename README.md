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

Trabalhe e faça commits à vontade: cada push só compila o site para conferir se não há erro.
O site no ar só muda quando você publica:

1. No GitHub, abra **Actions → Publicar no Hostinger**.
2. Clique em **Run workflow**, escolha a branch `main` e confirme.

O workflow (`.github/workflows/deploy.yml`) gera o site e envia o conteúdo de `dist/` por SSH
(rsync) para `domains/boasnoticiasdebrasilia.com.br/public_html` no Hostinger. Arquivos que deixaram de
existir no site são apagados do servidor; a pasta `.well-known` (certificado SSL) é preservada.

Segredos necessários em **Settings → Secrets and variables → Actions** (dados em
hPanel → Avançado → Acesso SSH, com o acesso SSH ativado):

| Segredo | Valor |
| --- | --- |
| `HOSTINGER_SFTP_SERVER` | IP ou host do SSH |
| `HOSTINGER_SFTP_USERNAME` | Usuário SSH (`u…`) |
| `HOSTINGER_SFTP_PASSWORD` | Senha SSH |
| `HOSTINGER_SFTP_PORT` | `65002` (opcional; é o padrão) |

`public/.htaccess` configura o servidor: página 404, HTTPS sem `www`, redirecionamentos 301
dos endereços antigos do WordPress e cache.
