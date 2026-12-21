import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const doc = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const isRTL = doc.dir === 'rtl';
if (reduced) doc.classList.add('reduced');

/* ---------- smooth scroll (desktop mouse only; touch keeps native scrolling) ---------- */
let lenis = null;
if (finePointer && !reduced) {
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollToEl = (el) => (lenis ? lenis.scrollTo(el, { offset: -80 }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }));

/* ---------- page ready ---------- */
const ready = () => requestAnimationFrame(() => doc.classList.add('loaded'));
if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]).then(ready);
else ready();

/* ---------- nav ---------- */
const nav = $('#nav');
let lastY = 0;
const onScroll = () => {
  const y = window.scrollY;
  nav.classList.toggle('solid', y > 30);
  nav.classList.toggle('hide', y > 500 && y > lastY + 2 && !doc.classList.contains('menu-open'));
  if (y < lastY - 2) nav.classList.remove('hide');
  lastY = y;
  fab?.classList.toggle('on', y > window.innerHeight * 0.6);
};
const fab = $('.fab');
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const burger = $('#burger');
const menu = $('#menu');
burger?.addEventListener('click', () => {
  const open = !doc.classList.contains('menu-open');
  doc.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-hidden', !open);
  if (lenis) open ? lenis.stop() : lenis.start();
});
$$('#menu a').forEach((a) => a.addEventListener('click', () => doc.classList.remove('menu-open')));

/* ---------- in-page anchors ---------- */
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const el = document.getElementById(a.getAttribute('href').slice(1));
  if (el) { e.preventDefault(); scrollToEl(el); history.replaceState(null, '', a.getAttribute('href')); }
}));

/* ---------- reveals ---------- */
const splits = $$('.split').filter((h) => !h.closest('.hero') && !h.closest('.phero'));
splits.forEach((h) => h.classList.add('js-split'));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
[...$$('.r'), ...splits].forEach((el) => io.observe(el));

/* ---------- counters ---------- */
const countIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const el = e.target;
    const end = parseFloat(el.dataset.count);
    if (!isFinite(end) || reduced) return;
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.6, ease: 'power3.out', delay: el.closest('.hero') ? (doc.classList.contains('intro') ? 2 : 0.6) : 0, onUpdate: () => { el.textContent = Math.round(o.v); } });
  });
}, { threshold: 0.6 });
$$('[data-count]').forEach((el) => countIO.observe(el));

/* ---------- statement: words light up while scrolling ---------- */
$$('[data-words]').forEach((p) => {
  const words = $$('span', p);
  if (reduced) return;
  let last = -1;
  ScrollTrigger.create({
    trigger: p, start: 'top 82%', end: 'bottom 45%', scrub: true,
    onUpdate: (st) => {
      const n = Math.round(st.progress * words.length);
      if (n === last) return;
      const [a, b] = n > last ? [last, n] : [n, last];
      for (let i = Math.max(a, 0); i < b; i++) words[i].style.opacity = i < n ? 1 : '';
      last = n;
    },
  });
});

/* ---------- services list: floating image follows the cursor ---------- */
const svcList = $('[data-svc-list]');
const float = $('.svc-float');
if (svcList && float && finePointer) {
  const img = $('img', float);
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0, active = false;
  const loop = () => {
    x += (tx - x) * 0.16; y += (ty - y) * 0.16;
    float.style.transform = `translate3d(${x - 150}px, ${y - 105}px, 0)`;
    if (active || Math.abs(tx - x) > 0.5) raf = requestAnimationFrame(loop); else raf = 0;
  };
  svcList.addEventListener('pointermove', (e) => {
    tx = e.clientX; ty = e.clientY;
    if (!active) { x = tx; y = ty; }
    if (!raf) raf = requestAnimationFrame(loop);
  });
  $$('a', svcList).forEach((a) => a.addEventListener('pointerenter', () => {
    const src = a.dataset.img;
    if (!src) { float.classList.remove('on'); return; }
    if (img.getAttribute('src') !== src) img.src = src;
    float.classList.add('on'); active = true;
  }));
  svcList.addEventListener('pointerleave', () => { float.classList.remove('on'); active = false; });
}

