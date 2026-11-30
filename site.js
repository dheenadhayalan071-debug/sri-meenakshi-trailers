const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  cards.forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
}));
document.querySelector('#quote')?.addEventListener('submit', event => {
  event.preventDefault();
  const {product, tractor, job} = Object.fromEntries(new FormData(event.currentTarget));
  const tamil = document.documentElement.lang === 'ta';
  const equipment = event.currentTarget.elements.product.selectedOptions[0].textContent;
  const message = tamil ? ['வணக்கம் ஸ்ரீ மீனாட்சி டிரைலர்ஸ், கருவி பற்றி விசாரிக்கணும்.', `கருவி: ${equipment}`, tractor.trim() && `டிராக்டர்: ${tractor.trim()}`, job.trim() && `வேலை விவரம்: ${job.trim()}`].filter(Boolean).join('\n') : ['Hello Sri Meenakshi Trailers, I would like to enquire about farm equipment.', `Equipment: ${product}`, tractor.trim() && `Tractor: ${tractor.trim()}`, job.trim() && `Job / load / location: ${job.trim()}`].filter(Boolean).join('\n');
  window.location.assign(`https://wa.me/919043377970?text=${encodeURIComponent(message)}`);
});

// Keep normal image links as the fallback for browsers without dialog support.
const photos = [...document.querySelectorAll('.gallery-grid a')];
if (photos.length && typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  const tamil = document.documentElement.lang === 'ta';
  const viewer = document.createElement('dialog');
  viewer.className = 'photo-viewer';
  viewer.setAttribute('aria-label', tamil ? 'படத்தைப் பார்க்க' : 'Equipment photo viewer');
  viewer.innerHTML = `<div class="viewer-bar"><button type="button" data-step="-1" aria-label="${tamil ? 'முந்தைய படம்' : 'Previous photo'}">←</button><span aria-live="polite"></span><button type="button" data-step="1" aria-label="${tamil ? 'அடுத்த படம்' : 'Next photo'}">→</button><form method="dialog"><button type="submit" aria-label="${tamil ? 'மூடுங்க' : 'Close'}">✕</button></form></div><img alt="">`;
  document.body.append(viewer);
  const image = viewer.querySelector('img');
  let current = 0;
  const show = (index) => {
    current = (index + photos.length) % photos.length;
    image.alt = photos[current].querySelector('img').alt;
    image.src = photos[current].href;
    viewer.querySelector('span').textContent = `${image.alt} · ${current + 1}/${photos.length}`;
  };
  photos.forEach((link, index) => link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
    viewer.showModal();
  }));
  viewer.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => show(current + Number(button.dataset.step))));
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}
