// Builds the 1200×630 share images from the share-image designs.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import postScene from '../components/scenes/share-post.svg?raw';
import homeScene from '../components/scenes/share-home.svg?raw';

const require = createRequire(import.meta.url);
const font = (p: string) => readFileSync(require.resolve(p));
const fonts = [
  { name: 'Fraunces', data: font('@fontsource/fraunces/files/fraunces-latin-600-normal.woff'), weight: 600 as const, style: 'normal' as const },
  { name: 'Instrument Sans', data: font('@fontsource/instrument-sans/files/instrument-sans-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
  { name: 'Instrument Sans', data: font('@fontsource/instrument-sans/files/instrument-sans-latin-600-normal.woff'), weight: 600 as const, style: 'normal' as const },
];
const bg = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
const h = (type: string, style: object, children?: unknown, extra: object = {}) => ({ type, props: { style, children, ...extra } });

async function png(tree: unknown) {
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}

// Blog post: topic chip and title on the left, hills on the right.
// Long titles step down in size so they never run past three or four lines.
export function postImage(title: string, topic: string, dot: string) {
  const size = title.length > 80 ? 64 : title.length > 56 ? 74 : 88;
  return png(h('div', { width: 1200, height: 630, display: 'flex', position: 'relative' }, [
    h('img', { position: 'absolute', left: 0, top: 0, width: 1200, height: 630 }, undefined, { src: bg(postScene), width: 1200, height: 630 }),
    h('div', { position: 'absolute', left: 64, top: 36, width: 780, height: 440, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 26 }, [
      h('div', { display: 'flex', alignSelf: 'flex-start', alignItems: 'center', gap: 12, padding: '10px 22px 10px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.62)', color: '#2B1630', fontFamily: 'Instrument Sans', fontWeight: 600, fontSize: 30 }, [
        h('div', { width: 13, height: 13, borderRadius: 999, background: dot }),
        topic,
      ]),
      h('div', { display: 'flex', color: '#2B1630', fontFamily: 'Fraunces', fontWeight: 600, fontSize: size, lineHeight: 1.02, letterSpacing: '-0.035em' }, title),
    ]),
  ]));
}

// Home, about and other pages: name and line, centred over the sunset.
export function homeImage() {
  return png(h('div', { width: 1200, height: 630, display: 'flex', position: 'relative' }, [
    h('img', { position: 'absolute', left: 0, top: 0, width: 1200, height: 630 }, undefined, { src: bg(homeScene), width: 1200, height: 630 }),
    h('div', { position: 'absolute', left: 0, right: 0, top: 64, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', color: '#2B1630' }, [
      h('div', { fontFamily: 'Fraunces', fontWeight: 600, fontSize: 104, lineHeight: 1, letterSpacing: '-0.04em' }, 'Ruth Dillon-Mansfield'),
      h('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 24, fontFamily: 'Instrument Sans', fontWeight: 500, fontSize: 48, lineHeight: 1.12, letterSpacing: '-0.015em' }, [
        h('div', {}, 'Growth partner to tech'),
        h('div', {}, 'start-ups and scale-ups.'),
      ]),
    ]),
  ]));
}
