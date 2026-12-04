import { getCollection, type CollectionEntry } from 'astro:content';
import { SURPRISE } from '../data/site';
type Post = CollectionEntry<'posts'>;

// Published posts, newest first (by original publish date).
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Posts that share the most tags, then the same topic, then the newest. Only posts with something in common.
export function related(post: Post, all: Post[], n = 2): Post[] {
  const tags = new Set(post.data.tags);
  return all
    .filter((p) => p.id !== post.id)
    .map((p) => ({
      p,
      score: p.data.tags.filter((t) => tags.has(t)).length * 2 + (p.data.topic === post.data.topic ? 3 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.p.data.date.valueOf() - a.p.data.date.valueOf())
    .slice(0, n)
    .map((x) => x.p);
}

// One post from the Surprise me list, ideally from a different category so it's a genuinely new rabbit hole.
// It's fixed per post (not random on each visit), and the picks are shared out evenly across the list,
// so every favourite gets a similar number of links and the page stays the same for search engines.
export function wildcard(post: Post, all: Post[], exclude: Post[] = []): Post | undefined {
  const picks = SURPRISE.map((s) => all.find((p) => p.data.slug === s)).filter((p): p is Post => !!p);
  const used = new Map(picks.map((p) => [p.id, 0]));
  let chosen: Post | undefined;
  // Walk every post in a fixed order, handing each the least-used eligible favourite, until we reach this one.
  for (const p of [...all].sort((a, b) => a.data.slug.localeCompare(b.data.slug))) {
    const skip = new Set([p.id, ...(p.id === post.id ? exclude : related(p, all, 2)).map((x) => x.id)]);
    const ok = picks.filter((x) => !skip.has(x.id));
    const elsewhere = ok.filter((x) => x.data.topic !== p.data.topic);
    const pool = (elsewhere.length ? elsewhere : ok).sort((a, b) => used.get(a.id)! - used.get(b.id)!);
    const pick = pool[0];
    if (pick) used.set(pick.id, used.get(pick.id)! + 1);
    if (p.id === post.id) { chosen = pick; break; }
  }
  return chosen;
}

export const titleTag = (p: Post) => p.data.seoTitle ?? p.data.title;
export const metaDescription = (p: Post) => p.data.seoDescription ?? p.data.description;
