/* ============================================================
   Countryside Estates Nursing — interactions (multi-page)
   ============================================================ */
(function () {
  'use strict';

  const header = document.getElementById('siteHeader');
  const tabsNav = document.getElementById('tabs');
  const navToggle = document.getElementById('navToggle');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  if (navToggle && tabsNav) {
    navToggle.addEventListener('click', () => {
      const open = tabsNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  /* ---------- Active nav link (by current path) ---------- */
  if (tabsNav) {
    const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase() || 'index.html';
    tabsNav.querySelectorAll('a.tab').forEach(a => {
      const href = (a.getAttribute('href') || '').toLowerCase();
      if (href === here || (here === 'index.html' && href === 'index.html')) {
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ---------- Hero carousel ---------- */
  const carousel = document.getElementById('heroCarousel');
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll('.hero-slide'));
    const dotsWrap = document.getElementById('heroDots');
    let idx = 0, timer = null;
    slides.forEach((_, i) => {
      const b = document.createElement('button');
      b.className = 'hero-dot' + (i === 0 ? ' is-active' : '');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', 'Show slide ' + (i + 1) + ' of ' + slides.length);
      b.addEventListener('click', () => { go(i); start(); });
      dotsWrap.appendChild(b);
    });
    const dots = Array.from(dotsWrap.children);
    function go(n) {
      slides[idx].classList.remove('is-active');
      if (dots[idx]) { dots[idx].classList.remove('is-active'); dots[idx].removeAttribute('aria-selected'); }
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add('is-active');
      if (dots[idx]) { dots[idx].classList.add('is-active'); dots[idx].setAttribute('aria-selected', 'true'); }
    }
    function start() {
      clearInterval(timer);
      if (!reduceMotion && slides.length > 1) timer = setInterval(() => go(idx + 1), 6000);
    }
    start();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearInterval(timer); else start();
    });
  }

  /* ---------- Sticky header shadow ---------- */
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Scroll reveal ---------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries, obs) => {
        entries.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    : null;

  function revealIn(scope) {
    const els = scope.querySelectorAll('.reveal:not(.in)');
    if (!io) { els.forEach(el => el.classList.add('in')); return; }
    els.forEach((el, i) => {
      el.style.transitionDelay = Math.min(i * 60, 360) + 'ms';
      io.observe(el);
    });
  }

  /* ---------- Animated counters ---------- */
  function runCounters(scope) {
    scope.querySelectorAll('[data-count]').forEach(el => {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      if (reduceMotion) { el.textContent = target + suffix; return; }
      const dur = 1100;
      let start = null;
      const tick = ts => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- Contact form (demo) ---------- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const note = document.getElementById('formNote');
      const name = document.getElementById('name');
      if (!name.value.trim()) {
        note.textContent = 'Please enter your name so we can reach you.';
        note.style.color = '#b4452f';
        name.focus();
        return;
      }
      note.style.color = '';
      note.textContent = 'Thank you, ' + name.value.trim().split(' ')[0] +
        '! This is a demo form — please call (918) 463-5143 and we’ll be glad to help.';
      form.querySelector('button').textContent = 'Request received ✓';
    });
  }

  /* ---------- Year ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Init ---------- */
  revealIn(document);
  runCounters(document);
})();
