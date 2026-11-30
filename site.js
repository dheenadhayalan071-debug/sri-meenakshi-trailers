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
  const message = ['Hello Sri Meenakshi Trailers, I would like to enquire about farm equipment.', `Equipment: ${product}`, tractor.trim() && `Tractor: ${tractor.trim()}`, job.trim() && `Job / load / location: ${job.trim()}`].filter(Boolean).join('\n');
  window.location.assign(`https://wa.me/919043377970?text=${encodeURIComponent(message)}`);
});
