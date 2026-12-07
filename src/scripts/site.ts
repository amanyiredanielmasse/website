// Shared behaviour: theme, mobile menu, scroll progress, reveal, quotes, clock.
const $ = (s: string) => document.querySelector<HTMLElement>(s);

/* Theme */
function setThumb() {
  const t = $('#toggle-thumb');
  if (t) t.textContent = document.body.classList.contains('night') ? '🌙' : '☀️';
}
setThumb();
$('[data-theme-toggle]')?.addEventListener('click', () => {
  document.body.classList.toggle('night');
  try { localStorage.setItem('theme', document.body.classList.contains('night') ? 'night' : 'day'); } catch {}
  setThumb();
});

/* Mobile menu */
const menu = $('#mobile-menu'), burger = $('#nav-hamburger'), backdrop = $('#mobile-backdrop');
function setMenu(open: boolean) {
  menu?.classList.toggle('open', open);
  burger?.classList.toggle('open', open);
  backdrop?.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
burger?.addEventListener('click', () => setMenu(!menu?.classList.contains('open')));
backdrop?.addEventListener('click', () => setMenu(false));
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
window.addEventListener('resize', () => { if (window.innerWidth > 768) setMenu(false); });

/* Scroll progress, back to top, nav shadow */
const prog = $('#scroll-progress'), top = $('#back-to-top'), nav = $('#main-nav');
top?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
function onScroll() {
  const y = window.scrollY;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  if (prog) prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  top?.classList.toggle('visible', y > 400);
  nav?.classList.toggle('scrolled', y > 60);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Reveal on scroll */
const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in'); }),
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

/* Time on the clock: years, months, days since Domus Dei was registered */
const ORIGIN = new Date(2026, 2, 10);
function clock() {
  const now = new Date();
  let y = now.getFullYear() - ORIGIN.getFullYear();
  let m = now.getMonth() - ORIGIN.getMonth();
  if (now.getDate() < ORIGIN.getDate()) m--;
  if (m < 0) { y--; m += 12; }
  const shifted = new Date(ORIGIN.getFullYear() + y, ORIGIN.getMonth() + m, ORIGIN.getDate());
  const d = Math.max(0, Math.floor((now.getTime() - shifted.getTime()) / 86400000));
  const set = (id: string, v: number) => { const el = document.getElementById(id); if (el) el.textContent = String(v).padStart(2, '0'); };
  set('ck-yrs', Math.max(0, y)); set('ck-mos', m); set('ck-days', d);
}
clock();

/* Quote rotator */
const QUOTES = [
  ['Success in creating AI would be the greatest event in human history. Unfortunately, it might also be the last — unless we learn how to avoid the risks.', 'Stephen Hawking'],
  ['The development of full artificial intelligence could spell the end of the human race… or the beginning of a new chapter, if we are wise enough to guide it.', 'Stephen Hawking'],
  ['Artificial intelligence is the new electricity. Just as electricity transformed every industry a hundred years ago, AI will do the same.', 'Andrew Ng'],
  ['AI is probably the most important thing humanity has ever worked on.', 'Sundar Pichai'],
  ['We are at the beginning of a golden age of AI. Recent advancements have already led to invention of things that previously lived in the realm of science fiction.', 'Jeff Bezos'],
  ['AI is a fundamental risk to the existence of human civilization in a way that car accidents, airplane crashes, faulty drugs, or bad food were not.', 'Elon Musk'],
  ['The pace of progress in artificial intelligence is incredibly fast.', 'Elon Musk'],
  ["AI is not just a technology, it's a tool that will help us solve some of the world's biggest challenges.", 'Satya Nadella'],
  ['The real question is not whether machines think, but whether humans do.', 'B. F. Skinner'],
  ['Machine intelligence is the last invention that humanity will ever need to make.', 'Nick Bostrom'],
  ["AI is everywhere. It's not that big, scary thing in the future. AI is here with us.", 'Fei-Fei Li'],
  ["The future is already here — it's just not evenly distributed. AI will amplify that reality.", 'William Gibson'],
  ['AI will change everything — jobs, industries, and how we live our daily lives.', 'Jensen Huang'],
  ['The greatest value of AI is not automation, but augmentation — helping humans do more.', 'Ginni Rometty'],
  ['AI should not replace humans, but empower them to do what they do best.', 'Kai-Fu Lee'],
  ["It's not about whether machines can think. It's about whether we are thinking clearly enough to build them well.", 'Unknown'],
  ['Africa will not just consume AI, Africa will shape it. The future belongs to those who build with context, conviction, and care.', 'Amanyire Daniel, Domus Dei'],
];
const viewport = $('#quoteViewport'), dotsEl = $('#quoteDots');
if (viewport && dotsEl) {
  let cur = 0, timer: number, busy = false;
  const slides = QUOTES.map(([t, a]) => {
    const d = document.createElement('div');
    d.className = 'quote-slide';
    const tx = document.createElement('span'); tx.className = 'quote-text'; tx.textContent = t;
    const au = document.createElement('span'); au.className = 'quote-author'; au.textContent = '— ' + a;
    d.append(tx, au); viewport.appendChild(d); return d;
  });
  const dots = QUOTES.map(() => { const d = document.createElement('div'); d.className = 'quote-dot'; dotsEl.appendChild(d); return d; });
  const show = (i: number) => {
    if (busy) return; busy = true;
    const prev = cur; cur = (i + QUOTES.length) % QUOTES.length;
    const n = slides[cur];
    n.style.visibility = 'hidden'; n.style.position = 'relative'; n.style.transform = 'none';
    const h = n.offsetHeight;
    n.style.visibility = ''; n.style.position = ''; n.style.transform = '';
    viewport.style.height = h + 'px';
    slides[prev].classList.add('exit'); dots[prev].classList.remove('on');
    setTimeout(() => { slides[prev].classList.remove('active', 'exit'); n.classList.add('active'); dots[cur].classList.add('on'); busy = false; }, 460);
  };
  const start = () => { clearInterval(timer); timer = window.setInterval(() => show(cur + 1), 7000); };
  slides[0].classList.add('active'); dots[0].classList.add('on');
  requestAnimationFrame(() => { viewport.style.height = slides[0].offsetHeight + 'px'; });
  dots.forEach((d, i) => d.addEventListener('click', () => { show(i); start(); }));
  start();
}

/* Footer year: 2026, then 2026 – 2027 and onwards, updated in the visitor's browser */
const fy = document.getElementById('footer-year');
if (fy) { const y = new Date().getFullYear(); fy.textContent = y > 2026 ? `2026 – ${y}` : '2026'; }
