import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context: { site: URL }) {
  const reviews = (await getCollection('reviews'))
    .filter((r) => !r.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: reviews.map((r) => ({
      title: r.data.title,
      description: r.data.description,
      pubDate: r.data.pubDate,
      link: `/reviews/${r.id}/`,
    })),
  });
}