import { restaurants as DATA_RESTAURANTS, orderHistory as DATA_HISTORY, userProfile as DATA_USER, trackingStages as DATA_STAGES, coupons as DATA_COUPONS } from './data.js';
import { loadAppState, saveAppState } from './storage.js';
import { showLoading } from './ui.js';

// Application data (imported)
const restaurants = DATA_RESTAURANTS;
const orderHistory = DATA_HISTORY;
let userProfile = JSON.parse(JSON.stringify(DATA_USER));
const trackingStages = DATA_STAGES;

// App state
const state = {
  cart: [],
  coupon: null,
  subtotal: 0,
  discount: 0,
  selectedCategory: 'All',
  searchTerm: '',
  selectedRestaurantIndex: 0,
  currentView: 'home',
  selectedPayment: 'Credit Card',
  sortBy: '',
  trackingIndex: 0,
  trackingTimer: null,
  activeOrder: null,
  pastOrders: [],
  favorites: { restaurants: [], items: [] }
};

// DOM refs
const restaurantsEl = document.getElementById('restaurants');
const menuEl = document.getElementById('menu');
const historyEl = document.getElementById('history');
const cartSummaryEl = document.getElementById('cartSummary');
const couponInput = document.getElementById('couponInput');
const applyCouponBtn = document.getElementById('applyCouponBtn');
const filterChipsEl = document.getElementById('filterChips');
const restaurantSearchEl = document.getElementById('restaurantSearch');
const featuredVendorCopyEl = document.getElementById('featuredVendorCopy');
const heroFoodIconEl = document.getElementById('heroFoodIcon');
const heroRatingBadgeEl = document.getElementById('heroRatingBadge');
const restaurantNameEl = document.getElementById('restaurantName');
const restaurantDescriptionEl = document.getElementById('restaurantDescription');
const restaurantCuisineEl = document.getElementById('restaurantCuisine');
const restaurantDeliveryEl = document.getElementById('restaurantDelivery');
const restaurantCategoryEl = document.getElementById('restaurantCategory');
const restaurantRatingEl = document.getElementById('restaurantRating');
const popularDishesEl = document.getElementById('popularDishes');
const restaurantBannerEl = document.getElementById('restaurantBanner');
const homeMenuPreviewEl = document.getElementById('homeMenuPreview');
const cartPaymentOptionsEl = document.getElementById('cartPaymentOptions');
const paymentOptionsEl = document.getElementById('paymentOptions');
const paymentSummaryEl = document.getElementById('paymentSummary');
const confirmationDetailsEl = document.getElementById('confirmationDetails');
const trackingTimelineEl = document.getElementById('trackingTimeline');
const deliveryProgressEl = document.getElementById('deliveryProgress');
const riderInfoEl = document.getElementById('riderInfo');
const etaInfoEl = document.getElementById('etaInfo');
const profileInfoEl = document.getElementById('profileInfo');
const addressListEl = document.getElementById('addressList');
const paymentMethodListEl = document.getElementById('paymentMethodList');
const reviewPaymentBtn = document.getElementById('reviewPaymentBtn');
const confirmPaymentBtn = document.getElementById('confirmPaymentBtn');
const trackOrderBtn = document.getElementById('trackOrderBtn');
const sortSelectEl = document.getElementById('sortSelect');
const navButtons = document.querySelectorAll('.nav-item');
const toastContainer = document.getElementById('toastContainer');
const favRestaurantsEl = document.getElementById('favRestaurants');
const favItemsEl = document.getElementById('favItems');

// image fallback placeholder
const FALLBACK_SRC = 'assets/bistro.jpg';
const PAYMENT_METHODS = ['Credit Card', 'Debit Card', 'UPI', 'Cash on Delivery'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s().-]{7,20}$/;

function attachImageFallbacks(root = document) {
  if (!root) return;
  root.querySelectorAll('img').forEach((img) => {
    if (img.dataset.fallbackAttached) return;
    img.dataset.fallbackAttached = 'true';
    img.addEventListener('error', () => {
      if (img.src !== FALLBACK_SRC) img.src = FALLBACK_SRC;
    });
  });
}

const coupons = DATA_COUPONS || {};

function isValidEmail(value) {
  return EMAIL_REGEX.test(value);
}

function isValidPhone(value) {
  return PHONE_REGEX.test(value);
}

// Load persisted data
function hydrate() {
  const saved = loadAppState();
  if (!saved) return;
  if (saved.favorites) state.favorites = saved.favorites;
  if (saved.cart) state.cart = saved.cart;
  if (saved.coupon) state.coupon = saved.coupon;
  if (saved.selectedPayment) state.selectedPayment = saved.selectedPayment;
  if (saved.pastOrders) state.pastOrders = saved.pastOrders;
  if (saved.userProfile) userProfile = saved.userProfile;
}

