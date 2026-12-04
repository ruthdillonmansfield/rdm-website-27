import { getCollection, type CollectionEntry } from 'astro:content';
type Post = CollectionEntry<'posts'>;

// Published posts, newest first (by original publish date).
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Posts that share the most tags, then the same topic, then the newest.
export function related(post: Post, all: Post[], n = 3): Post[] {
  const tags = new Set(post.data.tags);
  return all
    .filter((p) => p.id !== post.id)
    .map((p) => ({
      p,
      score: p.data.tags.filter((t) => tags.has(t)).length * 2 + (p.data.topic === post.data.topic ? 3 : 0),
    }))
    .sort((a, b) => b.score - a.score || b.p.data.date.valueOf() - a.p.data.date.valueOf())
    .slice(0, n)
    .map((x) => x.p);
}

export const titleTag = (p: Post) => p.data.seoTitle ?? p.data.title;
export const metaDescription = (p: Post) => p.data.seoDescription ?? p.data.description;
