import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://boasnoticiasdebrasilia.com.br',
  // Mesmo formato de URL do WordPress: /slug-da-noticia/
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  // Endereços do site antigo que não têm mais página própria.
  redirects: {
    // Categorias do WordPress que foram incorporadas a outras.
    '/category/emprego/': '/category/economia/',
    '/category/comunicacao/': '/category/tecnologia/',
    '/category/religiao/': '/category/cultura/',
    '/category/transporte/': '/category/urbanismo/',
    '/category/moradia/': '/category/urbanismo/',
    '/category/uncategorized/': '/indice/',
    '/fotos/': '/',
    '/sobre-o-autor/': '/o-site/',
    '/introducao/': '/o-site/',
    '/feed/': '/rss.xml',
    '/12-transplantes-de-rins/': '/12-transplantes-de-rins-2/',
    '/124-bengala-de-sensor-eletronico-vai-ajudar-deficiente-2/':
      '/124-bengala-de-sensor-eletronico-vai-ajudar-deficiente/',
  },
});
