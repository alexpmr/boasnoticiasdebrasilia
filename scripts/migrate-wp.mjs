// Importa o conteúdo do antigo site WordPress para arquivos Markdown.
// Uso: npm run migrate   (precisa de acesso a boasnoticiasdebrasilia.com.br)
//
// Gera src/content/noticias/<slug>.md e baixa as imagens para
// public/wp-content/uploads/, mantendo os mesmos endereços do site antigo.
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import TurndownService from 'turndown';

const ORIGIN = 'https://boasnoticiasdebrasilia.com.br';
const API = `${ORIGIN}/wp-json/wp/v2`;
const OUT = 'src/content/noticias';

// Posts duplicados no WordPress: ficam de fora e viram redirecionamentos
// (veja astro.config.mjs).
const SKIP_IDS = new Set([
  80, // 12-transplantes-de-rins (vazio; o texto está em 12-transplantes-de-rins-2)
  403, // 124-bengala-...-deficiente-2 (cópia do 124 original)
]);
// Posts sem número no título.
const NUMBER_OVERRIDES = { 'festas-juninas': 199 };

async function getAll(type) {
  const items = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`${API}/${type}?per_page=100&page=${page}`);
    if (res.status === 400) break; // página além do fim
    if (!res.ok) throw new Error(`${type} página ${page}: HTTP ${res.status}`);
    // O servidor anexa um comentário HTML depois do JSON; raw_decode equivalente:
    const text = await res.text();
    items.push(...JSON.parse(text.slice(0, text.lastIndexOf(']') + 1)));
    if (page >= Number(res.headers.get('x-wp-totalpages'))) break;
  }
  return items;
}

const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const turndown = new TurndownService({
  headingStyle: 'atx',
  bulletListMarker: '-',
  emDelimiter: '_',
  strongDelimiter: '**',
});

const siteUrl = /https?:\/\/(?:www\.)?boasnoticiasdebrasilia\.com\.br/gi;
const uploads = new Set();

function toMarkdown(html) {
  for (const [, url] of html.matchAll(/(?:src|href)="(https?:\/\/(?:www\.)?boasnoticiasdebrasilia\.com\.br\/(?:wp-content\/uploads|media)\/[^"]+)"/gi)) {
    uploads.add(url.replace(siteUrl, ''));
  }
  const cleaned = html
    .replace(siteUrl, '')
    .replace(/<p>(?:\s|&nbsp;| )*<\/p>/g, '');
  return turndown
    .turndown(cleaned)
    .replace(/ /g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function splitTitle(raw, slug) {
  const title = decode(raw).trim();
  const m = title.match(/^(\d+)\s*[-–—.]*\s*(.*)$/s);
  if (m) return { numero: Number(m[1]), titulo: m[2].replace(/(?<!\.)\.$/, '').trim() };
  return { numero: NUMBER_OVERRIDES[slug], titulo: title };
}

const [posts, categories] = await Promise.all([getAll('posts'), getAll('categories')]);
const catSlug = new Map(categories.map((c) => [c.id, c.slug]));

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const notes = [];
for (const post of posts) {
  if (SKIP_IDS.has(post.id)) continue;
  const { numero, titulo } = splitTitle(post.title.rendered, post.slug);
  if (numero === undefined) throw new Error(`Post sem número: ${post.slug}`);
  const fm = [
    '---',
    `numero: ${numero}`,
    `titulo: ${JSON.stringify(titulo)}`,
    `categorias: [${post.categories.map((id) => catSlug.get(id)).join(', ')}]`,
    `publicado: ${post.date.slice(0, 10)}`,
    `wpId: ${post.id}`,
    '---',
    '',
  ].join('\n');
  notes.push({ slug: post.slug, fm, body: toMarkdown(post.content.rendered) });
}

// Baixa imagens e anexos. Os que não existem mais no servidor antigo
// (já estavam quebrados lá) são retirados do texto.
const missing = new Set();
for (const path of uploads) {
  const res = await fetch(ORIGIN + path);
  if (!res.ok) {
    console.warn(`Arquivo não encontrado no site antigo: ${path} (HTTP ${res.status})`);
    missing.add(path);
    continue;
  }
  const dest = join('public', decodeURI(path));
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
}
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function dropMissing(md) {
  for (const path of missing) {
    const p = esc(path);
    md = md
      .replace(new RegExp(`\\[!\\[(?:\\\\.|[^\\]])*\\]\\(${p}(?: "[^"]*")?\\)\\]\\([^)]*\\)`, 'g'), '')
      .replace(new RegExp(`\\[!\\[(?:\\\\.|[^\\]])*\\]\\([^)]*\\)\\]\\(${p}(?: "[^"]*")?\\)`, 'g'), '')
      .replace(new RegExp(`!\\[(?:\\\\.|[^\\]])*\\]\\(${p}(?: "[^"]*")?\\)`, 'g'), '');
  }
  return md.replace(/[ \t]+\n/g, '\n').replace(/ {2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

for (const { slug, fm, body } of notes) {
  await writeFile(join(OUT, `${slug}.md`), fm + dropMissing(body) + '\n');
}

console.log(`${notes.length} notícias gravadas em ${OUT}; ${uploads.size - missing.size} arquivos baixados.`);
