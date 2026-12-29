{
const track = document.querySelector('.slides');
const pause = document.querySelector('.pause');
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

function move(step) {
  const n = track.children.length;
  const next = (Math.round(track.scrollLeft / track.clientWidth) + step + n) % n;
  track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' });
}
function label() {
  pause.textContent = paused ? 'Play' : 'Pause';
  pause.setAttribute('aria-label', pause.textContent + ' slideshow');
}

document.querySelectorAll('[data-slide]').forEach(b => b.addEventListener('click', () => move(Number(b.dataset.slide))));
pause.addEventListener('click', () => { paused = !paused; label(); });
setInterval(() => { if (!paused && !document.hidden) move(1); }, 4500);
label();
}
