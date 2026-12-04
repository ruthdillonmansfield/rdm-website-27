import type { APIRoute } from 'astro';
import { getPosts } from '../../lib/posts';
import { postImage } from '../../lib/og';
import { TOPICS, type Topic } from '../../data/site';

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((p) => ({ params: { slug: p.data.slug }, props: { title: p.data.title, topic: p.data.topic } }));
}
export const GET: APIRoute = async ({ props }) => {
  const img = await postImage(props.title, props.topic, TOPICS[props.topic as Topic].color);
  return new Response(img, { headers: { 'Content-Type': 'image/png' } });
};
