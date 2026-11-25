import { getCollection, type CollectionEntry } from 'astro:content';
import blog from '../data/blog.json';

export type ArticleEntry = CollectionEntry<'articles'>;

export interface Article {
  slug: string;
  title: string;
  blurb: string;
  topic: string;
  date: string;
  dateLabel: string;
  minutes: number;
  app: string;
  image: { src: string; alt: string; width: number; height: number };
  entry: ArticleEntry;
}

export const dateLabel = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/** App articles, newest first. */
export async function appArticles(): Promise<Article[]> {
  const entries = await getCollection('articles');
  return entries
    .map((e) => ({
      slug: e.id,
      title: e.data.title,
      blurb: e.data.blurb,
      topic: e.data.topic,
      date: e.data.datePublished,
      dateLabel: dateLabel(e.data.datePublished),
      minutes: Math.max(1, Math.round((e.body ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).length / 220)),
      app: e.data.app,
      image: e.data.image,
      entry: e,
    }))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

/** The older posts about APIs and automation. */
export const developerPosts = blog.posts;
