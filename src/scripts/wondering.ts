// "Currently wondering": cycles through the questions in the data-qs attribute.
document.querySelectorAll<HTMLElement>('[data-wondering]').forEach((box) => {
  const qs: { text: string; href: string; label: string }[] = JSON.parse(box.dataset.qs || '[]');
  const text = box.querySelector('[data-q-text]');
  const link = box.querySelector<HTMLAnchorElement>('[data-q-link]');
  const btn = box.querySelector('[data-q-next]');
  let i = 0;
  btn?.addEventListener('click', () => {
    i = (i + 1) % qs.length;
    if (text) text.textContent = qs[i].text;
    if (link) {
      link.href = qs[i].href;
      if (link.dataset.qLink === 'label') link.textContent = `Read: ${qs[i].label}`;
    }
  });
});
