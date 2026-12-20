const learnSearchForm = document.querySelector('#learn-search');
const learnSearchInput = document.querySelector('#learn-search-input');
const learnSearchStatus = document.querySelector('#learn-search-status');
const learnItems = [...document.querySelectorAll('[data-learn-item]')];

function filterLearningTopics(scrollToFirst = false) {
  const query = learnSearchInput.value.trim().toLocaleLowerCase();
  const matches = [];

  learnItems.forEach(item => {
    const searchableText = `${item.dataset.search} ${item.textContent}`.toLocaleLowerCase();
    const isMatch = !query || searchableText.includes(query);
    item.hidden = !isMatch;
    if (isMatch && query) matches.push(item);
  });

  if (!query) {
    learnSearchStatus.textContent = 'Search across learning topics and sample guides.';
    return;
  }

  learnSearchStatus.textContent = matches.length
    ? `${matches.length} learning result${matches.length === 1 ? '' : 's'} for “${learnSearchInput.value.trim()}”.`
    : `No learning results for “${learnSearchInput.value.trim()}”. Try a platform, skill or broader topic.`;

  if (scrollToFirst && matches.length) {
    matches[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

learnSearchForm.addEventListener('submit', event => {
  event.preventDefault();
  filterLearningTopics(true);
});

learnSearchInput.addEventListener('input', () => filterLearningTopics());
