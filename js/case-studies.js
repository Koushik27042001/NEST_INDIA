(() => {
  const filters = document.querySelector('.case-filters');
  if (filters) {
    const cards = [...document.querySelectorAll('.case-card')];
    filters.hidden = false;
    filters.addEventListener('click', event => {
      const selected = event.target.closest('button');
      if (!selected) return;
      const topic = selected.textContent;
      for (const button of filters.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button === selected));
      }
      for (const card of cards) {
        card.hidden = topic !== 'All' && !card.dataset.topics.split(' ').includes(topic);
      }
      const count = cards.filter(card => !card.hidden).length;
      document.querySelector('.case-message').textContent = count
        ? count + (count === 1 ? ' case study' : ' case studies')
        : 'No ' + topic + ' case studies are published yet. Select All to browse available studies.';
    });
  }

  const chapters = document.querySelectorAll('.case-chapter');
  if (!chapters.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  });
  chapters.forEach(chapter => observer.observe(chapter));
})();
