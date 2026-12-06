// Places in-text ad spaces in posts, between two ordinary paragraphs.
//
//   fewer than 8 paragraphs   no in-text ads (the end-of-post ad only)
//   8 to 17 paragraphs        one ad, about 40% of the way down
//   18 or more paragraphs     two ads, about a third and two thirds of the way down
//
// Never in the first or last 3 paragraphs, and never next to a heading, image, box or quote.
// The spaces stay hidden unless the page loads ads (see Base.astro), so staging shows nothing.
const isTextPara = (n) => n?.type === 'paragraph' && n.children.some((c) => c.type === 'text' && c.value.trim());

export function remarkAds() {
  return (tree) => {
    const kids = tree.children;
    const paras = kids.map((n, i) => (isTextPara(n) ? i : -1)).filter((i) => i >= 0);
    const P = paras.length;
    if (P < 8) return;
    const targets = P >= 18 ? [P / 3, (2 * P) / 3] : [P * 0.4];
    // A gap is "after paragraph k" (k counted from 1): the node after it must also be a text paragraph.
    const gaps = [];
    for (let k = 3; k <= P - 3; k++) {
      const i = paras[k - 1];
      if (isTextPara(kids[i + 1])) gaps.push({ k, at: i + 1 });
    }
    const chosen = [];
    for (const t of targets) {
      const best = gaps.filter((g) => !chosen.some((c) => Math.abs(c.k - g.k) < 4)).sort((a, b) => Math.abs(a.k - t) - Math.abs(b.k - t))[0];
      if (best) chosen.push(best);
    }
    chosen.sort((a, b) => b.at - a.at).forEach((g) => kids.splice(g.at, 0, { type: 'html', value: '<div class="ad-slot ad-in" data-ad-in></div>' }));
  };
}
