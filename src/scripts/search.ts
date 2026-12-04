// Writing page search. Loads the small index on first use and shows matching posts in place of the list.
type Item = { t: string; d: string; s: string; c: string; g: string[]; y: string };
const input = document.querySelector<HTMLInputElement>('[data-search]');
const list = document.querySelector<HTMLElement>('[data-list]');
const out = document.querySelector<HTMLElement>('[data-results]');
const hide = document.querySelectorAll<HTMLElement>('[data-hide-on-search]');
let index: Item[] | null = null;
const colours: Record<string, [string, string]> = JSON.parse(out?.dataset.colours || '{}');
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
async function load() {
  if (!index) index = await (await fetch('/search.json')).json();
  return index!;
}
function card(p: Item) {
  const [c, t] = colours[p.c] || ['#5E6E74', '#F0F3F2'];
  return `<a href="/posts/${p.s}/" class="post"><span class="tag" style="margin: 0; align-self: flex-start; font-size: 13px; padding: 4px 12px 4px 9px; background: ${t}; color: ${c}"><span class="dot" style="background: ${c}"></span>${esc(p.c)}</span><h3 style="margin: 0; font-size: 23px; line-height: 1.22">${esc(p.t)}</h3><p style="margin: 0; font-size: 16px; line-height: 1.5; color: #3d474b">${esc(p.d)}</p><span style="font-size: 14px; color: #5E6E74">${esc(p.y)}</span></a>`;
}
async function run() {
  if (!input || !list || !out) return;
  const q = input.value.trim().toLowerCase();
  if (!q) {
    out.hidden = true; list.hidden = false; hide.forEach((h) => (h.hidden = false));
    return;
  }
  const words = q.split(/\s+/);
  const items = await load();
  const hits = items
    .map((p) => {
      const hay = `${p.t} ${p.d} ${p.g.join(' ')} ${p.c}`.toLowerCase();
      const score = words.every((w) => hay.includes(w)) ? words.reduce((s, w) => s + (p.t.toLowerCase().includes(w) ? 3 : 1), 0) : 0;
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  list.hidden = true; hide.forEach((h) => (h.hidden = true)); out.hidden = false;
  out.innerHTML = hits.length
    ? `<p style="margin: 0 0 32px; color: #5E6E74">${hits.length} ${hits.length === 1 ? 'post' : 'posts'} found</p><div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 48px 32px">${hits.map((h) => card(h.p)).join('')}</div>`
    : `<div style="padding: 24px 0 40px"><h2 style="margin: 0 0 10px; font-size: 32px">No rabbit holes there (yet)</h2><p style="margin: 0; font-size: 17px; color: #3d474b">I haven't written about "${esc(input.value.trim())}". Try another word, or <a href="/contact/">tell me what I should write about</a>.</p></div>`;
}
let timer: number | undefined;
input?.addEventListener('focus', () => { load(); }, { once: true });
input?.addEventListener('input', () => { clearTimeout(timer); timer = window.setTimeout(run, 120); });
