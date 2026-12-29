const shots = [...document.querySelectorAll('.shot')];
const viewer = document.querySelector('.viewer');
const big = viewer.querySelector('img');
let at = 0;
const visible = () => shots.filter(s => !s.hidden);

function show(i) {
  const list = visible();
  at = (i + list.length) % list.length;
  const link = list[at].querySelector('.open');
  const img = link.querySelector('img');
  if (!img) return;
  const alt = img.alt;
  big.src = link.hasAttribute('data-own') ? link.href : img.src;
  big.alt = alt;
  viewer.querySelector('p').textContent = alt;
}

shots.forEach(s => s.querySelector('.open').addEventListener('click', e => {
  if (!viewer.showModal) return;
  e.preventDefault();
  show(visible().indexOf(s));
  viewer.showModal();
}));
viewer.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => show(at + Number(b.dataset.step))));
viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(at - 1);
  if (e.key === 'ArrowRight') show(at + 1);
});

const TOP = 3;
const buttons = document.querySelectorAll('[data-show]');
const more = document.querySelector('.more');
let filter = 'all';
let expanded = false;

function render() {
  const matches = shots.filter(s => filter === 'all' || s.dataset.cat === filter);
  shots.forEach(s => {
    const i = matches.indexOf(s);
    s.hidden = i < 0 || (!expanded && i >= TOP);
  });
  more.hidden = matches.length <= TOP;
  more.textContent = expanded ? 'Show fewer' : `More projects (${matches.length - TOP})`;
  more.setAttribute('aria-expanded', String(expanded));
}

buttons.forEach(b => b.addEventListener('click', () => {
  buttons.forEach(x => x.classList.toggle('active', x === b));
  filter = b.dataset.show;
  expanded = false;
  render();
}));
more.addEventListener('click', () => {
  expanded = !expanded;
  render();
  if (!expanded) document.getElementById('projects').scrollIntoView();
});
render();
