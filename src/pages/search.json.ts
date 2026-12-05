import { getPosts, cardDate } from '../lib/posts';
import { formatDate } from '../lib/dates';
export async function GET() {
  const posts = await getPosts();
  const items = posts.map((p) => ({ t: p.data.title, d: p.data.description, s: p.data.slug, c: p.data.topic, g: p.data.tags, y: (cardDate(p).updated ? 'Updated ' : '') + formatDate(cardDate(p).date) }));
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
}
