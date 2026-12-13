/* ==========================================================
   Dopamine Inn — menu data + rendering
   EVERYTHING below in MENU is demonstration content.
   - Edit names, descriptions and prices right here.
   - price: null shows "—". Use a number (e.g. 350) to show ৳ 350.
   - image: '' shows a branded placeholder. Put a photo in
     assets/images/food/ and set image: 'assets/images/food/burger.jpg'
   - popular: true adds the "Popular" badge and can feature the dish on Home.
   ========================================================== */
const MENU = {
  categories: [
    { id: 'starters', name: 'Starters' },
    { id: 'burgers', name: 'Burgers & Sandwiches' },
    { id: 'mains', name: 'Mains' },
    { id: 'pasta', name: 'Pasta' },
    { id: 'drinks', name: 'Drinks' },
    { id: 'desserts', name: 'Desserts' }
  ],
  items: [
    { cat: 'starters', name: 'Crispy Chicken Wings', desc: 'Sample item. Crisp wings tossed in a house sauce.', price: null, popular: false, image: '' },
    { cat: 'starters', name: 'Loaded Fries', desc: 'Sample item. Fries with cheese sauce and toppings.', price: null, popular: true, image: '' },
    { cat: 'starters', name: 'Garlic Bread', desc: 'Sample item. Toasted bread with garlic butter.', price: null, popular: false, image: '' },
    { cat: 'burgers', name: 'Signature Beef Burger', desc: 'Sample item. Grilled patty, cheese and fresh vegetables in a soft bun.', price: null, popular: true, image: '' },
    { cat: 'burgers', name: 'Crispy Chicken Burger', desc: 'Sample item. Crunchy chicken fillet with sauce and lettuce.', price: null, popular: false, image: '' },
    { cat: 'burgers', name: 'Club Sandwich', desc: 'Sample item. Layered sandwich served with fries.', price: null, popular: false, image: '' },
    { cat: 'mains', name: 'Grilled Chicken Platter', desc: 'Sample item. Grilled chicken with sides and sauce.', price: null, popular: true, image: '' },
    { cat: 'mains', name: 'Beef Steak', desc: 'Sample item. Pan-seared steak with mashed potato and vegetables.', price: null, popular: false, image: '' },
    { cat: 'mains', name: 'Chicken Fried Rice', desc: 'Sample item. Wok-tossed rice with chicken and vegetables.', price: null, popular: false, image: '' },
    { cat: 'pasta', name: 'Creamy Chicken Alfredo', desc: 'Sample item. Fettuccine in a creamy sauce with chicken.', price: null, popular: true, image: '' },
    { cat: 'pasta', name: 'Spicy Arrabbiata', desc: 'Sample item. Penne in a spicy tomato sauce.', price: null, popular: false, image: '' },
    { cat: 'pasta', name: 'Baked Mac & Cheese', desc: 'Sample item. Macaroni baked under a cheese crust.', price: null, popular: false, image: '' },
    { cat: 'drinks', name: 'Cold Coffee', desc: 'Sample item. Chilled coffee blended with milk and ice.', price: null, popular: true, image: '' },
    { cat: 'drinks', name: 'Mint Lemonade', desc: 'Sample item. Fresh lemon and mint over ice.', price: null, popular: false, image: '' },
    { cat: 'drinks', name: 'Fresh Lime Soda', desc: 'Sample item. Sweet or salty, your choice.', price: null, popular: false, image: '' },
    { cat: 'drinks', name: 'Hot Latte', desc: 'Sample item. Espresso with steamed milk.', price: null, popular: false, image: '' },
    { cat: 'desserts', name: 'Chocolate Lava Cake', desc: 'Sample item. Warm cake with a molten chocolate centre.', price: null, popular: true, image: '' },
    { cat: 'desserts', name: 'Brownie with Ice Cream', desc: 'Sample item. Fudgy brownie with a scoop of vanilla.', price: null, popular: false, image: '' },
    { cat: 'desserts', name: 'Caramel Pudding', desc: 'Sample item. Silky pudding with caramel.', price: null, popular: false, image: '' }
  ]
};

(function () {
  const cur = (window.SITE && window.SITE.currency) || '৳';
  const catName = id => (MENU.categories.find(c => c.id === id) || {}).name || '';

  function priceText(p) { return p == null || p === '' ? '—' : cur + ' ' + p; }

  function card(item) {
    const el = document.createElement('article');
    el.className = 'dish';
    const img = document.createElement('div');
    img.className = 'dish-img';
    if (item.image) {
      const pic = document.createElement('img');
      pic.className = 'pic'; pic.src = item.image; pic.alt = item.name; pic.loading = 'lazy';
      img.append(pic);
    } else {
      const ph = document.createElement('img');
      ph.className = 'ph'; ph.src = 'assets/images/logo-mark.png'; ph.alt = ''; ph.width = 80; ph.height = 68;
      img.append(ph);
    }
    const body = document.createElement('div');
    body.className = 'dish-body';
    const h = document.createElement('h3'); h.textContent = item.name;
    const p = document.createElement('p'); p.textContent = item.desc;
    const foot = document.createElement('div'); foot.className = 'dish-foot';
    const price = document.createElement('span'); price.className = 'price'; price.textContent = priceText(item.price);
    if (item.price == null || item.price === '') price.setAttribute('aria-label', 'Price to be added');
    foot.append(price);
    if (item.popular) { const b = document.createElement('span'); b.className = 'badge'; b.textContent = 'Popular'; foot.append(b); }
    body.append(h, p, foot);
    el.append(img, body);
    return el;
  }

  /* ---- Home: featured dishes ---- */
  const featured = document.getElementById('featured');
  if (featured) {
    featured.replaceChildren(...MENU.items.filter(i => i.popular).slice(0, 3).map(card));
    return;
  }

  /* ---- Menu page ---- */
  const root = document.getElementById('menuRoot');
  if (!root) return;
  const chips = document.getElementById('chips');
  const search = document.getElementById('menuSearch');
  const count = document.getElementById('menuCount');
  const empty = document.getElementById('menuEmpty');
  let active = 'all';

  const cats = [{ id: 'all', name: 'All' }, ...MENU.categories];
  cats.forEach(c => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.dataset.cat = c.id; b.textContent = c.name;
    b.setAttribute('aria-pressed', c.id === 'all' ? 'true' : 'false');
    chips.append(b);
  });
  chips.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    active = b.dataset.cat;
    chips.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    render();
  });
  search.addEventListener('input', render);
  document.getElementById('menuClear').addEventListener('click', () => {
    search.value = ''; active = 'all';
    chips.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.cat === 'all')));
    render(); search.focus();
  });

  function render() {
    const q = search.value.trim().toLowerCase();
    const list = MENU.items.filter(i =>
      (active === 'all' || i.cat === active) &&
      (!q || (i.name + ' ' + i.desc + ' ' + catName(i.cat)).toLowerCase().includes(q)));
    root.replaceChildren();
    MENU.categories.forEach(c => {
      const group = list.filter(i => i.cat === c.id);
      if (!group.length) return;
      const sec = document.createElement('section');
      sec.className = 'menu-group';
      sec.setAttribute('aria-labelledby', 'g-' + c.id);
      const h = document.createElement('h2'); h.id = 'g-' + c.id; h.textContent = c.name;
      const grid = document.createElement('div'); grid.className = 'dish-grid';
      grid.append(...group.map(card));
      sec.append(h, grid);
      root.append(sec);
    });
    empty.hidden = list.length > 0;
    count.textContent = list.length === 1 ? '1 dish' : list.length + ' dishes';
  }
  render();
})();
