import { getCollection, type CollectionEntry } from 'astro:content';
import type { Idioma } from '../i18n';

export const CONTATO = 'Alex Rodrigues';
export const EMAIL = 'alexpmr@gmail.com';

/** Todas as notícias, da mais recente para a mais antiga. */
export async function noticiasRecentes() {
  const todas = await getCollection('noticias');
  // O número herdado do site antigo só serve para ordenar por data de inclusão.
  return todas.sort((a, b) => b.data.numero - a.data.numero);
}

/** Todas as notícias em ordem alfabética de título. */
export async function noticiasAlfabeticas() {
  const todas = await getCollection('noticias');
  return todas.sort((a, b) => a.data.titulo.localeCompare(b.data.titulo, 'pt-BR'));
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

export type Noticia = {
  id: string;
  titulo: string;
  body: string;
  categorias: string[];
  numero: number;
  /** Entrada a renderizar (a tradução, quando existe). */
  entrada: CollectionEntry<'noticias'> | CollectionEntry<'traducoes'>;
  traduzida: boolean;
};

/** Notícias no idioma pedido, da mais recente para a mais antiga.
 *  Sem tradução, cai no original em português. */
export async function noticiasEm(lang: Idioma): Promise<Noticia[]> {
  const originais = await noticiasRecentes();
  const traducoes =
    lang === 'pt' ? new Map() : new Map((await getCollection('traducoes')).map((t) => [t.id, t]));
  return originais.map((n) => {
    const t = traducoes.get(`${lang}/${n.id}`);
    return {
      id: n.id,
      titulo: t?.data.titulo ?? n.data.titulo,
      body: t?.body ?? n.body ?? '',
      categorias: n.data.categorias,
      numero: n.data.numero,
      entrada: t ?? n,
      traduzida: Boolean(t),
    };
  });
}

export const emOrdemAlfabetica = (lista: Noticia[], lang: Idioma) =>
  [...lista].sort((a, b) => a.titulo.localeCompare(b.titulo, lang));
