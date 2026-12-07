import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('scriptorium', (p) => !p.data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: 'Scriptorium · Amanyire Daniel',
    description: 'Essays, notes and stories on faith, AI and innovation.',
    site: context.site,
    trailingSlash: false,
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.date, description: p.data.summary, link: `/scriptorium/${p.id}` })),
  });
}
