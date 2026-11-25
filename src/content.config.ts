import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** App articles. One Markdown file per article; the older API posts stay in data/blog.json. */
const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string().max(165),
    blurb: z.string(),
    topic: z.string(),
    datePublished: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    dateModified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    /** 16:9 picture for cards and the top of the article. */
    image: z.object({ src: z.string(), alt: z.string(), width: z.number(), height: z.number() }),
    ogImage: z.string(),
    /** catalog id of the app this article is about. */
    app: z.string(),
    appNote: z.string(),
    related: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { articles };
