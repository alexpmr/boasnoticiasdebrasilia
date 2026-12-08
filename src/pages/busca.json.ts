import type { APIRoute } from 'astro';
import { noticiasRecentes, textoPuro } from '../data/noticias';

// Índice de busca carregado sob demanda pela página inicial.
export const GET: APIRoute = async () => {
  const noticias = await noticiasRecentes();
  const dados = noticias.map((n) => ({
    id: n.id,
    t: n.data.titulo,
    x: textoPuro(n.body),
  }));
  return new Response(JSON.stringify(dados), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
