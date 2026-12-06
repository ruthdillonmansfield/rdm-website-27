import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import yaml from '@rollup/plugin-yaml';
import remarkDirective from 'remark-directive';
import { unified } from '@astrojs/markdown-remark';
import { remarkBlocks } from './src/lib/remark-blocks.mjs';
import { remarkAds } from './src/lib/remark-ads.mjs';
import { readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';

// lastmod for each post in the sitemap: its updated date, or its publish date
const lastmod = {};
for (const dir of readdirSync('./src/content/posts')) {
  try {
    const fm = parse(readFileSync(`./src/content/posts/${dir}/index.md`, 'utf8').split('---')[1]);
    lastmod[`https://ruth-dm.co.uk/posts/${fm.slug}/`] = new Date(fm.updated ?? fm.date).toISOString();
  } catch {}
}

export default defineConfig({
  site: 'https://ruth-dm.co.uk',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  image: { domains: ['res.cloudinary.com'] },
  markdown: {
    processor: unified({ remarkPlugins: [remarkDirective, remarkBlocks, remarkAds] }),
    shikiConfig: { theme: 'github-light' },
  },
  vite: { plugins: [yaml()] },
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|gone|thanks)\/?$/.test(page),
      serialize: (item) => (lastmod[item.url] ? { ...item, lastmod: lastmod[item.url] } : item),
    }),
  ],
});
