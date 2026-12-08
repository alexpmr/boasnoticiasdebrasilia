import type { APIRoute } from 'astro';
import { noticiasEm, textoPuro } from '../../data/noticias';
import { TRADUZIDOS, type Idioma } from '../../i18n';

export const getStaticPaths = () => TRADUZIDOS.map((lang) => ({ params: { lang } }));

// Índice de busca de cada idioma, carregado sob demanda.
export const GET: APIRoute = async ({ params }) => {
  const noticias = await noticiasEm(params.lang as Idioma);
  const dados = noticias.map((n) => ({ id: n.id, t: n.titulo, x: textoPuro(n.body) }));
  return new Response(JSON.stringify(dados), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
