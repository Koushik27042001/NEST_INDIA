(() => {
  const filters = document.querySelector('.case-filters');
  if (filters) {
    const cards = [...document.querySelectorAll('.case-grid .case-card')];
    const buttons = [...filters.querySelectorAll('button')];
    const pager = window.listingPages(document.querySelector('.listing-pages'), showPage);

    function showPage(page, topic, push) {
      if (!buttons.some(button => button.textContent === topic)) topic = 'All';
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.textContent === topic));
      }
      const matches = cards.filter(card => topic === 'All' || card.dataset.topics.split(' ').includes(topic));
      const count = matches.length;
      const current = Math.min(page, count || 1);
      for (const card of cards) card.hidden = card !== matches[current - 1];
      document.querySelector('.case-message').textContent = count
        ? count + (count === 1 ? ' case study' : ' case studies')
        : 'No ' + topic + ' case studies are published yet. Select All to browse available studies.';
      pager.render(current, count, topic, push);
    }

    filters.hidden = false;
    filters.addEventListener('click', event => {
      const selected = event.target.closest('button');
      if (selected) showPage(1, selected.textContent, true);
    });
    const {page, topic} = pager.read();
    showPage(page, topic, false);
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
