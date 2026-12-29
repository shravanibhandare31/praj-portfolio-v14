const button = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
}

button.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.tagName === 'A') setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector('.header');
const bar = document.querySelector('.progress');
const links = document.querySelectorAll('.nav a');
addEventListener('scroll', () => {
  header.classList.toggle('scrolled', scrollY > 10);
  bar.style.transform = `scaleX(${scrollY / (document.body.scrollHeight - innerHeight)})`;
  let current = 'home';
  document.querySelectorAll('section[id]').forEach(s => { if (s.getBoundingClientRect().top < 160) current = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = 'contact';
  if (document.getElementById('home')) links.forEach(a => a.classList.toggle('active', a.hash === '#' + current));
}, { passive: true });

const copy = document.querySelector('.copy');
const track = copy?.parentElement;
copy?.remove();
if (track && !calm) track.append(...[...track.children].map(n => { const c = n.cloneNode(true); c.className = 'copy'; c.ariaHidden = 'true'; return c; }));

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('show');
    const end = Number(e.target.dataset.count);
    if (end && !calm) {
      const start = performance.now();
      const step = now => {
        const p = Math.min((now - start) / 1500, 1);
        e.target.textContent = Math.round(end * p);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    seen.unobserve(e.target);
  }), { threshold: 0.05 });
  document.querySelectorAll('.reveal, [data-count]').forEach(el => seen.observe(el));
}


// Project photos: your own file in assets/images first, then the web photo, then a stock photo.
document.querySelectorAll('img[data-web]').forEach(img => {
  const caption = img.closest('figure').querySelector('figcaption');
  const credit = caption.innerHTML;
  const steps = [img.getAttribute('src'), img.dataset.web, img.dataset.backup].filter(Boolean);
  let i = 0;
  const update = () => {
    if (i === 0) caption.textContent = '';
    else if (i === 1) caption.innerHTML = credit;
    else caption.textContent = 'Representative image (Wikimedia Commons)';
  };
  const next = () => {
    if (++i < steps.length) img.src = steps[i];
    else { img.remove(); caption.textContent = ''; }
  };
  img.addEventListener('error', next);
  img.addEventListener('load', update);
  if (img.complete) img.naturalWidth ? update() : next();
});

const services = document.querySelector('.service-track');
if (services && !calm) services.append(...[...services.children].map(card => { const c = card.cloneNode(true); c.ariaHidden = 'true'; return c; }));
