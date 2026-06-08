/* ============================================================
   Portfolio — interactions
   Plain vanilla JS, no dependencies.
   ============================================================ */
(function () {
  'use strict';

  const header   = document.getElementById('header');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');

  /* ---- Sticky header background on scroll ---- */
  const onScroll = () => {
    if (window.scrollY > 24) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile menu ---- */
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  // close menu after tapping a link
  navLinks.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    })
  );

  /* ---- Reveal on scroll ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---- Active nav link based on section in view ---- */
  const sections = document.querySelectorAll('main section[id]');
  const linkFor = (id) => navLinks.querySelector(`a[href="#${id}"]`);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const link = linkFor(e.target.id);
          if (!link) return;
          if (e.isIntersecting) {
            navLinks.querySelectorAll('a.active').forEach((a) => a.classList.remove('active'));
            link.classList.add('active');
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---- Project filtering ---- */
  const filters = document.getElementById('projFilters');
  const cards = document.querySelectorAll('#projGrid .proj-card');
  if (filters) {
    filters.addEventListener('click', (ev) => {
      const btn = ev.target.closest('.filter-btn');
      if (!btn) return;
      filters.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      cards.forEach((card) => {
        const cats = card.dataset.cat || '';
        const show = f === 'all' || cats.includes(f);
        card.style.display = show ? '' : 'none';
      });
    });
  }

  /* ---- Whole-card click → case-study page (inner <a> links still work) ---- */
  const grid = document.getElementById('projGrid');
  if (grid) {
    grid.addEventListener('click', (ev) => {
      if (ev.target.closest('a')) return;
      const card = ev.target.closest('.proj-card[data-href]');
      if (card) window.location.href = card.dataset.href;
    });
  }

  /* ---- Footer year ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
