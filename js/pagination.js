// URLs use one-based page numbers. Keep page one and the default filter clean.
window.listingPages = (nav, onPage) => {
  function read() {
    const params = new URL(location.href).searchParams;
    const page = Number(params.get('page'));
    return { page: Number.isSafeInteger(page) && page > 0 ? page : 1, topic: params.get('topic') || 'All' };
  }

  function address(page, topic) {
    const url = new URL(location.href);
    if (page > 1) url.searchParams.set('page', page);
    else url.searchParams.delete('page');
    if (topic && topic !== 'All') url.searchParams.set('topic', topic);
    else url.searchParams.delete('topic');
    return url;
  }

  function render(page, total, topic, push = false) {
    const url = address(page, topic);
    if (url.href !== location.href) {
      if (push) history.pushState(null, '', url);
      else history.replaceState(null, '', url);
    }
    const focused = nav.contains(document.activeElement);
    const previousAction = focused && document.activeElement.dataset.action;
    nav.replaceChildren();
    nav.hidden = !total;
    if (!total) return;

    function link(target, label, name) {
      const item = document.createElement('a');
      if (name === 'Next page') {
        const arrow = document.createElement('span');
        arrow.className = 'button-arrow';
        arrow.textContent = label;
        item.append(arrow);
      } else item.textContent = label;
      item.dataset.action = name || String(target);
      item.dataset.page = target;
      item.setAttribute('aria-label', name || 'Page ' + target);
      if (target < 1 || target > total) item.setAttribute('aria-disabled', 'true');
      else item.href = address(target, topic);
      if (target === page) item.setAttribute('aria-current', 'page');
      nav.append(item);
    }

    link(page - 1, '←', 'Previous page');
    const start = Math.max(1, Math.min(page - 1, total - 2));
    for (let n = start; n <= Math.min(total, start + 2); n++) link(n, String(n));
    link(page + 1, '→', 'Next page');
    const status = document.createElement('span');
    status.setAttribute('role', 'status');
    status.textContent = 'Page ' + page + ' of ' + total;
    nav.append(status);
    if (focused) {
      const same = [...nav.querySelectorAll('a[href]')].find(a => a.dataset.action === previousAction);
      (same || nav.querySelector('[aria-current]')).focus({preventScroll:true});
    }
  }

  nav.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onPage(Number(link.dataset.page), read().topic, true);
  });
  window.addEventListener('popstate', () => {
    const {page, topic} = read();
    onPage(page, topic, false);
  });
  return { read, render };
};
