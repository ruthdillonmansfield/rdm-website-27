import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';
import { SITE } from '../data/site';
export async function GET(context: { site: URL }) {
  const posts = await getPosts();
  return rss({
    title: 'Ruth Dillon-Mansfield: my corner of curiosity',
    description: 'Writing on philosophy, science, business and tech.',
    site: context.site ?? SITE.url,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/posts/${p.data.slug}/`, categories: [p.data.topic, ...p.data.tags] })),
  });
}
