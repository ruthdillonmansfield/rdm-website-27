// npm run seo  →  reports/seo.md
// Reads the built site (run `npm run build` first) and lists every page's search title,
// meta description, canonical and indexability, then flags anything worth fixing.
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const pages = [];
const walk = (dir) => readdirSync(dir).forEach((f) => {
  const p = join(dir, f);
  if (statSync(p).isDirectory()) walk(p);
  else if (f.endsWith('.html')) pages.push(p);
});
walk(DIST);

const pick = (html, re) => (html.match(re)?.[1] ?? '').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const exists = (path) => {
  const clean = decodeURI(path.split('#')[0].split('?')[0]);
  return existsSync(join(DIST, clean, 'index.html')) || existsSync(join(DIST, clean)) || clean === '/';
};

const rows = [];
const issues = [];
const titles = new Map();
for (const file of pages.sort()) {
  const html = readFileSync(file, 'utf8');
  const url = '/' + file.slice(DIST.length + 1).replace(/index\.html$/, '').replace(/\.html$/, '');
  const title = pick(html, /<title>([^<]*)<\/title>/);
  const desc = pick(html, /<meta name="description" content="([^"]*)"/);
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const noindex = /<meta name="robots" content="noindex"/.test(html) && !/^\/(404|gone|contact\/thanks)/.test(url);
  const robots = /<meta name="robots" content="noindex"/.test(html) ? 'no' : 'yes';
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  const body = html.split('<main id="main">')[1]?.split('</main>')[0] ?? '';
  const words = body.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const noAlt = (body.match(/<img(?![^>]*\balt[\s=>])[^>]*>/g) || []).length;
  const broken = [...body.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]).filter((h) => !h.startsWith('//') && !exists(h));
  rows.push({ url, title, desc, canonical, robots, words });
  if (!/^\/(404|gone|contact\/thanks)/.test(url)) {
    if (title.length > 65) issues.push(`${url}: title is ${title.length} characters (aim for 65 or fewer)`);
    if (desc.length < 70 || desc.length > 165) issues.push(`${url}: description is ${desc.length} characters (aim for 70 to 165)`);
    if (h1s !== 1) issues.push(`${url}: ${h1s} h1 headings (should be 1)`);
    if (titles.has(title)) issues.push(`${url}: same title as ${titles.get(title)}`);
    titles.set(title, url);
  }
  if (noAlt) issues.push(`${url}: ${noAlt} image(s) with no alt attribute`);
  [...new Set(broken)].forEach((b) => issues.push(`${url}: broken internal link ${b}`));
}

const esc = (s) => String(s).replace(/\|/g, '\\|');
const lines = [
  `# SEO report`,
  ``,
  `${rows.length} pages. Generated ${new Date().toISOString().slice(0, 16).replace('T', ' ')} from the built site.`,
  ``,
  `## Things to look at (${issues.length})`,
  ``,
  ...(issues.length ? issues.map((i) => `- ${i}`) : ['Nothing to fix.']),
  ``,
  `## Every page`,
  ``,
  `| URL | Search title | Len | Meta description | Len | Indexed | Words |`,
  `|---|---|---|---|---|---|---|`,
  ...rows.map((r) => `| ${r.url} | ${esc(r.title)} | ${r.title.length} | ${esc(r.desc)} | ${r.desc.length} | ${r.robots} | ${r.words} |`),
  ``,
];
mkdirSync('reports', { recursive: true });
writeFileSync('reports/seo.md', lines.join('\n'));
console.log(`reports/seo.md: ${rows.length} pages, ${issues.length} things to look at`);