function persist() { saveAppState({ favorites: state.favorites, cart: state.cart, coupon: state.coupon, selectedPayment: state.selectedPayment, pastOrders: state.pastOrders, userProfile }); }

function showNotification(message, type = 'info', timeout = 3500) {
  if (!toastContainer) return;
  const node = document.createElement('div');
  node.className = `toast ${type}`;
  node.textContent = message;
  toastContainer.appendChild(node);
  requestAnimationFrame(() => node.classList.add('show'));
  setTimeout(() => { node.classList.remove('show'); setTimeout(() => node.remove(), 300); }, timeout);
}

function toggleFavorite(type, key) {
  const list = state.favorites[type];
  const idx = list.indexOf(key);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(key);
  persist();
  renderRestaurants(); renderMenu(); renderHomeMenuPreview(); renderProfile(); renderFavorites();
}

function _animateFavKey(type, key) {
  const selector = `.fav-btn[data-type="${type}"][data-key="${key}"]`;
  document.querySelectorAll(selector).forEach((el) => {
    el.classList.add('animate');
    setTimeout(() => el.classList.remove('animate'), 260);
  });
}

function findMenuItem(name) {
  for (const restaurant of restaurants) {
    const item = restaurant.menu.find((menuItem) => menuItem.name === name);
    if (item) return item;
  }
  return null;
}

function findRestaurantByName(name) {
  return restaurants.find((restaurant) => restaurant.name === name) || null;
}

function renderFavorites() {
  const favR = state.favorites.restaurants || [];
  const favI = state.favorites.items || [];

  if (!favRestaurantsEl || !favItemsEl) return;

  if (favR.length === 0) {
    favRestaurantsEl.innerHTML = '<div class="empty-state">No favorite restaurants yet. Tap the heart on any restaurant to save it here.</div>';
  } else {
    favRestaurantsEl.innerHTML = favR.map((name) => {
      const r = restaurants.find((x) => x.name === name);
      if (!r) return '';
      return `
        <article class="restaurant-card fav-card" data-name="${r.name}" tabindex="0">
          <img src="${r.image}" alt="${r.name}" class="restaurant-thumb" />
          <div style="flex:1">
            <strong>${r.name}</strong>
            <p>${r.type}</p>
            <div style="margin-top:6px;color:var(--muted);font-size:0.85rem">${r.delivery}</div>
          </div>
          <button class="fav-btn active" data-type="restaurants" data-key="${r.name}" aria-label="Unfavorite">♥</button>
        </article>
      `;
    }).join('');

    attachImageFallbacks(favRestaurantsEl);
    favRestaurantsEl.querySelectorAll('.restaurant-card').forEach((card) => {
      card.addEventListener('click', () => {
        const name = card.dataset.name;
        const idx = restaurants.findIndex((r) => r.name === name);
        if (idx >= 0) {
          state.selectedRestaurantIndex = idx;
          updateFeaturedVendor(); renderRestaurantDetails(); renderMenu(); setView('search');
        }
      });
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter') card.click(); });
    });

    favRestaurantsEl.querySelectorAll('.fav-btn').forEach((btn) => btn.addEventListener('click', (e) => { e.stopPropagation(); toggleFavorite(btn.dataset.type, btn.dataset.key); showNotification('Removed from favorites'); }));
  }

  if (favI.length === 0) {
    favItemsEl.innerHTML = '<div class="empty-state">No favorite dishes yet. Tap the heart on any dish to save it for later.</div>';
  } else {
    favItemsEl.innerHTML = favI.map((key) => {
      let found = null; let rname='';
      for (const r of restaurants) { const it = r.menu.find(m => m.name === key); if (it) { found = it; rname = r.name; break; } }
      if (!found) return '';
      return `
        <article class="menu-item fav-item" tabindex="0">
          <img src="${found.img}" alt="${found.name}" class="menu-thumb" />
          <div class="label-row">
            <div class="menu-copy">
              <strong>${found.name}</strong>
              <p>${found.desc}</p>
              <p style="color:var(--muted);font-size:0.82rem">${rname}</p>
            </div>
          </div>
          <div class="menu-actions">
            <div class="pill-price">$${found.price.toFixed(2)}</div>
            <button class="add-btn" data-name="${found.name}" data-price="${found.price}">Add</button>
            <button class="fav-btn active" data-type="items" data-key="${found.name}" aria-label="Unfavorite">♥</button>
          </div>
        </article>
      `;
    }).join('');

    attachImageFallbacks(favItemsEl);
    favItemsEl.querySelectorAll('.add-btn').forEach((b) => b.addEventListener('click', () => addItem(b.dataset.name, Number(b.dataset.price))));
    favItemsEl.querySelectorAll('.fav-btn').forEach((btn) => btn.addEventListener('click', (e) => { e.stopPropagation(); toggleFavorite(btn.dataset.type, btn.dataset.key); showNotification('Removed from favorites'); }));
  }
}

