// Turns the writing blocks used in posts into HTML.
//
//   :::key[Optional label]      a highlighted "key info" box
//   :::quote{cite="Who said it"} a big pull quote
//   :::figure                   an image, with everything after it as the caption
//   :::caption                  a caption on its own
//   :::eg                       numbered/labelled example sentences, one per paragraph ("A: ...", "P1 ...")
//   :::define[Term]             a formal definition: optional explanation, then the formula as the last line
//   :hl[text]                   highlighted text inside a paragraph
//   :credit[text]               a small credit line, used inside captions
//   ::youtube{id="VIDEO_ID"}    an embedded YouTube video
//
// Anything that looks like a directive but isn't one of these is left as plain text,
// so a stray colon in a sentence can never break a post.
import { visit } from 'unist-util-visit';
import { toString } from 'mdast-util-to-string';

const h = (node, tag, props = {}) => {
  const data = node.data || (node.data = {});
  data.hName = tag;
  data.hProperties = props;
};

export function remarkBlocks() {
  return (tree) => {
    visit(tree, (node, index, parent) => {
      if (node.type === 'containerDirective') {
        const label = node.children[0]?.data?.directiveLabel ? node.children.shift() : null;
        switch (node.name) {
          case 'key': {
            h(node, 'aside', { className: ['keybox'] });
            if (label) {
              node.children.unshift({ type: 'paragraph', data: { hName: 'p', hProperties: { className: ['keybox-label'] } }, children: label.children });
            }
            return;
          }
          case 'quote': {
            // long quotes get a smaller size so they stay readable
            const words = toString(node).split(/\s+/).filter(Boolean).length;
            h(node, 'blockquote', { className: words > 35 ? ['pull', 'pull-long'] : ['pull'] });
            const cite = node.attributes?.cite;
            if (cite) node.children.push({ type: 'paragraph', data: { hName: 'p', hProperties: { className: ['pull-cite'] } }, children: [{ type: 'text', value: cite }] });
            return;
          }
          case 'figure': {
            h(node, 'figure', { className: ['fig'] });
            // image and caption written on consecutive lines end up in one paragraph: split them
            const p0 = node.children[0];
            if (node.children.length === 1 && p0?.type === 'paragraph' && ['image', 'html'].includes(p0.children[0]?.type) && p0.children.length > 1) {
              const [img, ...cap] = p0.children;
              if (cap[0]?.type === 'text') cap[0] = { ...cap[0], value: cap[0].value.replace(/^\s+/, '') };
              node.children = [{ type: 'paragraph', children: [img] }, { type: 'paragraph', children: cap }];
            }
            const [first, ...rest] = node.children;
            if (rest.length) {
              node.children = [first, { type: 'paragraph', data: { hName: 'figcaption' }, children: rest.flatMap((p) => (p.children ? p.children : [p])) }];
            }
            return;
          }
          case 'eg': {
            // each paragraph is one example; a leading label like "A:", "B*:", "C′:" or "P1" is pulled out
            h(node, 'div', { className: ['eg'] });
            node.children.forEach((para) => {
              if (para.type !== 'paragraph') return;
              const formal = /[∀∃□◇→↔∧∨¬⊢]|^[A-Z][a-z]$/.test(toString(para));
              h(para, 'p', { className: formal ? ['eg-line', 'eg-formal'] : ['eg-line'] });
              const first = para.children[0];
              const m = first?.type === 'text' && first.value.match(/^([A-Z]\d?[*′!]*):?\s+/);
              if (m) {
                first.value = first.value.slice(m[0].length);
                // label in one column, the whole sentence (with any italics) in the other
                para.children = [
                  { type: 'emphasis', data: { hName: 'span', hProperties: { className: ['eg-label'] } }, children: [{ type: 'text', value: m[1] }] },
                  { type: 'emphasis', data: { hName: 'span', hProperties: { className: ['eg-text'] } }, children: para.children },
                ];
              } else {
                para.data.hProperties.className.push('eg-plain');
              }
            });
            return;
          }
          case 'define': {
            // the last paragraph is the formula; anything before it is the plain-English explanation
            h(node, 'div', { className: ['define'] });
            const kids = node.children;
            const formula = kids.pop();
            if (formula) h(formula, 'p', { className: ['define-formula'] });
            kids.forEach((k) => k.type === 'paragraph' && h(k, 'p', { className: ['define-note'] }));
            const head = [];
            if (label && formula && toString(formula).includes('≜')) head.push({ type: 'paragraph', data: { hName: 'p', hProperties: { className: ['define-term'] } }, children: label.children });
            else if (label) head.push({ type: 'paragraph', data: { hName: 'p', hProperties: { className: ['define-term'] } }, children: [...label.children, { type: 'text', value: ' ' }, { type: 'emphasis', data: { hName: 'span', hProperties: { className: ['define-eq'], ariaHidden: 'true' } }, children: [{ type: 'text', value: '≜' }] }] });
            node.children = [...head, ...kids, ...(formula ? [formula] : [])];
            return;
          }
          case 'caption': {
            h(node, 'p', { className: ['caption'] });
            node.children = node.children.flatMap((p) => (p.children ? p.children : [p]));
            return;
          }
        }
        // unknown block: leave the contents as they are
        if (label) node.children.unshift(label);
        h(node, 'div');
        return;
      }
      if (node.type === 'textDirective') {
        if (node.name === 'hl') return h(node, 'mark', { className: ['hl'] });
        if (node.name === 'credit') return h(node, 'span', { className: ['credit'] });
        // not ours: put the text back exactly as written
        const text = ':' + node.name + (node.children.length ? '[' + toString(node) + ']' : '');
        parent.children.splice(index, 1, { type: 'text', value: text });
        return index;
      }
      if (node.type === 'leafDirective') {
        if (node.name === 'youtube' && node.attributes?.id) {
          const id = node.attributes.id;
          h(node, 'div', { className: ['video'] });
          node.children = [{
            type: 'html',
            value: `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${node.attributes.title || 'YouTube video'}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`,
          }];
          return;
        }
        const text = '::' + node.name + (node.children.length ? '[' + toString(node) + ']' : '');
        parent.children.splice(index, 1, { type: 'paragraph', children: [{ type: 'text', value: text }] });
        return index;
      }
    });
  };
}
