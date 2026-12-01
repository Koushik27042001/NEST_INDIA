const films = [...document.querySelectorAll('.film video')];
const motionButton = document.querySelector('.motion');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
let playbackRequest = 0;

async function setPlaying(playing) {
  const request = ++playbackRequest;
  if (!playing) {
    films.forEach(film => film.pause());
    motionButton.textContent = 'Play films';
    return;
  }

  const results = await Promise.allSettled(films.map(film => {
    if (!film.hasAttribute('src')) film.src = film.dataset.src;
    film.muted = true;
    return film.play();
  }));

  if (request === playbackRequest) {
    motionButton.textContent = results.some(result => result.status === 'fulfilled')
      ? 'Pause films'
      : 'Play films';
  }
}

motionButton.hidden = false;
motionButton.addEventListener('click', () => {
  setPlaying(!films.some(film => !film.paused));
});
preference.addEventListener('change', () => setPlaying(!preference.matches));
if (!preference.matches) setPlaying(true);

const link = document.querySelector('.entry-link');
const screen = document.querySelector('.entry-screen');
link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || preference.matches) return;
  event.preventDefault();
  if (screen.classList.contains('is-leaving')) return;
  screen.classList.add('is-leaving');
  setTimeout(() => location.assign(link.href), 440);
});
window.addEventListener('pageshow', () => screen.classList.remove('is-leaving'));
