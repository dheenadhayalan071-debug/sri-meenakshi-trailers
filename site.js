const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  cards.forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
}));
const product = document.querySelector('#product');
document.querySelectorAll('[data-product]').forEach(link => link.addEventListener('click', () => { product.value = link.dataset.product; }));
document.querySelector('#quote').addEventListener('submit', event => {
  event.preventDefault();
  const {product, tractor, job} = Object.fromEntries(new FormData(event.currentTarget));
  const tamil = document.documentElement.lang === 'ta';
  const equipment = event.currentTarget.elements.product.selectedOptions[0].textContent;
  const message = tamil ? ['வணக்கம் ஸ்ரீ மீனாட்சி டிரைலர்ஸ், கருவி பற்றி விசாரிக்கணும்.', `கருவி: ${equipment}`, tractor.trim() && `டிராக்டர்: ${tractor.trim()}`, job.trim() && `வேலை விவரம்: ${job.trim()}`].filter(Boolean).join('\n') : ['Hello Sri Meenakshi Trailers, I would like to enquire about farm equipment.', `Equipment: ${product}`, tractor.trim() && `Tractor: ${tractor.trim()}`, job.trim() && `Job / load / location: ${job.trim()}`].filter(Boolean).join('\n');
  window.location.assign(`https://wa.me/919043377970?text=${encodeURIComponent(message)}`);
});
