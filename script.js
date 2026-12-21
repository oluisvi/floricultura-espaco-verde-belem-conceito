(() => {
  const cards = [...document.querySelectorAll('.product-card')];
  const filters = [...document.querySelectorAll('.filter-button')];
  const panel = document.querySelector('#selection-panel');
  const toggle = document.querySelector('.selection-toggle');
  const count = document.querySelector('.selection-count');
  const list = document.querySelector('.selected-list');
  const send = document.querySelector('.send-selection');
  const selected = new Set();
  const update = () => {
    count.textContent = String(selected.size);
    list.replaceChildren(...[...selected].map(name => {
      const li = document.createElement('li'); li.textContent = name; return li;
    }));
    send.disabled = selected.size === 0;
    cards.forEach(card => {
      const button = card.querySelector('.save-button');
      const active = selected.has(card.dataset.name);
      button.setAttribute('aria-pressed', String(active));
      button.querySelector('span').textContent = active ? '✓' : '＋';
    });
  };
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => { const active = item === button; item.classList.toggle('is-active', active); item.setAttribute('aria-pressed', String(active)); });
    const category = button.dataset.filter;
    cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
  }));
  cards.forEach(card => card.querySelector('.save-button').addEventListener('click', () => {
    selected.has(card.dataset.name) ? selected.delete(card.dataset.name) : selected.add(card.dataset.name);
    update();
  }));
  toggle?.addEventListener('click', () => {
    const open = panel.hidden; panel.hidden = !open; toggle.setAttribute('aria-expanded', String(open));
    if (open) panel.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  });
  document.querySelector('.clear-selection')?.addEventListener('click', () => { selected.clear(); update(); });
  send?.addEventListener('click', () => {
    const text = `Oi! Vi algumas referências na vitrine da Espaço Verde e queria consultar opções parecidas:\n${[...selected].map(name => `• ${name}`).join('\n')}\n\nSe puderem, me contem o que está disponível no momento. Obrigado(a)!`;
    window.open(`https://wa.me/5591982015283?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  });
  const menu = document.querySelector('.menu-toggle');
  menu?.addEventListener('click', () => {
    const nav = document.querySelector('.mobile-menu');
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open)); if (nav) nav.hidden = !open;
  });
  document.querySelectorAll('.mobile-menu a').forEach(link => link.addEventListener('click', () => {
    menu?.setAttribute('aria-expanded', 'false'); const nav = document.querySelector('.mobile-menu'); if (nav) nav.hidden = true;
  }));
})();
