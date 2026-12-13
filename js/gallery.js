/* ==========================================================
   Dopamine Inn — gallery data, filtering and lightbox
   Add photos by appending to PHOTOS. Filter buttons are built
   from the `cat` values, so a new category appears on its own.
   To add food photos: save them in assets/images/food/ and add e.g.
   { src:'assets/images/food/burger.jpg', w:1200, h:900, cat:'Food', alt:'Signature burger', caption:'Signature burger' }
   ========================================================== */
const PHOTOS = [
  { src: 'assets/images/hero.webp', w: 1632, h: 637, cat: 'Interior', alt: 'The dining room with arched alcoves, wooden tables and the lit Dopamine sign at the counter', caption: 'The dining room, looking toward the counter' },
  { src: 'assets/images/arches.webp', w: 502, h: 637, cat: 'Lighting', alt: 'A softly lit arched alcove with shelves and a wall light', caption: 'Arched alcoves with a warm glow' },
  { src: 'assets/images/counter.webp', w: 440, h: 637, cat: 'Interior', alt: 'The counter with the illuminated Dopamine sign and round tables in front', caption: 'The Dopamine counter' },
  { src: 'assets/images/seating.webp', w: 550, h: 407, cat: 'Seating', alt: 'Rows of wooden tables with grey-green velvet chairs', caption: 'Tables and velvet chairs' },
  { src: 'assets/images/mirrors.webp', w: 420, h: 637, cat: 'Interior', alt: 'Round sage-green mirrors set into a panelled wall', caption: 'Round mirrors on the sage wall' },
  { src: 'assets/images/lights.webp', w: 770, h: 300, cat: 'Lighting', alt: 'Pendant lamps and track lights above the dining room', caption: 'Pendant and track lighting' },
  { src: 'assets/images/rounds.webp', w: 480, h: 307, cat: 'Seating', alt: 'Round tables and tan chairs near the entrance', caption: 'Round tables by the entrance' },
  { src: 'assets/images/niche.webp', w: 452, h: 440, cat: 'Lighting', alt: 'A lit arched niche with floating shelves and small plants', caption: 'A lit niche with shelves' }
];

(function () {
  const grid = document.getElementById('galleryGrid');
  const bar = document.getElementById('galleryFilters');
  if (!grid) return;
  let active = 'All';
  const cats = ['All', ...new Set(PHOTOS.map(p => p.cat))];

  cats.forEach(c => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = c; b.dataset.cat = c;
    b.setAttribute('aria-pressed', String(c === 'All'));
    bar.append(b);
  });
  bar.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    active = b.dataset.cat;
    bar.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    render();
  });

  let shown = [];
  function render() {
    shown = PHOTOS.filter(p => active === 'All' || p.cat === active);
    grid.replaceChildren(...shown.map((p, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'g-item';
      b.setAttribute('aria-label', 'Open photo: ' + p.caption);
      const img = document.createElement('img');
      img.src = p.src; img.alt = p.alt; img.width = p.w; img.height = p.h; img.loading = i < 3 ? 'eager' : 'lazy';
      const cap = document.createElement('span'); cap.textContent = p.caption; cap.setAttribute('aria-hidden', 'true');
      b.append(img, cap);
      b.addEventListener('click', () => open(i, b));
      return b;
    }));
  }

  /* ---- Lightbox ---- */
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('figcaption');
  const btnClose = lb.querySelector('.lb-close');
  const btnPrev = lb.querySelector('.lb-prev');
  const btnNext = lb.querySelector('.lb-next');
  let index = 0, opener = null;

  function show(i) {
    index = (i + shown.length) % shown.length;
    const p = shown[index];
    lbImg.src = p.src; lbImg.alt = p.alt; lbCap.textContent = p.caption + ' (' + (index + 1) + ' of ' + shown.length + ')';
  }
  function open(i, from) {
    opener = from; show(i);
    lb.classList.add('open'); document.body.style.overflow = 'hidden';
    btnClose.focus();
  }
  function close() {
    lb.classList.remove('open'); document.body.style.overflow = '';
    if (opener) opener.focus();
  }
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', () => show(index - 1));
  btnNext.addEventListener('click', () => show(index + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
    else if (e.key === 'Tab') {   // keep focus inside the lightbox
      const f = [btnClose, btnPrev, btnNext];
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  let x0 = null;
  lb.addEventListener('touchstart', e => (x0 = e.touches[0].clientX), { passive: true });
  lb.addEventListener('touchend', e => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  render();
})();
