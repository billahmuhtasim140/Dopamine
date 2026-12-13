/* ==========================================================
   Dopamine Inn — shared behaviour + site settings
   Edit SITE below: phone, email, hours and the form endpoint
   update on every page automatically.
   ========================================================== */
window.SITE = {
  name: 'Dopamine Inn',
  address: 'C & B No. 1 Poll, Barishal, Barisal, Bangladesh, 8200',
  phone: '[Add phone number]',          // e.g. '+880 1XXX-XXXXXX'
  email: '[Add email address]',         // e.g. 'hello@yourdomain.com'
  hours: [
    { days: '[Add days]', time: '[Add opening hours]' }
    // add more rows: { days: 'Friday', time: '...' }
  ],
  facebook: 'https://www.facebook.com/dopamine.inn/',
  currency: '৳',
  // Reservation and contact forms POST JSON here (Formspree, Getform, your own API...).
  // Leave empty and the forms only prepare a summary; nothing is sent anywhere.
  formEndpoint: ''
};

(function () {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const isPlaceholder = v => /^\[.*\]$/.test(v);

  /* ---- Fill site details ---- */
  const mapQuery = encodeURIComponent(S.address);
  $$('[data-site="address"]').forEach(e => (e.textContent = S.address));
  $$('[data-site="facebook"]').forEach(e => (e.href = S.facebook));
  $$('[data-site="directions"]').forEach(e => (e.href = 'https://www.google.com/maps/dir/?api=1&destination=' + mapQuery));
  $$('[data-site="map"]').forEach(e => (e.src = 'https://www.google.com/maps?q=' + mapQuery + '&output=embed'));
  $$('[data-site="phone"]').forEach(e => {
    const digits = S.phone.replace(/\D/g, '');
    if (!isPlaceholder(S.phone) && digits.length >= 7) {
      const a = document.createElement('a');
      a.href = 'tel:' + S.phone.replace(/[^\d+]/g, '');
      a.textContent = S.phone;
      e.replaceChildren(a);
    } else e.textContent = S.phone;
  });
  $$('[data-site="email"]').forEach(e => {
    if (!isPlaceholder(S.email) && S.email.includes('@')) {
      const a = document.createElement('a');
      a.href = 'mailto:' + S.email;
      a.textContent = S.email;
      e.replaceChildren(a);
    } else e.textContent = S.email;
  });
  $$('[data-site="hours"]').forEach(ul => {
    ul.replaceChildren(...S.hours.map(h => {
      const li = document.createElement('li');
      const d = document.createElement('span'); d.textContent = h.days;
      const t = document.createElement('span'); t.textContent = h.time;
      li.append(d, t);
      return li;
    }));
  });
  $$('[data-year]').forEach(e => (e.textContent = new Date().getFullYear()));

  /* ---- Mobile menu ---- */
  const toggle = $('.nav-toggle'), nav = $('#siteNav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });
    $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
    window.matchMedia('(min-width:861px)').addEventListener('change', () => setMenu(false));
  }

  /* ---- Header shadow + back to top ---- */
  const header = $('.nav'), top = $('.to-top');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 8);
    if (top) top.classList.toggle('show', y > 600);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  if (top) top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---- Scroll reveal ---- */
  const items = $$('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  /* ---- Page transition: quick fade between pages ---- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(() => (location.href = a.href), 200);
  });
  window.addEventListener('pageshow', () => document.body.classList.remove('leaving'));
})();
