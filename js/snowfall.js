(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div');
  layer.id = 'nest-snow';
  layer.setAttribute('aria-hidden', 'true');

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.id = 'nest-snow-toggle';
  toggle.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"
    stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
    <path id="nest-crystal" d="M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3"/>
    <use href="#nest-crystal" transform="rotate(60 12 12)"/>
    <use href="#nest-crystal" transform="rotate(120 12 12)"/>
  </svg>`;

  const key = 'nest.snow.off';
  let off = false;
  try { off = sessionStorage.getItem(key) === '1'; } catch {}

  function update() {
    const label = off ? 'Resume snowfall' : 'Pause snowfall';
    toggle.title = label;
    toggle.setAttribute('aria-label', label);
    toggle.hidden = reduced.matches;
    const active = !off && !reduced.matches && !document.hidden;
    layer.hidden = !active;
    if (!active) return;

    // Spread the particles over the entire viewport from the first frame.
    const count = Math.min(120, Math.max(26, Math.round(innerWidth * innerHeight / 11500)));
    while (layer.childElementCount > count) layer.lastChild.remove();
    while (layer.childElementCount < count) {
      const flake = document.createElement('i');
      const depth = Math.random();
      const duration = 19 - depth * 11;
      flake.style.left = (Math.random() * 106 - 3) + '%';
      flake.style.width = (1.7 + depth * 3.5) + 'px';
      flake.style.opacity = .32 + depth * .54;
      flake.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');
      flake.style.animationDuration = duration + 's';
      flake.style.animationDelay = -Math.random() * duration + 's';
      layer.append(flake);
    }
  }

  toggle.addEventListener('click', () => {
    off = !off;
    try {
      if (off) sessionStorage.setItem(key, '1');
      else sessionStorage.removeItem(key);
    } catch {}
    update();
  });
  document.body.append(layer, toggle);
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('resize', update);
  window.addEventListener('pageshow', update);
  update();
})();
