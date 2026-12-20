const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('open');
}));

const searchForm = document.querySelector('#site-search');
const searchInput = document.querySelector('#search-input');
const searchStatus = document.querySelector('#search-status');
const searchableSections = [...document.querySelectorAll('[data-searchable]')];

function searchSite(query) {
  const term = query.trim().toLocaleLowerCase();
  searchableSections.forEach(section => section.classList.remove('search-match'));
  if (!term) {
    searchStatus.textContent = 'Enter a topic to search the platform.';
    return;
  }
  const matches = searchableSections.filter(section =>
    `${section.dataset.searchable} ${section.textContent}`.toLocaleLowerCase().includes(term)
  );
  searchStatus.textContent = matches.length
    ? `${matches.length} section${matches.length === 1 ? '' : 's'} found for “${query.trim()}”.`
    : `No sections found for “${query.trim()}”. Try a broader topic.`;
  if (matches.length) {
    matches[0].classList.add('search-match');
    matches[0].scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => matches[0].classList.remove('search-match'), 2600);
  }
}

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  searchSite(searchInput.value);
});

document.querySelectorAll('[data-query]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  const query = link.dataset.query;
  searchInput.value = query;
  searchSite(query);
}));

document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
    searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  if (event.key === 'Escape' && document.activeElement === searchInput) searchInput.blur();
});
