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
    '/indice/': '/',
    '/fotos/': '/',
    '/sobre-o-autor/': '/o-site/',
    '/introducao/': '/o-site/',
    '/feed/': '/rss.xml',
    '/12-transplantes-de-rins/': '/12-transplantes-de-rins-2/',
    '/124-bengala-de-sensor-eletronico-vai-ajudar-deficiente-2/':
      '/124-bengala-de-sensor-eletronico-vai-ajudar-deficiente/',
  },
});
