import { getCollection, type CollectionEntry } from 'astro:content';
import { SURPRISE } from '../data/site';
type Post = CollectionEntry<'posts'>;

// Where a post sits in lists: its listDate if you've set one, otherwise when it was first published.
// `updated` (the byline and Google's modified date) never moves a post on its own.
export const listedOn = (p: Post): Date => p.data.listDate ?? p.data.date;
// Whether a card should say "Updated …": only when you've moved the post up with listDate.
export const cardDate = (p: Post): { date: Date; updated: boolean } =>
  p.data.listDate ? { date: p.data.updated ?? p.data.listDate, updated: true } : { date: p.data.date, updated: false };

// Published posts, newest first by listedOn.
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => listedOn(b).valueOf() - listedOn(a).valueOf());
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
    .sort((a, b) => b.score - a.score || listedOn(b.p).valueOf() - listedOn(a.p).valueOf())
    .slice(0, n)
    .map((x) => x.p);
}

// "Fall down another rabbit hole": something similar, something vaguely similar, something different.
// Each post can name its three in frontmatter (rabbitHole). Anything not named is filled in here:
// similar = closest match in the same category; vaguely similar = next best match by shared tags, any category;
// different = from another category. Philosophy and Science readers get a good post from outside those two
// (where most favourites live); everyone else gets one of the Surprise me favourites.
const FAVE_HEAVY = ['Philosophy', 'Science'];
// Only suggest posts listed from 2020 onwards (a listDate counts), unless they're one of the Surprise me favourites.
export const suggestable = (p: Post) => listedOn(p).getFullYear() >= 2020 || SURPRISE.includes(p.data.slug);

export function rabbitHole(post: Post, everything: Post[]): { label: string; post: Post }[] {
  const all = everything.filter((p) => p.id === post.id || suggestable(p));
  const find = (slug?: string) => {
    if (!slug) return undefined;
    const p = everything.find((x) => x.data.slug === slug);
    if (!p) throw new Error(`rabbitHole in "${post.data.slug}" points at "${slug}", which isn't a published post`);
    if (!suggestable(p)) throw new Error(`rabbitHole in "${post.data.slug}" points at "${slug}", which is from before 2020 and not a favourite. Pick another, or add it to SURPRISE.`);
    return p;
  };
  const chosen = post.data.rabbitHole ?? {};
  const taken = new Set([post.id]);
  const take = (p?: Post) => { if (p) taken.add(p.id); return p; };
  const free = (p: Post) => !taken.has(p.id);
  const sim = take(find(chosen.similar));
  const vag = take(find(chosen.vaguelySimilar));
  const dif = take(find(chosen.different));
  const ranked = related(post, all, all.length).filter(free);
  const similar = sim ?? take(ranked.find((p) => p.data.topic === post.data.topic) ?? ranked[0]);
  const vaguely = vag ?? take(ranked.filter(free)[0]);
  const pool = FAVE_HEAVY.includes(post.data.topic)
    ? all.filter((p) => !FAVE_HEAVY.includes(p.data.topic))
    : SURPRISE.map((s) => all.find((p) => p.data.slug === s)).filter((p): p is Post => !!p && p.data.topic !== post.data.topic);
  const different = dif ?? take(pool.filter(free)[0] ?? all.find(free));
  return [
    { label: 'Something similar', post: similar },
    { label: 'Something vaguely similar', post: vaguely },
    { label: 'Something different', post: different },
  ].filter((x): x is { label: string; post: Post } => !!x.post);
}

export const titleTag = (p: Post) => p.data.seoTitle ?? p.data.title;
export const metaDescription = (p: Post) => p.data.seoDescription ?? p.data.description;
