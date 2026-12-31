(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div');
  layer.id = 'nest-snow';
  layer.setAttribute('aria-hidden', 'true');

  const ledge = document.createElement('div');
  ledge.id = 'nest-nav-snow';
  ledge.setAttribute('aria-hidden', 'true');
  document.querySelector('#site-header .site-header')?.prepend(ledge);

  function updateDrifts() {
    const count = Math.min(48, Math.max(10, Math.round(innerWidth / 35)));
    if (ledge.childElementCount === count) return;
    ledge.replaceChildren();
    for (let index = 0; index < count; index++) {
      const drift = document.createElement('i');
      const fall = 1.7 + Math.random() * 1.6;
      const delay = Math.random() * 7 - 1.5;
      drift.style.left = (index + Math.random()) * 100 / count + '%';
      drift.style.width = (24 + Math.random() * 46) + 'px';
      drift.style.height = (2 + Math.random() * 5) + 'px';
      drift.style.setProperty('--fall', fall + 's');
      drift.style.setProperty('--start', delay + 's');
      drift.style.setProperty('--land', (delay + fall) + 's');
      drift.style.setProperty('--breeze', (Math.random() * 42 - 21) + 'px');
      ledge.append(drift);
    }
  }

  function update() {
    const active = !reduced.matches && !document.hidden;
    layer.hidden = ledge.hidden = !active;
    if (!active) return;
    updateDrifts();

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

  document.body.append(layer);
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('resize', update);
  window.addEventListener('pageshow', update);
  update();
})();
