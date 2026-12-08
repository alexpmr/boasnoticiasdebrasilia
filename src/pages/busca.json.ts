import type { APIRoute } from 'astro';
import { noticiasOrdenadas, textoPuro } from '../data/noticias';

// Índice de busca carregado sob demanda pela página inicial.
export const GET: APIRoute = async () => {
  const noticias = await noticiasOrdenadas();
  const dados = noticias.map((n) => ({
    id: n.id,
    n: n.data.numero,
    t: n.data.titulo,
    x: textoPuro(n.body),
  }));
  return new Response(JSON.stringify(dados), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
