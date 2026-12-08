import { getCollection } from 'astro:content';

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
    .replace(/^_(Foto|Ilustração):.*$/gm, '')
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

/**
 * Data e hora da publicação, no horário de Brasília: "8/12/2026, às 17h55".
 * Notícias antigas só têm a data (meia-noite UTC): mostra só a data.
 */
export function dataHora(d: Date) {
  const soData = d.getUTCHours() === 0 && d.getUTCMinutes() === 0;
  const fuso = soData ? 'UTC' : 'America/Sao_Paulo';
  const data = d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: fuso });
  if (soData) return data;
  const [h, m] = d
    .toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: fuso })
    .split(':');
  return `${data}, às ${h}h${m}`;
}
