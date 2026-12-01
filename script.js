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
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const setPos = (v) => {
  range.value = Math.round(v);
  compare.style.setProperty('--pos', `${v}%`);
  range.setAttribute('aria-valuetext', `${Math.round(v)}% before, ${Math.round(100 - v)}% after`);
  compare.classList.toggle('all-before', v > 88);
  compare.classList.toggle('all-after', v < 12);
};
let glide = 0;
const stopGlide = () => cancelAnimationFrame(glide);
/* Move through each stop in turn; any input from the visitor cancels it */
const glideTo = (stops, ms) => {
  stopGlide();
  if (calm.matches) return setPos(stops[stops.length - 1]);
  let from = Number(range.value);
  let n = 0;
  let start;
  const frame = (now) => {
    start ??= now;
    const p = Math.min((now - start) / ms, 1);
    const eased = p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
    setPos(from + (stops[n] - from) * eased);
    if (p === 1) {
      from = stops[n];
      n += 1;
      start = now;
    }
    if (n < stops.length) glide = requestAnimationFrame(frame);
  };
  glide = requestAnimationFrame(frame);
};
let touched = false;
const take = () => { touched = true; stopGlide(); };
range.addEventListener('pointerdown', take);
range.addEventListener('keydown', take);
range.addEventListener('input', () => { take(); setPos(Number(range.value)); });
$$('[data-pos]').forEach((b) => b.addEventListener('click', () => { take(); glideTo([Number(b.dataset.pos)], 550); }));
setPos(50);

/* Gallery viewer */
const box = $('.lightbox');
const photos = $$('.gallery-grid button');
let current = 0;
const show = (i, dir = 0) => {
  current = (i + photos.length) % photos.length;
  const src = $('img', photos[current]);
  const big = $('img', box);
  big.src = src.src;
  big.alt = src.alt;
  if (dir && !calm.matches) big.animate([{ opacity: 0, translate: `${dir * 48}px 0` }, { opacity: 1, translate: '0 0' }], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' });
  $('.lightbox-cap').textContent = `${src.alt} (${current + 1} of ${photos.length})`;
};
photos.forEach((b, i) => b.addEventListener('click', () => { show(i); box.showModal(); }));
$('.lb-close').addEventListener('click', () => box.close());
$('.lb-prev').addEventListener('click', () => show(current - 1, -1));
$('.lb-next').addEventListener('click', () => show(current + 1, 1));
box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
box.addEventListener('close', () => photos[current].focus());
box.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(current - 1, -1);
  if (e.key === 'ArrowRight') show(current + 1, 1);
});

/* Scroll reveals. Skipped for reduced motion; without this script all content simply shows. */
if (!calm.matches && 'IntersectionObserver' in window) {
  const splitWords = (el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.replaceChildren(...words.flatMap((word, i) => {
      const outer = document.createElement('span');
      const inner = document.createElement('span');
      outer.className = 'w';
      inner.textContent = word;
      inner.style.setProperty('--i', i);
      outer.append(inner);
      return i ? [' ', outer] : [outer];
    }));
  };

  const countUp = (dd) => {
    const end = Number(dd.textContent);
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 900, 1);
      dd.textContent = Math.round(end * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const after = new Map();
  const seen = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      seen.unobserve(target);
      target.classList.add('in');
      after.get(target)?.();
      /* Drop the reveal styles when finished so hover and press respond at once */
      if (target.classList.contains('rv')) setTimeout(() => target.classList.remove('rv', 'in'), 1600);
    });
  }, { rootMargin: '0px 0px -12% 0px' });

  const watch = (el, cls, i = 0, then) => {
    el.classList.add(cls);
    el.style.setProperty('--i', i);
    if (then) after.set(el, then);
    seen.observe(el);
  };

  $$('main h2').forEach((h) => { splitWords(h); watch(h, 'rv-words'); });
  [
    '.about-head > div > *', '.facts > div', '.service-grid article > :not(.tile)', '.why-copy li',
    '.why-copy > .btn', '.process-head p', '.ba-head p', '.compare', '.ba-foot > *', '.gallery-head p',
    '.review-grid figure', '.contact-in > p',
  ].forEach((sel) => $$(sel).forEach((el) => {
    const i = [...el.parentElement.children].indexOf(el);
    const dd = $('dd', el);
    let then;
    if (dd) then = () => countUp(dd);
    if (el === compare) then = () => setTimeout(() => { if (!touched) glideTo([72, 28, 50], 900); }, 500);
    watch(el, 'rv', i, then);
  }));

  $$('.frame, .tile, .gallery-grid button').forEach((el) => {
    const i = el.matches('.gallery-grid button') ? [...el.parentElement.children].indexOf(el) % 3
      : el.matches('.tile') ? $$('.tile').indexOf(el) : 0;
    /* Once revealed, hand the photo back to its quicker hover transition */
    watch(el, 'rv-photo', i, () => setTimeout(() => el.classList.add('done'), 1500));
  });

  $$('.steps li').forEach((li, i) => li.style.setProperty('--i', i));
  watch($('.steps-wrap'), 'steps-anim');

  const phone = $('.contact-phone');
  phone.setAttribute('aria-label', phone.textContent);
  phone.replaceChildren(...[...phone.textContent].map((c, i) => {
    if (c === ' ') return '\u00a0';
    const s = document.createElement('span');
    s.className = 'ch';
    s.textContent = c;
    s.style.setProperty('--i', i);
    s.setAttribute('aria-hidden', 'true');
    return s;
  }));
  watch(phone, 'rv-chars');
}
