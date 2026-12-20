(() => {
  const art = document.querySelector('.compliance-art');
  if (!art) return;

  const slides = [
    ['corporate-team', 'Corporate compliance team reviewing documents'],
    ['compliance-scales', 'Labour law scales, gavel and compliance checklist'],
    ['industrial-inspection', 'Factory inspection checklist and safety helmet'],
    ['industrial-sustainability', 'Industrial compliance and environmental safeguards']
  ];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = document.createElement('button');
  stage.type = 'button';
  stage.className = 'art-stage';
  stage.setAttribute('aria-label', 'Show next illustration');
  const controls = document.createElement('div');
  controls.className = 'art-controls';
  const first = art.querySelector('img');
  const images = slides.map(([file, description], i) => {
    const image = i === 0 ? first : new Image();
    if (i) {
      image.loading = first.loading;
      image.src = 'assets/complieance_image/' + file + '.webp';
    }
    image.alt = description;
    stage.append(image);
    return image;
  });

  let current = 0;
  let visible = false;
  let paused = motion.matches;
  let timer;
  function schedule(force = false) {
    clearInterval(timer);
    if (visible && !paused && !document.hidden && (force === true || !art.matches(':hover, :focus-within'))) {
      timer = setInterval(() => show(current + 1), 4500);
    }
  }

  function show(index) {
    current = (index + slides.length) % slides.length;
    images.forEach((image, i) => {
      image.classList.toggle('is-current', i === current);
      image.setAttribute('aria-hidden', String(i !== current));
      dots[i].setAttribute('aria-pressed', String(i === current));
    });
    stage.setAttribute('aria-label', slides[current][1] + '. Show next illustration');
  }

  const dots = slides.map(([, label], i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'art-dot';
    dot.setAttribute('aria-label', label);
    dot.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') show(i);
    });
    dot.addEventListener('click', () => show(i));
    controls.append(dot);
    return dot;
  });

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'art-toggle';
  function setPaused(value) {
    paused = value;
    toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    toggle.classList.toggle('is-paused', paused);
    schedule(!paused);
  }
  toggle.addEventListener('click', () => setPaused(!paused));
  controls.append(toggle);
  art.append(stage, controls);
  stage.addEventListener('click', () => show(current + 1));
  stage.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  art.addEventListener('mouseenter', schedule);
  art.addEventListener('mouseleave', schedule);
  art.addEventListener('focusin', schedule);
  art.addEventListener('focusout', () => requestAnimationFrame(schedule));
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => setPaused(motion.matches));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(art);
  show(0);
  setPaused(paused);
})();
