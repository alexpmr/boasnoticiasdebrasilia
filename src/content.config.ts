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
    // Fotos somente quando houver autorização e crédito editorial.
    imagem: z.object({
      src: z.string().regex(/^\/media\/noticias\/[a-zA-Z0-9][a-zA-Z0-9._-]*\.(webp|jpg|jpeg|png|avif)$/i),
      tipo: z.enum(['foto', 'ilustracao']).default('foto'),
      alt: z.string().min(1),
      credito: z.string().min(1),
      largura: z.number().int().positive(),
      altura: z.number().int().positive(),
    }).optional(),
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
