const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

$('#year').textContent = new Date().getFullYear();

/* Mobile menu */
const nav = $('#nav');
const menuBtn = $('.menu-btn');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  $('use', menuBtn).setAttribute('href', open ? '#i-close' : '#i-menu');
};
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});

/* Highlight the section in view */
const links = new Map($$('a', nav).map((a) => [a.hash.slice(1), a]));
const spy = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    const link = links.get(target.id);
    if (!link) return;
    if (isIntersecting) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}, { rootMargin: '-45% 0px -54% 0px' });
$$('main section[id]').forEach((s) => spy.observe(s));

/* Before and after */
const compare = $('.compare');
const range = $('input', compare);
const setPos = (v) => {
  range.value = v;
  compare.style.setProperty('--pos', `${v}%`);
  range.setAttribute('aria-valuetext', `${v}% before, ${100 - v}% after`);
  compare.classList.toggle('all-before', v > 88);
  compare.classList.toggle('all-after', v < 12);
};
range.addEventListener('input', () => setPos(Number(range.value)));
$$('[data-pos]').forEach((b) => b.addEventListener('click', () => setPos(Number(b.dataset.pos))));
setPos(50);

/* Gallery viewer */
const box = $('.lightbox');
const photos = $$('.gallery-grid button');
let current = 0;
const show = (i) => {
  current = (i + photos.length) % photos.length;
  const src = $('img', photos[current]);
  const big = $('img', box);
  big.src = src.src;
  big.alt = src.alt;
  $('.lightbox-cap').textContent = `${src.alt} (${current + 1} of ${photos.length})`;
};
photos.forEach((b, i) => b.addEventListener('click', () => { show(i); box.showModal(); }));
$('.lb-close').addEventListener('click', () => box.close());
$('.lb-prev').addEventListener('click', () => show(current - 1));
$('.lb-next').addEventListener('click', () => show(current + 1));
box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
box.addEventListener('close', () => photos[current].focus());
box.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});