function init() {
  hydrate();
  renderFilters();
  renderRestaurants();
  renderRestaurantDetails();
  renderMenu();
  renderHomeMenuPreview();
  renderHistory();
  renderPaymentOptions();
  renderCartPaymentOptions();
  renderProfile();
  renderFavorites();
  renderTrackingTimeline();
  updateCart();
  attachEvents();
  attachImageFallbacks();
  setView('home');
  buildSearchSuggestions();
}

function attachEvents() {
  if (restaurantSearchEl) restaurantSearchEl.addEventListener('input', (event) => {
    state.searchTerm = event.target.value.trim();
    renderRestaurants();
  });

  if (applyCouponBtn) applyCouponBtn.addEventListener('click', () => {
    const code = couponInput.value.trim().toUpperCase();
    const rate = coupons[code];
    if (rate) {
      state.coupon = code;
      applyCouponBtn.textContent = 'Applied';
      applyCouponBtn.disabled = true;
      updateCart();
      persist();
      showNotification(`Coupon applied — ${Math.round(rate * 100)}% off`);
    } else {
      showNotification('Invalid coupon code. Try SAVE20', 'error');
    }
  });

  if (reviewPaymentBtn) reviewPaymentBtn.addEventListener('click', () => {
    if (state.cart.length === 0) { showNotification('Add some items before placing an order.', 'error'); return; }
    renderPaymentSummary();
    setView('payment');
  });

  if (confirmPaymentBtn) confirmPaymentBtn.addEventListener('click', completePayment);
  if (trackOrderBtn) trackOrderBtn.addEventListener('click', () => setView('orders'));

  navButtons.forEach((button) => {
    button.addEventListener('click', () => setView(button.dataset.view));
    button.addEventListener('keydown', (e) => { if (e.key === 'Enter') button.click(); });
  });

  if (sortSelectEl) sortSelectEl.addEventListener('change', (e) => { state.sortBy = e.target.value || ''; renderRestaurants(); });
}

function setView(view) {
  state.currentView = view;
  document.querySelectorAll('.page-section').forEach((section) => {
    section.classList.toggle('hidden', section.id !== `${view}Page`);
  });
  navButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.view === view);
  });

  if (view === 'search') { restaurantSearchEl && restaurantSearchEl.focus(); }
  if (view === 'cart') { updateCart(); renderCartPaymentOptions(); }
  if (view === 'payment') renderPaymentSummary();
  if (view === 'orders') { renderTrackingTimeline(); renderHistory(); }
}

function renderRestaurantDetails() {
  const selectedRestaurant = restaurants[state.selectedRestaurantIndex];
  if (!selectedRestaurant) return;
  if (restaurantNameEl) restaurantNameEl.textContent = selectedRestaurant.name;
  if (restaurantDescriptionEl) restaurantDescriptionEl.textContent = selectedRestaurant.description;
  if (restaurantCuisineEl) restaurantCuisineEl.textContent = selectedRestaurant.type;
  if (restaurantDeliveryEl) restaurantDeliveryEl.textContent = selectedRestaurant.delivery;
  if (restaurantCategoryEl) restaurantCategoryEl.textContent = selectedRestaurant.category;
  if (restaurantRatingEl) restaurantRatingEl.textContent = selectedRestaurant.rating || '4.9 ★';
  if (restaurantBannerEl) {
    // Use explicit gradient banners per restaurant for consistent visuals
    const bannerMap = {
      'Bistro 24': 'linear-gradient(135deg, rgba(255,159,67,0.5), rgba(20,31,55,0.95))',
      'Urban Grill': 'linear-gradient(135deg, rgba(249,115,22,0.5), rgba(22,35,47,0.95))',
      'Sushi Sphere': 'linear-gradient(135deg, rgba(251,113,133,0.5), rgba(16,30,52,0.95))'
    };
    const bg = bannerMap[selectedRestaurant.name] || selectedRestaurant.banner || '';
    restaurantBannerEl.style.background = bg;
    // place centered emoji overlay
    restaurantBannerEl.innerHTML = `<div class="banner-emoji">${selectedRestaurant.icon || ''}</div>`;
  }

  if (popularDishesEl) {
    popularDishesEl.innerHTML = selectedRestaurant.popularDishes.map((dish) => `
      <span class="dish-tag">${dish}</span>
    `).join('');
  }
  attachImageFallbacks(restaurantBannerEl);
}

