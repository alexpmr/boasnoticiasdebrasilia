import { getCollection } from 'astro:content';

export const CONTATO = 'Alex Rodrigues';
export const EMAIL = 'alexpmr@gmail.com';

/** Todas as notícias, na ordem da coletânea. */
export async function noticiasOrdenadas() {
  const todas = await getCollection('noticias');
  return todas.sort((a, b) => a.data.numero - b.data.numero);
}

/** Texto corrido sem Markdown, para busca e resumos. */
export function textoPuro(md = '') {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_#>`]/g, '')
    .replace(/\\([[\]_*])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resumo(md = '', limite = 220) {
  const t = textoPuro(md);
  if (t.length <= limite) return t;
  return t.slice(0, t.lastIndexOf(' ', limite)).replace(/[,;:.–-]+$/, '') + '…';
}
