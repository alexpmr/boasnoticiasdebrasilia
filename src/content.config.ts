import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const noticias = defineCollection({
  // O nome do arquivo é o endereço da notícia (o mesmo do site antigo).
  loader: glob({
    pattern: '*.md',
    base: './src/content/noticias',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    numero: z.number().int().positive(),
    titulo: z.string(),
    categorias: z.array(z.string()).default([]),
    publicado: z.coerce.date(),
    wpId: z.number().optional(),
  }),
});

// Traduções: src/content/traducoes/<idioma>/<mesmo nome da notícia>.md
const traducoes = defineCollection({
  loader: glob({
    pattern: '*/*.md',
    base: './src/content/traducoes',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({ titulo: z.string() }),
});

export const collections = { noticias, traducoes };