function renderHomeMenuPreview() {
  if (!homeMenuPreviewEl) return;
  const selectedRestaurant = restaurants[state.selectedRestaurantIndex];
  homeMenuPreviewEl.innerHTML = '';
  showLoading(homeMenuPreviewEl, 3, 'menu');
  setTimeout(() => {
    homeMenuPreviewEl.innerHTML = selectedRestaurant.menu.slice(0, 3).map((item) => `
      <article class="menu-item" tabindex="0">
        <img src="${item.img}" alt="${item.name}" class="menu-thumb" />
        <div class="label-row">
          <div class="menu-copy">
            <strong>${item.name}</strong>
            <p>${item.desc}</p>
          </div>
        </div>
        <div class="menu-actions">
          <div class="pill-price">$${item.price.toFixed(2)}</div>
          <button class="add-btn" data-name="${item.name}" data-price="${item.price}">Add</button>
          <button class="fav-btn" data-type="items" data-key="${item.name}" aria-label="Favorite item">${state.favorites.items.includes(item.name) ? '♥' : '♡'}</button>
        </div>
      </article>
    `).join('');

    attachImageFallbacks(homeMenuPreviewEl);
    homeMenuPreviewEl.querySelectorAll('.add-btn').forEach((button) => { button.addEventListener('click', () => addItem(button.dataset.name, Number(button.dataset.price))); });
    homeMenuPreviewEl.querySelectorAll('.fav-btn').forEach((btn) => btn.addEventListener('click', (e) => { e.stopPropagation(); const type = btn.dataset.type, key = btn.dataset.key; const was = state.favorites[type].includes(key); toggleFavorite(type, key); _animateFavKey(type, key); showNotification(was ? 'Removed from favorites' : 'Added to favorites'); }));
  }, 350);
}

function renderMenu() {
  if (!menuEl) return;
  const selectedRestaurant = restaurants[state.selectedRestaurantIndex];
  menuEl.innerHTML = '';
  showLoading(menuEl, selectedRestaurant.menu.length, 'menu');
  setTimeout(() => {
    menuEl.innerHTML = selectedRestaurant.menu.map((item) => `
      <article class="menu-item" tabindex="0">
        <img src="${item.img}" alt="${item.name}" class="menu-thumb" />
        <div class="label-row">
          <div class="menu-copy">
            <strong>${item.name}</strong>
            <p>${item.desc}</p>
            <p>${item.calories}</p>
          </div>
        </div>
        <div class="menu-actions">
          <div class="pill-price">$${item.price.toFixed(2)}</div>
          <button class="add-btn" data-name="${item.name}" data-price="${item.price}">Add</button>
          <button class="fav-btn" data-type="items" data-key="${item.name}" aria-label="Favorite item">${state.favorites.items.includes(item.name) ? '♥' : '♡'}</button>
        </div>
      </article>
    `).join('');

    attachImageFallbacks(menuEl);
    menuEl.querySelectorAll('.add-btn').forEach((button) => { button.addEventListener('click', () => addItem(button.dataset.name, Number(button.dataset.price))); });
    menuEl.querySelectorAll('.fav-btn').forEach((btn) => btn.addEventListener('click', (e) => { e.stopPropagation(); const type = btn.dataset.type, key = btn.dataset.key; const was = state.favorites[type].includes(key); toggleFavorite(type, key); _animateFavKey(type, key); showNotification(was ? 'Removed from favorites' : 'Added to favorites'); }));
    menuEl.querySelectorAll('.menu-item').forEach(mi => mi.addEventListener('keydown', (e)=>{ if(e.key==='Enter') mi.click(); }));
  }, 350);
}

function addItem(name, price) {
  const existing = state.cart.find((entry) => entry.name === name);
  if (existing) { existing.qty += 1; } else { state.cart.push({ name, price, qty: 1 }); }
  updateCart();
  persist();
  showNotification(`${name} added to cart`);
}

function renderFilters() {
  if (!filterChipsEl) return;
  const categories = ['All', ...new Set(restaurants.map((restaurant) => restaurant.category))];
  filterChipsEl.innerHTML = categories.map((category) => `
    <button class="filter-chip ${state.selectedCategory === category ? 'active' : ''}" data-category="${category}">${category}</button>
  `).join('');

  filterChipsEl.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => { state.selectedCategory = chip.dataset.category; renderFilters(); renderRestaurants(); });
  });
}

