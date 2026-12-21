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
    const link = element('a', 'Read article →');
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
  const controls = slider.querySelector('.blog-controls');
  const [prev, next] = controls.querySelectorAll('button');
  const count = controls.querySelector('span');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const index = () => Math.round(track.scrollLeft / track.clientWidth) || 0;

  function update() {
    const length = track.children.length;
    const current = index();
    controls.hidden = length < 2;
    prev.disabled = current <= 0;
    next.disabled = current >= length - 1;
    const label = (current + 1) + ' / ' + length;
    if (count.textContent !== label) count.textContent = label;
  }

  function move(direction) {
    track.scrollTo({ left: (index() + direction) * track.clientWidth, behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    track.focus({preventScroll:true});
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  track.addEventListener('scroll', update, {passive:true});
  new ResizeObserver(update).observe(track);
  update();

  window.NestBackend.getBlogs().then(posts => {
    if (!posts.length) return;
    // Keep the current article in place if someone has already started browsing.
    const slides = posts.map(slideFor);
    if (index() || slider.matches(':focus-within')) track.append(...slides);
    else {
      track.prepend(...slides);
      track.scrollLeft = 0;
    }
    slider.hidden = false;
    update();
  }).catch(() => {
    // The two local articles remain available when the feed is offline.
    if (!track.children.length) slider.hidden = true;
  });
})();
