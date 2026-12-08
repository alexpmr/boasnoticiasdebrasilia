import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { noticiasOrdenadas, resumo } from '../data/noticias';

export async function GET(context: APIContext) {
  const noticias = (await noticiasOrdenadas()).reverse();
  return rss({
    title: 'Boas Notícias de Brasília',
    description: 'Boas notícias e curiosidades sobre Brasília divulgadas pelos jornais da cidade.',
    site: context.site!,
    customData: '<language>pt-br</language>',
    items: noticias.map((n) => ({
      title: `${n.data.numero} – ${n.data.titulo}`,
      link: `/${n.id}/`,
      pubDate: n.data.publicado,
      description: resumo(n.body, 400),
    })),
  });
}
