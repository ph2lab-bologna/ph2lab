(() => {
  'use strict';
  const data = JSON.parse(document.getElementById('catalogueData').textContent);
  const products = new Map(data.products.map(p => [p.id, p]));
  const grid = document.getElementById('products');
  const cards = [...grid.querySelectorAll('.product-card')];
  const chips = [...document.querySelectorAll('.chip')];
  const search = document.getElementById('search');
  const condition = document.getElementById('condition');
  const sort = document.getElementById('sort');
  const dialog = document.getElementById('productDialog');
  const params = new URLSearchParams(location.search);
  let category = Object.hasOwn(data.categories, params.get('categoria')) ? params.get('categoria') : 'all';
  let opener = null;
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('it');
  const money = cents => new Intl.NumberFormat('it-IT', {style: 'currency', currency: 'EUR'}).format(cents / 100);

  function applyFilters() {
    const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const card of cards) {
      const p = products.get(card.dataset.id);
      const categoryMatch = category === 'all' || (category === 'usato' ? p.category !== 'lampade' : p.category === category);
      const conditionMatch = condition.value === 'all' || (condition.value === 'new' ? p.isNew : !p.isNew);
      const text = normalize([p.title, p.brand, p.condition, p.size, data.categories[p.category], 'ZL-' + p.id].join(' '));
      card.hidden = !(categoryMatch && conditionMatch && words.every(word => text.includes(word)));
      if (!card.hidden) visible++;
    }
    const ordered = [...cards].sort((a, b) => {
      const pa = products.get(a.dataset.id), pb = products.get(b.dataset.id);
      if (sort.value === 'price-asc') return pa.priceCents - pb.priceCents;
      if (sort.value === 'price-desc') return pb.priceCents - pa.priceCents;
      if (sort.value === 'title') return pa.title.localeCompare(pb.title, 'it');
      return cards.indexOf(a) - cards.indexOf(b);
    });
    grid.append(...ordered);
    chips.forEach(chip => chip.setAttribute('aria-pressed', String(chip.dataset.category === category)));
    document.getElementById('results').textContent = `${visible} ${visible === 1 ? 'articolo' : 'articoli'}`;
    document.getElementById('empty').hidden = visible !== 0;
    const url = new URL(location.href);
    if (category === 'all') url.searchParams.delete('categoria'); else url.searchParams.set('categoria', category);
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }

  function reset() {
    category = 'all'; search.value = ''; condition.value = 'all'; sort.value = 'selection'; applyFilters();
  }

  function setContact(p) {
    const url = `https://ph2lab.com/zelab/?articolo=${p.id}`;
    const text = `Ciao, mi interessa ${p.title} (rif. ZL-${p.id}), prezzo indicato ${money(p.priceCents)}. Vorrei sapere se è disponibile e concordare pagamento e consegna.\n\n${url}`;
    document.getElementById('detailWhatsapp').href = `https://wa.me/${data.settings.whatsapp}?text=${encodeURIComponent(text)}`;
    document.getElementById('detailEmail').href = `mailto:${data.settings.email}?subject=${encodeURIComponent('ZeLab — ' + p.title)}&body=${encodeURIComponent(text)}`;
  }

  function openProduct(id, button) {
    const p = products.get(id);
    if (!p) return;
    opener = button || null;
    document.getElementById('detailTitle').textContent = p.title;
    document.getElementById('detailCategory').textContent = data.categories[p.category];
    document.getElementById('detailPrice').textContent = money(p.priceCents);
    const specs = document.getElementById('detailSpecs');
    specs.replaceChildren();
    const details = {'Condizioni': p.condition, ...(p.brand ? {'Marca': p.brand} : {}), ...(p.size ? {'Taglia': p.size} : {}), ...p.details, 'Riferimento': 'ZL-' + p.id};
    for (const [label, value] of Object.entries(details)) {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = label; dd.textContent = value; specs.append(dt, dd);
    }
    document.getElementById('detailDescription').textContent = p.description || 'Per conoscere tutti i dettagli, vedere altre fotografie o verificare la disponibilità, contattaci indicando il riferimento di questo articolo.';
    const safety = document.getElementById('detailSafety');
    safety.textContent = p.safety || ''; safety.hidden = !p.safety;
    const photo = document.getElementById('detailPhoto'), thumbs = document.getElementById('thumbnails');
    photo.src = p.images[0]; photo.alt = p.title; photo.classList.remove('photo-unavailable');
    thumbs.replaceChildren();
    p.images.forEach((src, index) => {
      const thumb = document.createElement('button'), image = document.createElement('img');
      thumb.type = 'button'; thumb.setAttribute('aria-label', `Fotografia ${index + 1} di ${p.title}`); thumb.setAttribute('aria-pressed', String(index === 0));
      image.src = src; image.alt = ''; thumb.append(image);
      thumb.addEventListener('click', () => { photo.src = src; photo.classList.remove('photo-unavailable'); [...thumbs.children].forEach(t => t.setAttribute('aria-pressed', String(t === thumb))); });
      thumbs.append(thumb);
    });
    thumbs.hidden = p.images.length < 2;
    document.getElementById('detailSource').href = p.sourceUrl;
    setContact(p);
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('dialog-open');
    dialog.scrollTop = 0;
    const url = new URL(location.href); url.searchParams.set('articolo', id);
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }

  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    const url = new URL(location.href); url.searchParams.delete('articolo');
    history.replaceState(null, '', url.pathname + url.search + url.hash);
    if (opener && !opener.closest('[hidden]')) opener.focus();
  });
  document.getElementById('closeDialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  document.querySelectorAll('[data-product]').forEach(button => button.addEventListener('click', () => openProduct(button.dataset.product, button)));
  chips.forEach(chip => chip.addEventListener('click', () => { category = chip.dataset.category; applyFilters(); }));
  search.addEventListener('input', applyFilters);
  condition.addEventListener('change', applyFilters);
  sort.addEventListener('change', applyFilters);
  document.getElementById('reset').addEventListener('click', reset);
  document.getElementById('emptyReset').addEventListener('click', reset);
  document.getElementById('searchForm').addEventListener('submit', event => { event.preventDefault(); applyFilters(); });
  document.querySelectorAll('img').forEach(image => image.addEventListener('error', () => { image.alt = 'Foto non disponibile — contattaci per altre immagini'; image.classList.add('photo-unavailable'); }));
  applyFilters();
  if (params.get('articolo')) openProduct(params.get('articolo'));
})();
