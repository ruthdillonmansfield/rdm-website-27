import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkDirective from 'remark-directive';
import { unified } from '@astrojs/markdown-remark';
import { remarkBlocks } from './src/lib/remark-blocks.mjs';

export default defineConfig({
  site: 'https://ruth-dm.co.uk',
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { domains: ['res.cloudinary.com'] },
  markdown: {
    processor: unified({ remarkPlugins: [remarkDirective, remarkBlocks] }),
    shikiConfig: { theme: 'github-light' },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|thanks)\/?$/.test(page),
    }),
  ],
});