function renderRestaurants() {
  if (!restaurantsEl) return;
  const term = state.searchTerm.toLowerCase();
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesCategory = state.selectedCategory === 'All' || restaurant.category === state.selectedCategory;
    const inRestaurant = `${restaurant.name} ${restaurant.category} ${restaurant.type}`.toLowerCase().includes(term);
    const inMenu = restaurant.menu && restaurant.menu.some((m) => m.name.toLowerCase().includes(term));
    const matchesSearch = !term || inRestaurant || inMenu;
    return matchesCategory && matchesSearch;
  });

  // Apply sort if requested
  const sort = state.sortBy;
  if (sort) {
    if (sort === 'rating_desc') {
      filteredRestaurants.sort((a, b) => parseFloat(b.rating || '0') - parseFloat(a.rating || '0'));
    } else if (sort === 'delivery_asc') {
      const parseDelivery = (s) => { const m = String(s).match(/\d+/); return m ? parseInt(m[0], 10) : 0; };
      filteredRestaurants.sort((a, b) => parseDelivery(a.delivery) - parseDelivery(b.delivery));
    } else if (sort === 'cuisine_az') {
      filteredRestaurants.sort((a, b) => (a.category || '').localeCompare(b.category || ''));
    } else if (sort === 'name_az') {
      filteredRestaurants.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }
  }

  if (filteredRestaurants.length === 0) {
    restaurantsEl.innerHTML = '<div class="empty-state">No restaurants match that search. Try a different cuisine or keyword.</div>';
    return;
  }

  restaurantsEl.innerHTML = filteredRestaurants.map((restaurant) => `
    <article class="restaurant-card ${state.selectedRestaurantIndex === restaurants.indexOf(restaurant) ? 'active' : ''}" data-index="${restaurants.indexOf(restaurant)}" tabindex="0">
      <img src="${restaurant.image}" alt="${restaurant.name}" class="restaurant-thumb" />
      <div class="label-row">
        <div class="restaurant-meta">
          <strong>${restaurant.name}</strong>
          <p>${restaurant.type}</p>
        </div>
      </div>
      <div class="badge-price">${restaurant.delivery}</div>
      <button class="fav-btn" data-type="restaurants" data-key="${restaurant.name}" aria-label="Favorite restaurant">${state.favorites.restaurants.includes(restaurant.name) ? '♥' : '♡'}</button>
    </article>
  `).join('');

  attachImageFallbacks(restaurantsEl);
  restaurantsEl.querySelectorAll('.restaurant-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.selectedRestaurantIndex = Number(card.dataset.index);
      updateFeaturedVendor(); renderRestaurantDetails(); renderMenu(); renderHomeMenuPreview(); renderRestaurants();
    });
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter') card.click(); });
  });

  restaurantsEl.querySelectorAll('.fav-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); const type = btn.dataset.type, key = btn.dataset.key; const was = state.favorites[type].includes(key); toggleFavorite(type, key); _animateFavKey(type, key); showNotification(was ? 'Removed from favorites' : 'Added to favorites'); });
  });
}

function updateFeaturedVendor() {
  const selectedRestaurant = restaurants[state.selectedRestaurantIndex];
  const featuredHeader = featuredVendorCopyEl.querySelector('h3');
  const featuredDescription = featuredVendorCopyEl.querySelector('p:last-of-type');
  if (featuredHeader) featuredHeader.textContent = `${selectedRestaurant.name} is leading the rush with craveable favorites.`;
  if (featuredDescription) featuredDescription.textContent = `${selectedRestaurant.description} ${selectedRestaurant.delivery} average delivery to your area.`;
  heroFoodIconEl.textContent = selectedRestaurant.icon || '';
  heroRatingBadgeEl.textContent = selectedRestaurant.rating || '4.9 ★';
}

function updateCart() {
  state.subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  state.discount = (state.coupon && coupons[state.coupon]) ? Math.round(state.subtotal * coupons[state.coupon] * 100) / 100 : 0;
  const total = state.subtotal - state.discount;

  if (state.cart.length === 0) { cartSummaryEl.innerHTML = '<div class="empty-state">Your cart is empty. Add a few favorites to start.</div>'; }
  else {
    cartSummaryEl.innerHTML = `
      ${state.cart.map((item) => {
        const menuItem = findMenuItem(item.name);
        const imageSrc = menuItem ? menuItem.img : FALLBACK_SRC;
        return `
          <article class="cart-row">
            <img src="${imageSrc}" alt="${item.name}" class="cart-item-thumb" />
            <div class="label-row">
              <div class="cart-copy">
                <strong>${item.name}</strong>
                <p>${item.qty} x $${item.price.toFixed(2)}</p>
              </div>
            </div>
            <div class="cart-controls">
              <button class="qty-btn" data-action="dec" data-name="${item.name}">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-action="inc" data-name="${item.name}">+</button>
            </div>
          </article>
        `;
      }).join('')}
      <div class="section-header"><strong>Subtotal</strong><span>$${state.subtotal.toFixed(2)}</span></div>
      ${state.discount > 0 ? `<div class="section-header"><strong>Coupon</strong><span>-$${state.discount.toFixed(2)}</span></div>` : ''}
      <div class="section-header"><strong>Total</strong><span>$${total.toFixed(2)}</span></div>
    `;
  }

  attachImageFallbacks(cartSummaryEl);
  cartSummaryEl.querySelectorAll('.qty-btn').forEach((button) => { button.addEventListener('click', () => adjustQuantity(button.dataset.name, button.dataset.action)); });
  if (reviewPaymentBtn) reviewPaymentBtn.disabled = state.cart.length === 0;
  persist();
}

