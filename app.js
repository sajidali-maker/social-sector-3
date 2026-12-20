const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const searchDialog = document.querySelector('#search-dialog');
const searchOpenButton = document.querySelector('.search-open');
const searchCloseButton = document.querySelector('.search-close');
const searchForm = document.querySelector('#site-search');
const searchInput = document.querySelector('#search-input');
const searchStatus = document.querySelector('#search-status');
const searchResults = document.querySelector('#search-results');
const searchableSections = [...document.querySelectorAll('[data-searchable]')];
let lastFocusedElement = null;

function closeNavigation() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNavigation));

function openSearch() {
  lastFocusedElement = document.activeElement;
  searchDialog.classList.add('is-open');
  searchDialog.setAttribute('aria-hidden', 'false');
  document.body.classList.add('search-active');
  window.setTimeout(() => searchInput.focus(), 0);
}

function closeSearch() {
  searchDialog.classList.remove('is-open');
  searchDialog.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('search-active');
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

searchOpenButton.addEventListener('click', openSearch);
searchCloseButton.addEventListener('click', closeSearch);
searchDialog.addEventListener('click', event => {
  if (event.target === searchDialog) closeSearch();
});

function getSectionTitle(section) {
  const heading = section.querySelector('h1, h2, h3');
  return heading ? heading.textContent.replace(/\s+/g, ' ').trim() : 'Explore this topic';
}

function searchSite(query) {
  const term = query.trim().toLocaleLowerCase();
  searchResults.replaceChildren();
  if (!term) {
    searchStatus.textContent = 'Enter a topic to search guides, platforms, creators and more.';
    return;
  }

  const matches = searchableSections.filter(section =>
    `${section.dataset.searchable} ${section.textContent}`.toLocaleLowerCase().includes(term)
  );

  if (!matches.length) {
    searchStatus.textContent = `No results for “${query.trim()}”. Try a platform, topic or skill.`;
    return;
  }

  searchStatus.textContent = `${matches.length} section${matches.length === 1 ? '' : 's'} for “${query.trim()}”. Choose where to go:`;
  matches.forEach(section => {
    const link = document.createElement('a');
    link.className = 'search-result';
    link.href = `#${section.id}`;
    link.innerHTML = `<span>${getSectionTitle(section)}</span><span aria-hidden="true">↗</span>`;
    link.addEventListener('click', closeSearch);
    searchResults.append(link);
  });
}

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  searchSite(searchInput.value);
});

searchInput.addEventListener('input', () => {
  if (searchInput.value.trim()) searchSite(searchInput.value);
  else {
    searchResults.replaceChildren();
    searchStatus.textContent = 'Search ideas, topics, platforms and learning resources.';
  }
});

document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && !searchDialog.classList.contains('is-open')) {
    event.preventDefault();
    openSearch();
  }
  if (event.key === 'Escape' && searchDialog.classList.contains('is-open')) closeSearch();
});

window.matchMedia('(min-width: 761px)').addEventListener('change', event => {
  if (event.matches) closeNavigation();
});
