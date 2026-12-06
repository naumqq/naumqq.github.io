// Фільтрація та пошук музичних композицій
const searchInput = document.getElementById('search');
const filterButtons = [...document.querySelectorAll('.filter')];
const trackCards = [...document.querySelectorAll('.track')];
let activeFilter = 'all';
function updateTracks() {
  const query = searchInput?.value.trim().toLowerCase() || '';
  trackCards.forEach(card => {
    const matchesFilter = activeFilter === 'all' || card.dataset.tags.includes(activeFilter);
    const matchesQuery = card.textContent.toLowerCase().includes(query);
    card.hidden = !(matchesFilter && matchesQuery);
  });
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  updateTracks();
}));
searchInput?.addEventListener('input', updateTracks);