function adjustQuantity(name, action) {
  const item = state.cart.find((entry) => entry.name === name);
  if (!item) return;
  if (action === 'inc') item.qty += 1;
  if (action === 'dec') { item.qty -= 1; if (item.qty <= 0) state.cart = state.cart.filter((entry) => entry.name !== name); }
  updateCart();
}

function renderHistory() {
  if (!historyEl) return;
  if (state.pastOrders && state.pastOrders.length > 0) {
    historyEl.innerHTML = state.pastOrders.map((order, idx) => {
      const restaurant = findRestaurantByName(order.restaurant);
      const imageSrc = restaurant ? restaurant.image : FALLBACK_SRC;
      return `
        <article class="history-item" data-index="${idx}">
          <img src="${imageSrc}" alt="${order.restaurant}" class="history-thumb" />
          <div class="history-copy">
            <strong>${order.restaurant} • ${order.items.length} item${order.items.length > 1 ? 's' : ''}</strong>
            <p>${order.time || 'Earlier'}</p>
          </div>
          <div class="badge-price">$${order.amount}</div>
          <div style="margin-left:8px"><button class="reorder-btn" data-index="${idx}">Reorder</button></div>
        </article>
      `;
    }).join('');
    attachImageFallbacks(historyEl);
    historyEl.querySelectorAll('.history-item').forEach((el) => el.addEventListener('click', () => { const idx = Number(el.dataset.index); state.activeOrder = state.pastOrders[idx]; renderConfirmation(); setView('confirmation'); }));
    historyEl.querySelectorAll('.reorder-btn').forEach((btn) => btn.addEventListener('click', (e) => { e.stopPropagation(); const idx = Number(btn.dataset.index); const order = state.pastOrders[idx]; state.cart = order.items.map(i => ({ name: i.name, price: i.price, qty: i.qty })); updateCart(); showNotification('Items added to cart from order'); setView('cart'); }));
  } else {
    historyEl.innerHTML = orderHistory.map((entry) => {
      const restaurant = findRestaurantByName(entry.restaurant);
      const imageSrc = restaurant ? restaurant.image : FALLBACK_SRC;
      return `
        <article class="history-item">
          <img src="${imageSrc}" alt="${entry.restaurant || entry.title}" class="history-thumb" />
          <div class="history-copy">
            <strong>${entry.title}</strong>
            <p>${entry.time}</p>
          </div>
          <div class="badge-price">${entry.amount}</div>
        </article>
      `;
    }).join('');
    attachImageFallbacks(historyEl);
  }
}

function renderCartPaymentOptions() {
  if (!cartPaymentOptionsEl) return;
  cartPaymentOptionsEl.innerHTML = PAYMENT_METHODS.map((method) => `
    <label class="payment-option ${state.selectedPayment === method ? 'active' : ''}">
      <input type="radio" name="cartPayment" value="${method}" ${state.selectedPayment === method ? 'checked' : ''} />
      <span>${method}</span>
    </label>
  `).join('');
  cartPaymentOptionsEl.querySelectorAll('input').forEach((input) => { input.addEventListener('change', () => { state.selectedPayment = input.value; renderCartPaymentOptions(); renderPaymentOptions(); persist(); }); });
}

function renderPaymentOptions() {
  if (!paymentOptionsEl) return;
  paymentOptionsEl.innerHTML = PAYMENT_METHODS.map((method) => `
    <label class="payment-option ${state.selectedPayment === method ? 'active' : ''}">
      <input type="radio" name="paymentMethod" value="${method}" ${state.selectedPayment === method ? 'checked' : ''} />
      <span>${method}</span>
    </label>
  `).join('');
  paymentOptionsEl.querySelectorAll('input').forEach((input) => { input.addEventListener('change', () => { state.selectedPayment = input.value; renderPaymentOptions(); renderCartPaymentOptions(); persist(); }); });
}

