(() => {
  const slider = document.querySelector('.blog-slider');
  const detail = document.getElementById('post');
  const bpoId = '6b27db50f5aba9d7216a29b9';

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }

  function slideFor({ _id, fields }) {
    const slide = element('article');
    slide.className = 'blog-slide';
    const image = new Image();
    image.loading = 'lazy';
    const bpo = _id === bpoId;
    image.src = bpo ? 'assets/blog/bpo-operational-cost-reduction.webp' : 'assets/complieance_image/corporate-team.webp';
    image.alt = bpo ? 'BPO services reducing business operational costs' : '';
    const text = element('div');
    const excerpt = fields.body.trim().split(/\r?\n/)[0];
    const link = element('a', 'Read article');
    link.href = bpo ? 'blog/how-bpo-services-reduce-operational-costs/' : 'blog/article/?id=' + encodeURIComponent(_id);
    text.append(element('small', bpo ? 'Business process outsourcing' : 'NEST India'),
      element('h2', fields.title), element('p', excerpt.length > 160 ? excerpt.slice(0,157) + '…' : excerpt), link);
    slide.append(image, text);
    return slide;
  }

  if (detail) {
    const id = new URLSearchParams(location.search).get('id');
    window.NestBackend.getBlogs().then(posts => {
      const post = posts.find(item => item._id === id);
      if (!post) {
        detail.textContent = 'This article is currently unavailable.';
        return;
      }
      document.title = post.fields.title + ' | NEST India';
      document.querySelector('main h1').textContent = post.fields.title;
      detail.replaceChildren(...post.fields.body.split(/\r?\n\s*\r?\n/).map(text => {
        const paragraph = element('p', text);
        paragraph.style.whiteSpace = 'pre-line';
        return paragraph;
      }));
    }).catch(() => { detail.textContent = 'The article could not be loaded. Please try again.'; });
    return;
  }

  if (!slider) return;
  const track = slider.querySelector('.blog-track');
  const nav = slider.querySelector('.listing-pages');
  const pager = window.listingPages(nav, showPage);
  const more = document.querySelector('.more-posts');
  const list = more.querySelector('.post-list');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 1;
  const visiblePage = () => 1 + (Math.round(track.scrollLeft / track.clientWidth) || 0);

  function update(page, push = false) {
    current = page;
    const total = track.children.length;
    pager.render(page, total, null, push);
    nav.hidden = total < 2;
    more.hidden = total < 2;
    Array.from(list.children).forEach((link, i) => { link.hidden = i === page - 1; });
  }

  function showPage(page, topic, push = false) {
    const target = Math.max(1, Math.min(page, track.children.length));
    const animate = push && !reduced.matches && Math.abs(visiblePage() - target) === 1;
    track.scrollTo({ left: (target - 1) * track.clientWidth, behavior: animate ? 'smooth' : 'instant' });
    update(target, push);
  }

  track.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    track.focus({preventScroll:true});
    showPage(current + (event.key === 'ArrowRight' ? 1 : -1), null, true);
  });
  let timer;
  track.addEventListener('scroll', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (visiblePage() !== current) update(visiblePage());
    }, 130);
  }, { passive:true });

  window.NestBackend.getBlogs().then(posts => {
    track.prepend(...posts.map(slideFor));
  }).catch(() => {
    // Keep the local blog article available when the public feed is offline.
  }).finally(() => {
    for (const slide of track.children) {
      const link = element('a');
      link.href = slide.querySelector('a').href;
      const thumbnail = slide.querySelector('img').cloneNode();
      thumbnail.alt = '';
      thumbnail.loading = 'lazy';
      const text = element('div');
      text.append(slide.querySelector('small').cloneNode(true), element('h3', slide.querySelector('h2').textContent));
      link.append(thumbnail, text);
      list.append(link);
    }
    showPage(pager.read().page);
  });
})();
