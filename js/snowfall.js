(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div');
  layer.id = 'nest-snow';
  layer.setAttribute('aria-hidden', 'true');

  function update() {
    const active = !reduced.matches && !document.hidden;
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

  document.body.append(layer);
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('resize', update);
  window.addEventListener('pageshow', update);
  update();
})();