/* ---------- rails: drag on desktop, arrows ---------- */
$$('[data-rail]').forEach((rail) => {
  const sec = rail.closest('section');
  const step = () => ($('.doc', rail)?.offsetWidth || 300) + 18;
  const dir = isRTL ? -1 : 1;
  $('.rn.next', sec)?.addEventListener('click', () => rail.scrollBy({ left: step() * dir, behavior: 'smooth' }));
  $('.rn.prev', sec)?.addEventListener('click', () => rail.scrollBy({ left: -step() * dir, behavior: 'smooth' }));
  if (!finePointer) return;
  let down = false, moved = false, sx = 0, sl = 0;
  rail.addEventListener('pointerdown', (e) => { if (e.button) return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 6) { moved = true; rail.classList.add('drag'); }
    if (moved) rail.scrollLeft = sl - dx;
  });
  addEventListener('pointerup', () => {
    if (!down) return;
    down = false;
    if (moved) { setTimeout(() => rail.classList.remove('drag'), 30); }
  });
});

/* ---------- before / after ---------- */
$$('[data-cmp]').forEach((c) => {
  const input = $('input', c);
  const set = () => c.style.setProperty('--p', input.value + '%');
  input.addEventListener('input', set);
  set();
});

/* ---------- doctor sheet ---------- */
const dataEl = $('#mcData');
const DATA = dataEl ? JSON.parse(dataEl.textContent) : { docs: {}, L: {} };
const sheet = $('#sheet');
const sheetBody = $('#sheetBody');
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const list = (title, items) => (items && items.length ? `<div class="sh-block"><h4>${esc(title)}</h4><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '');
let lastFocus = null;
const openDoc = (id) => {
  const d = DATA.docs[id];
  if (!d) return;
  const L = DATA.L;
  const photo = d.img ? `<img src="${esc(d.img)}" alt="${esc(d.name)}" />` : `<span class="mono"><i>${esc(d.ini)}</i></span>`;
  const branches = d.days || (d.branches.length ? d.branches.join(' · ') : '');
  const bookBtn = d.book
    ? `<a class="btn wide" href="${esc(d.book)}" target="_blank" rel="noopener"><span>${esc(L.book)}</span></a>`
    : `<a class="btn wide" href="${esc(L.bookPage)}"><span>${esc(L.bookLabel)}</span></a>`;
  const callBtn = L.phone ? `<a class="btn ghost wide" href="${esc(L.phoneTel)}"><span>${esc(L.call)} · <span dir="ltr">${esc(L.phone)}</span></span></a>` : '';
  sheetBody.innerHTML = `
    <figure class="sh-photo">${photo}</figure>
    <div class="sh-body">
      <span class="sh-rank${d.isCons ? ' c' : ''}">${esc(d.rank)} · ${esc(d.spec)}</span>
      <h2>${esc(d.name)}</h2>
      <p class="t">${esc(d.title)}</p>
      ${list(L.quals, d.quals)}
      ${list(L.exp, d.exp)}
      ${branches ? `<div class="sh-block"><h4>${esc(L.days)}</h4><p>${esc(branches)}</p></div>` : ''}
      ${d.reviews.length ? `<div class="sh-block"><h4>${esc(L.reviews)} ★★★★★</h4>${d.reviews.map((r) => `<blockquote>${esc(r)}</blockquote>`).join('')}</div>` : ''}
      <div class="sh-actions">${bookBtn}${callBtn}</div>
    </div>`;
  lastFocus = document.activeElement;
  sheet.classList.add('open');
  sheet.setAttribute('aria-hidden', 'false');
  $('.sheet-panel', sheet).scrollTop = 0;
  lenis?.stop();
  setTimeout(() => $('#sheetX').focus({ preventScroll: true }), 60);
};
const closeDoc = () => {
  sheet.classList.remove('open');
  sheet.setAttribute('aria-hidden', 'true');
  lenis?.start();
  lastFocus?.focus?.({ preventScroll: true });
};
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-doc]');
  if (t) { e.preventDefault(); openDoc(t.dataset.doc); }
});
$('#sheetX')?.addEventListener('click', closeDoc);
sheet?.addEventListener('click', (e) => { if (e.target === sheet) closeDoc(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.classList.contains('open')) closeDoc(); });
// swipe down to close (mobile bottom sheet)
(() => {
  const panel = $('.sheet-panel', sheet);
  if (!panel) return;
  let y0 = null;
  panel.addEventListener('touchstart', (e) => { y0 = panel.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  panel.addEventListener('touchend', (e) => { if (y0 !== null && e.changedTouches[0].clientY - y0 > 90) closeDoc(); y0 = null; }, { passive: true });
})();

/* ---------- doctor filters ---------- */
const grid = $('[data-grid]');
$$('[data-filters] button').forEach((b, _, all) => b.addEventListener('click', () => {
  all.forEach((x) => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
  const f = b.dataset.f;
  const cards = $$('.doc', grid);
  const show = (c) => f === 'all' || (f === 'consultants' ? c.dataset.rank === 'consultant' : c.dataset.spec === f);
  cards.forEach((c) => c.classList.add('out'));
  setTimeout(() => {
    cards.forEach((c) => { c.hidden = !show(c); });
    requestAnimationFrame(() => cards.forEach((c) => !c.hidden && c.classList.remove('out')));
    ScrollTrigger.refresh();
  }, reduced ? 0 : 260);
}));

/* ---------- branch drawings: the building draws itself while scrolling ---------- */
$$('[data-draw]').forEach((el) => {
  if (reduced) { el.style.setProperty('--cut', '0%'); return; }
  ScrollTrigger.create({
    trigger: el, start: 'top 88%', end: 'bottom 45%', scrub: 0.6,
    onUpdate: (st) => {
      const p = st.progress;
      const cut = (1 - p) * 100;
      el.style.setProperty('--cut', cut.toFixed(2) + '%');
      el.style.setProperty('--penY', ((cut / 100) * el.offsetHeight).toFixed(1) + 'px');
      el.style.setProperty('--penO', p > 0.01 && p < 0.99 ? 1 : 0);
    },
  });
});

/* ---------- booking form → WhatsApp ---------- */
const form = $('#bookForm');
if (form) {
  const svc = form.elements.service;
  const docSel = form.elements.doctor;
  svc.addEventListener('change', () => {
    const key = svc.selectedOptions[0]?.dataset.key || '';
    const map = { endo: ['endo'], ortho: ['ortho'], kids: ['kids'], ga: ['kids'], implant: ['gum', 'prost'], prost: ['prost'], gum: ['gum'], white: ['general'], general: ['general'] };
    const ok = map[key];
    [...docSel.options].forEach((o, i) => { if (i) o.hidden = !!ok && !ok.includes(o.dataset.spec); });
    if (docSel.selectedOptions[0]?.hidden) docSel.value = '';
  });
  const pre = new URLSearchParams(location.search);
  if (pre.get('doctor')) docSel.value = pre.get('doctor');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = form.elements;
    const name = f.name.value.trim();
    const phone = f.phone.value.replace(/[^\d+]/g, '');
    const okName = name.length > 1;
    const okPhone = /^(\+?966|0)?5\d{8}$/.test(phone);
    const setErr = (input, ok) => {
      const lab = input.closest('label');
      lab.classList.toggle('bad', !ok);
      const em = $('em', lab);
      em.textContent = ok ? '' : em.dataset.err;
    };
    setErr(f.name, okName); setErr(f.phone, okPhone);
    if (!okName) return f.name.focus();
    if (!okPhone) return f.phone.focus();
    const lines = [form.dataset.greet, `• ${name}`, `• ${phone}`, `• ${f.branch.value}`];
    if (f.service.value) lines.push(`• ${f.service.value}`);
    if (f.doctor.value) lines.push(`• ${f.doctor.value}`);
    lines.push(`• ${f.time.value}`);
    if (f.note.value.trim()) lines.push(`• ${f.note.value.trim()}`);
    let n = form.dataset.wa.replace(/\D/g, '');
    if (n.startsWith('05')) n = '966' + n.slice(1);
    window.open(`https://wa.me/${n}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
}

/* ---------- hero 3D (loaded after first paint) ---------- */
const canvas = $('#hero3d');
if (canvas) {
  const stage = canvas.parentElement;
  const fallback = () => stage.classList.add('fallback');
  const start = () => import('./hero3d.js').then((m) => m.initHero(canvas, { reduced, isRTL, intro: doc.classList.contains('intro') })).then((ok) => (ok ? stage.classList.add('ready') : fallback())).catch(fallback);
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 600 });
  else setTimeout(start, 120);
}

addEventListener('load', () => ScrollTrigger.refresh());
