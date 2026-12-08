import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { noticiasRecentes, resumo } from '../data/noticias';

export async function GET(context: APIContext) {
  const noticias = await noticiasRecentes();
  return rss({
    title: 'Boas Notícias de Brasília',
    description: 'Boas notícias e curiosidades sobre Brasília divulgadas pelos jornais da cidade.',
    site: context.site!,
    customData: '<language>pt-br</language>',
    items: noticias.map((n) => ({
      title: n.data.titulo,
      link: `/${n.id}/`,
      pubDate: n.data.publicado,
      description: resumo(n.body, 400),
    })),
  });
}