function renderPaymentSummary() {
  const selectedRestaurant = restaurants[state.selectedRestaurantIndex];
  const items = state.cart.map((item) => `<div>${item.qty} × ${item.name}</div>`).join('');
  const deliveryFee = 3.99; const taxRate = 0.08; const serviceRate = 0.05;
  const itemsTotal = state.subtotal; const discount = state.discount || 0;
  const tax = Math.round((itemsTotal - discount) * taxRate * 100) / 100;
  const service = Math.round((itemsTotal - discount) * serviceRate * 100) / 100;
  const total = (itemsTotal - discount + tax + service + deliveryFee).toFixed(2);
  paymentSummaryEl.innerHTML = `
    <div class="order-meta">
      <strong>${selectedRestaurant.name}</strong>
      <span>${selectedRestaurant.delivery} delivery</span>
      <div class="items-list">${items}</div>
      <div class="section-row"><span>Delivery</span><span>$${deliveryFee.toFixed(2)}</span></div>
      <div class="section-row"><span>Service</span><span>$${service.toFixed(2)}</span></div>
      <div class="section-row"><span>Tax</span><span>$${tax.toFixed(2)}</span></div>
      <div class="section-row"><strong>Total</strong><strong>$${total}</strong></div>
      <div><strong>Pay with</strong> ${state.selectedPayment}</div>
    </div>
  `;
}

function completePayment() {
  if (state.cart.length === 0) { showNotification('Your cart is empty. Add some items before checking out.', 'error'); return; }
  if (!state.selectedPayment) { showNotification('Please select a payment method.', 'error'); return; }
  const selectedRestaurant = restaurants[state.selectedRestaurantIndex];
  const deliveryFee = 3.99; const taxRate = 0.08; const serviceRate = 0.05;
  const items = state.cart.map((i) => ({ ...i }));
  const itemsTotal = state.subtotal; const discount = state.discount || 0;
  const tax = Math.round((itemsTotal - discount) * taxRate * 100) / 100;
  const service = Math.round((itemsTotal - discount) * serviceRate * 100) / 100;
  const total = (itemsTotal - discount + tax + service + deliveryFee).toFixed(2);
  const orderId = `FD-${Math.floor(10000 + Math.random() * 90000)}`;
  const eta = selectedRestaurant.delivery;
  const rider = { name: 'Carlos M.', phone: '(415) 555-0123' };
  state.activeOrder = { id: orderId, restaurant: selectedRestaurant.name, amount: total, eta, payment: state.selectedPayment, status: 'Order placed', time: 'Just now', items, rider, deliveryFee, tax, service };
  state.pastOrders.unshift(JSON.parse(JSON.stringify(state.activeOrder)));
  state.cart = [];
  state.coupon = null;
  if (couponInput) couponInput.value = '';
  if (applyCouponBtn) {
    applyCouponBtn.textContent = 'Apply';
    applyCouponBtn.disabled = false;
  }
  updateCart(); renderHistory(); renderConfirmation(); showNotification('Payment complete — your order is on the way!'); startTracking(); setView('confirmation'); persist();
}

function renderConfirmation() {
  if (!state.activeOrder) return;
  confirmationDetailsEl.innerHTML = `
    <div class="order-meta">
      <strong>Order ID: ${state.activeOrder.id}</strong>
      <span>Restaurant: ${state.activeOrder.restaurant}</span>
      <span>Total billed: $${state.activeOrder.amount}</span>
      <span>Delivery ETA: ${state.activeOrder.eta}</span>
      <span>Payment: ${state.activeOrder.payment}</span>
    </div>
    <div class="order-breakdown">
      ${state.activeOrder.items.map(i => `<div class="section-row"><span>${i.qty}× ${i.name}</span><span>$${(i.price * i.qty).toFixed(2)}</span></div>`).join('')}
      <div class="section-row"><strong>Delivery</strong><span>$${state.activeOrder.deliveryFee.toFixed(2)}</span></div>
      <div class="section-row"><strong>Service</strong><span>$${state.activeOrder.service.toFixed(2)}</span></div>
      <div class="section-row"><strong>Tax</strong><span>$${state.activeOrder.tax.toFixed(2)}</span></div>
    </div>
    <div class="rider-block">
      <strong>Rider:</strong>
      <div>${state.activeOrder.rider.name} • ${state.activeOrder.rider.phone}</div>
    </div>
  `;
}

function renderTrackingTimeline() {
  if (!state.activeOrder) { trackingTimelineEl.innerHTML = '<div class="empty-state">No active delivery yet. Place an order to start live tracking.</div>'; return; }
  trackingTimelineEl.innerHTML = trackingStages.map((stage, index) => `
    <div class="timeline-item ${index <= state.trackingIndex ? 'active' : ''}">
      <span class="timeline-bullet">${index < state.trackingIndex ? '✓' : index === state.trackingIndex ? '●' : ''}</span>
      <div>
        <strong>${stage.title}</strong>
        <p>${stage.desc}</p>
      </div>
    </div>
  `).join('');
  if (riderInfoEl) riderInfoEl.textContent = `Rider: ${state.activeOrder.rider.name} • ${state.activeOrder.rider.phone}`;
  if (etaInfoEl) etaInfoEl.textContent = `ETA: ${state.activeOrder.eta}`;
  if (deliveryProgressEl) { const pct = Math.round((state.trackingIndex / (trackingStages.length - 1)) * 100); deliveryProgressEl.style.width = pct + '%'; }
}

function startTracking() {
  clearInterval(state.trackingTimer); state.trackingIndex = 0; renderTrackingTimeline();
  state.trackingTimer = setInterval(() => { if (state.trackingIndex < trackingStages.length - 1) { state.trackingIndex += 1; renderTrackingTimeline(); showNotification(trackingStages[state.trackingIndex].title, 'info', 2000); } else { clearInterval(state.trackingTimer); state.trackingTimer = null; } }, 3500);
}

function renderProfile() {
  if (!profileInfoEl) return;
  profileInfoEl.innerHTML = `
    <div class="profile-main">
      <strong id="profileName">${userProfile.name}</strong>
      <p id="profileEmail">${userProfile.email}</p>
      <p id="profilePhone">${userProfile.phone}</p>
      <div style="margin-top:10px"><button id="editProfileBtn">Edit Profile</button></div>
    </div>
  `;
  const editBtn = document.getElementById('editProfileBtn');
  if (editBtn) editBtn.addEventListener('click', enterEditProfile);
  if (addressListEl) addressListEl.innerHTML = userProfile.addresses.map((address) => `
    <article class="profile-item">
      <div>
        <strong>Address</strong>
        <p>${address}</p>
      </div>
    </article>
  `).join('');
  if (paymentMethodListEl) paymentMethodListEl.innerHTML = userProfile.paymentMethods.map((payment) => `
    <article class="profile-item">
      <div>
        <strong>Saved payment</strong>
        <p>${payment}</p>
      </div>
    </article>
  `).join('');
}

function enterEditProfile() {
  if (!profileInfoEl) return;
  profileInfoEl.innerHTML = `
    <div class="profile-edit">
      <label>Name<br/><input id="editName" value="${userProfile.name}"/></label>
      <label>Email<br/><input id="editEmail" value="${userProfile.email}"/></label>
      <label>Phone<br/><input id="editPhone" value="${userProfile.phone}"/></label>
      <div style="margin-top:8px"><button id="saveProfileBtn">Save</button> <button id="cancelProfileBtn">Cancel</button></div>
    </div>
  `;
  const saveBtn = document.getElementById('saveProfileBtn');
  const cancelBtn = document.getElementById('cancelProfileBtn');
  if (saveBtn) saveBtn.addEventListener('click', saveProfile);
  if (cancelBtn) cancelBtn.addEventListener('click', renderProfile);
}

function saveProfile() {
  const editName = document.getElementById('editName');
  const editEmail = document.getElementById('editEmail');
  const editPhone = document.getElementById('editPhone');
  if (!editName || !editEmail || !editPhone) { showNotification('Unable to access profile fields.', 'error'); return; }
  const name = editName.value.trim();
  const email = editEmail.value.trim();
  const phone = editPhone.value.trim();
  if (!name) { showNotification('Please enter your name.', 'error'); return; }
  if (!isValidEmail(email)) { showNotification('Enter a valid email address.', 'error'); return; }
  if (!isValidPhone(phone)) { showNotification('Enter a valid phone number.', 'error'); return; }
  userProfile.name = name;
  userProfile.email = email;
  userProfile.phone = phone;
  showNotification('Profile updated');
  renderProfile();
  persist();
}

function buildSearchSuggestions(){
  const list = document.getElementById('searchSuggestions');
  if (!list) return;
  list.innerHTML = '';
  const terms = new Set();
  restaurants.forEach((r) => { terms.add(r.name); r.menu.forEach((m) => terms.add(m.name)); });
  terms.forEach((term) => {
    const opt = document.createElement('option');
    opt.value = term;
    list.appendChild(opt);
  });
  if (restaurantSearchEl) restaurantSearchEl.setAttribute('list','searchSuggestions');
}

// Initialize
document.addEventListener('DOMContentLoaded', init);
