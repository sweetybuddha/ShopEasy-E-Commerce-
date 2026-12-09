'use strict';

// Sample product catalog for ShopEasy (INR pricing)
const products = [
  {
    id: 1,
    name: 'Wireless Noise-Cancelling Headphones',
    category: 'Electronics',
    description: 'Over-ear Bluetooth headphones with 30-hour battery life and crisp call clarity.',
    price: 2999,
    originalPrice: 4999,
    rating: 4.5,
    reviews: 342,
    stock: 5,
    image: 'assets/products/headphones.jpg',
    images: [
      'assets/products/headphones.jpg',
      'assets/products/headphones-detail.jpg',
      'assets/products/headphones-side.jpg',
    ],
    highlights: [
      'Active noise cancellation with transparency mode',
      'Up to 30 hours of wireless playback per charge',
      'Memory-foam ear cushions for all-day comfort',
      'Foldable headband with USB-C fast charging',
    ],
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    category: 'Electronics',
    description: 'Water-resistant activity tracker with heart-rate monitoring and sleep insights.',
    price: 3499,
    originalPrice: 5499,
    rating: 4.3,
    reviews: 218,
    stock: 4,
    image: 'assets/products/watch.jpg',
    images: [
      'assets/products/watch.jpg',
      'assets/products/watch-detail.jpg',
    ],
    highlights: [
      '24/7 heart-rate and sleep-stage tracking',
      '5ATM water resistance for swim workouts',
      '7-day battery life with magnetic charger',
    ],
  },
  {
    id: 3,
    name: 'Portable Bluetooth Speaker',
    category: 'Electronics',
    description: 'Compact splash-proof speaker delivering balanced 360-degree room sound.',
    price: 1799,
    originalPrice: 2499,
    rating: 4.2,
    reviews: 164,
    stock: 0,
    image: 'assets/products/speaker.jpg',
    images: [
      'assets/products/speaker.jpg',
      'assets/products/speaker-detail.jpg',
    ],
    highlights: [
      '360-degree omnidirectional acoustic driver',
      'IPX6 splash-resistant woven fabric exterior',
      '12-hour rechargeable lithium battery',
    ],
  },
  {
    id: 4,
    name: 'Organic Cotton Crew T-Shirt',
    category: 'Clothing',
    description: 'Breathable everyday tee crafted from 100% combed organic cotton.',
    price: 699,
    originalPrice: 999,
    rating: 4.4,
    reviews: 512,
    stock: 3,
    image: 'assets/products/tshirt.jpg',
    images: [
      'assets/products/tshirt.jpg',
      'assets/products/tshirt-detail.jpg',
      'assets/products/tshirt-charcoal.jpg',
      'assets/products/tshirt-forest.jpg',
      'assets/products/tshirt-fold.jpg',
    ],
    colors: [
      { name: 'Navy', image: 'assets/products/tshirt.jpg' },
      { name: 'Charcoal', image: 'assets/products/tshirt-charcoal.jpg' },
      { name: 'Forest', image: 'assets/products/tshirt-forest.jpg' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    outOfStockSizes: ['XL'],
    highlights: [
      '100% GOTS-certified combed organic cotton (180 GSM)',
      'Pre-shrunk jersey knit for consistent fit',
      'Tagless crew neckline for itch-free comfort',
      'Reinforced shoulder seams for durability',
    ],
  },
  {
    id: 5,
    name: 'Lightweight Zip Hoodie',
    category: 'Clothing',
    description: 'Soft French terry zip-up hoodie designed for layering across seasons.',
    price: 1499,
    originalPrice: 2199,
    rating: 4.6,
    reviews: 189,
    stock: 6,
    image: 'assets/products/hoodie.jpg',
    images: [
      'assets/products/hoodie.jpg',
      'assets/products/hoodie-detail.jpg',
      'assets/products/hoodie-black.jpg',
    ],
    colors: [
      { name: 'Heather Grey', image: 'assets/products/hoodie.jpg' },
      { name: 'Black', image: 'assets/products/hoodie-black.jpg' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    outOfStockSizes: ['S'],
    highlights: [
      'Brushed cotton-rich French terry fleece',
      'Smooth full-length metal front zipper',
      'Dual kangaroo pockets and ribbed cuffs',
    ],
  },
  {
    id: 6,
    name: 'Canvas Everyday Backpack',
    category: 'Accessories',
    description: 'Durable 18L commuter pack with a padded 15-inch laptop sleeve.',
    price: 1899,
    originalPrice: 2799,
    rating: 4.4,
    reviews: 275,
    stock: 4,
    image: 'assets/products/backpack.jpg',
    images: [
      'assets/products/backpack.jpg',
      'assets/products/backpack-detail.jpg',
    ],
    sizes: ['18L', '24L'],
    highlights: [
      'Heavy-duty water-repellent waxed canvas',
      'Padded sleeve fits laptops up to 15 inches',
      'Quick-access front organizer pocket',
      'Contoured breathable shoulder straps',
    ],
  },
  {
    id: 7,
    name: 'Polarized Classic Sunglasses',
    category: 'Accessories',
    description: 'UV400 polarized lenses in a lightweight matte acetate frame.',
    price: 899,
    originalPrice: 1499,
    rating: 4.1,
    reviews: 96,
    stock: 0,
    image: 'assets/products/sunglasses.jpg',
    images: [
      'assets/products/sunglasses.jpg',
      'assets/products/sunglasses-slate.jpg',
    ],
    colors: [
      { name: 'Tortoise Black', image: 'assets/products/sunglasses.jpg' },
      { name: 'Slate Grey', image: 'assets/products/sunglasses-slate.jpg' },
    ],
    highlights: [
      'UV400 glare-reducing polarized lenses',
      'Lightweight hand-finished acetate frame',
      'Includes protective microfiber pouch',
    ],
  },
  {
    id: 8,
    name: 'Insulated Stainless Bottle',
    category: 'Home',
    description: 'Double-wall vacuum flask that keeps drinks cold for 24 hours or hot for 12.',
    price: 749,
    originalPrice: 1099,
    rating: 4.5,
    reviews: 410,
    stock: 8,
    image: 'assets/products/bottle.jpg',
    images: [
      'assets/products/bottle.jpg',
      'assets/products/bottle-detail.jpg',
    ],
    highlights: [
      '18/8 food-grade stainless steel construction',
      'Keeps beverages cold 24h or hot 12h',
      'Sweat-free powder-coated exterior',
    ],
  },
  {
    id: 9,
    name: 'Ceramic Pour-Over Coffee Mug Set',
    category: 'Home',
    description: 'Hand-glazed stoneware mug paired with a matching saucer for slow mornings.',
    price: 1199,
    originalPrice: 1599,
    rating: 4.7,
    reviews: 128,
    stock: 5,
    image: 'assets/products/mug-set.jpg',
    images: [
      'assets/products/mug-set.jpg',
      'assets/products/mug-set-detail.jpg',
    ],
    highlights: [
      'Kiln-fired speckled stoneware glaze',
      'Dishwasher and microwave safe',
      '320 ml mug with matching saucer',
    ],
  },
  {
    id: 10,
    name: 'Warm LED Desk Lamp',
    category: 'Home',
    description: 'Adjustable minimalist study lamp with three stepless brightness levels.',
    price: 1299,
    originalPrice: 1999,
    rating: 4.3,
    reviews: 205,
    stock: 7,
    image: 'assets/products/desk-lamp.jpg',
    images: [
      'assets/products/desk-lamp.jpg',
      'assets/products/desk-lamp-detail.jpg',
    ],
    highlights: [
      'Flicker-free warm eye-care LED array',
      '3 brightness presets with touch dimmer',
      'Swivel arm in matte white and brushed brass',
    ],
  },
];

const CART_STORAGE_KEY = 'shopeasy_cart';
const WISHLIST_STORAGE_KEY = 'shopeasy_wishlist';
const THEME_STORAGE_KEY = 'shopeasy_theme';
const FREE_SHIPPING_LIMIT = 1000;
const UNDO_TOAST_DURATION_MS = 5000;
const discountCodes = {
  SAVE10: 10,
  WELCOME5: 5,
};

// Cart state stored as [{ key, id, color, size, quantity }]; wishlist stored as [productId]
let cart = [];
let wishlist = [];
let activeDiscountCode = null;
let lastRemovedItem = null;
let toastTimerId = null;

// Active product-details modal selection state
let modalState = {
  productId: null,
  selectedImage: '',
  selectedColor: null,
  selectedSize: null,
  quantity: 1,
  triggerElement: null,
};

// Reuse a single formatter instance for INR currency formatting
const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});

/**
 * Format a numeric amount as Indian Rupees (₹).
 * @param {number} number
 * @returns {string}
 */
function formatPrice(number) {
  return inrFormatter.format(number);
}

/**
 * Convert a rupee amount to integer paise to avoid floating-point errors.
 * @param {number} amount
 * @returns {number}
 */
function toPaise(amount) {
  return Math.round(Number(amount) * 100);
}

/**
 * Look up a product by numeric or string ID.
 * @param {number|string} productId
 * @returns {object|null}
 */
function findProductById(productId) {
  const numericId = Number(productId);
  return products.find((product) => product.id === numericId) || null;
}

/**
 * Build a composite cart line key from product id, color, and size.
 * @param {number|string} productId
 * @param {string|null} color
 * @param {string|null} size
 * @returns {string}
 */
function buildCartLineKey(productId, color = null, size = null) {
  return `${Number(productId)}::${color || ''}::${size || ''}`;
}

/**
 * Look up an existing cart entry by its composite line key.
 * @param {string} lineKey
 * @returns {{key: string, id: number, color: string|null, size: string|null, quantity: number}|null}
 */
function findCartItem(lineKey) {
  return cart.find((item) => item.key === lineKey) || null;
}

/**
 * Sum total quantity across all cart variants for a given product ID.
 * @param {number|string} productId
 * @returns {number}
 */
function getProductCartQuantity(productId) {
  const numericId = Number(productId);
  return cart.reduce((sum, item) => (item.id === numericId ? sum + item.quantity : sum), 0);
}

/**
 * Persist the current cart to localStorage.
 */
function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    // Ignore storage errors in restricted/private browsing modes
  }
}

/**
 * Load and validate cart entries from localStorage.
 * @returns {Array<{key: string, id: number, color: string|null, size: string|null, quantity: number}>}
 */
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const validated = [];
    const seenKeys = new Set();
    const productTotals = new Map();

    parsed.forEach((entry) => {
      if (!entry || typeof entry !== 'object') return;
      const id = Number(entry.id);
      const quantity = Number(entry.quantity);
      const color = typeof entry.color === 'string' && entry.color.trim() ? entry.color.trim() : null;
      const size = typeof entry.size === 'string' && entry.size.trim() ? entry.size.trim() : null;
      const key = buildCartLineKey(id, color, size);
      const product = findProductById(id);

      if (
        Number.isInteger(id) &&
        Number.isInteger(quantity) &&
        quantity >= 1 &&
        !seenKeys.has(key) &&
        product &&
        product.stock > 0
      ) {
        const usedStock = productTotals.get(id) || 0;
        const allowed = Math.min(quantity, product.stock - usedStock);
        if (allowed >= 1) {
          seenKeys.add(key);
          productTotals.set(id, usedStock + allowed);
          validated.push({ key, id, color, size, quantity: allowed });
        }
      }
    });

    return validated;
  } catch (error) {
    return [];
  }
}

/**
 * Check whether a product ID is currently saved in the wishlist.
 * @param {number|string} productId
 * @returns {boolean}
 */
function isInWishlist(productId) {
  return wishlist.includes(Number(productId));
}

/**
 * Persist wishlist product IDs to localStorage.
 */
function saveWishlist() {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  } catch (error) {
    // Ignore storage errors in restricted/private browsing modes
  }
}

/**
 * Load and validate saved wishlist product IDs from localStorage.
 * @returns {Array<number>}
 */
function loadWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const validated = [];
    const seenIds = new Set();

    parsed.forEach((entry) => {
      // Reject non-numeric entries (e.g. booleans, null, objects) before ID lookup
      if (typeof entry !== 'number' || !Number.isInteger(entry)) return;
      if (!seenIds.has(entry) && findProductById(entry)) {
        seenIds.add(entry);
        validated.push(entry);
      }
    });

    return validated;
  } catch (error) {
    return [];
  }
}

/**
 * Update the header wishlist badge count.
 */
function renderWishlistCount() {
  const wishlistBadge = document.getElementById('wishlist-count');
  if (wishlistBadge) {
    wishlistBadge.textContent = String(wishlist.length);
  }
}

/**
 * Add or remove a product from the wishlist and refresh UI state.
 * @param {number|string} productId
 */
function toggleWishlist(productId) {
  const product = findProductById(productId);
  if (!product) return;

  if (isInWishlist(product.id)) {
    wishlist = wishlist.filter((id) => id !== product.id);
    showToast(`Removed ${product.name} from wishlist`);
  } else {
    wishlist.push(product.id);
    showToast(`Added ${product.name} to wishlist`);
  }

  saveWishlist();
  renderWishlistCount();
  filterProducts();
}

/**
 * Clear pending undo state and hide any active undo toast immediately.
 */
function dismissUndoToast() {
  lastRemovedItem = null;

  const toast = document.getElementById('toast');
  if (!toast || toast.dataset.hasUndo !== 'true') return;

  if (toastTimerId !== null) {
    clearTimeout(toastTimerId);
    toastTimerId = null;
  }

  delete toast.dataset.hasUndo;
  toast.classList.remove('show');
}

/**
 * Display a temporary toast notification, optionally with a keyboard-accessible Undo button.
 * @param {string} message
 * @param {{undoAction?: Function, durationMs?: number}} options
 */
function showToast(message, options = {}) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  const { undoAction = null, durationMs = 2500 } = options;

  if (toastTimerId !== null) {
    clearTimeout(toastTimerId);
  }

  const textSpan = document.createElement('span');
  textSpan.className = 'toast-message';
  textSpan.textContent = message;

  if (typeof undoAction === 'function') {
    const undoButton = document.createElement('button');
    undoButton.type = 'button';
    undoButton.className = 'toast-undo-btn';
    undoButton.textContent = 'Undo';
    undoButton.addEventListener('click', () => {
      undoAction();
    });
    toast.dataset.hasUndo = 'true';
    toast.replaceChildren(textSpan, undoButton);
  } else {
    delete toast.dataset.hasUndo;
    toast.replaceChildren(textSpan);
  }

  toast.classList.add('show');

  toastTimerId = setTimeout(() => {
    toast.classList.remove('show');
    delete toast.dataset.hasUndo;
    // Clear undo snapshot on expiry so it cannot fire during fade-out
    lastRemovedItem = null;
    const expiredButton = toast.querySelector('.toast-undo-btn');
    if (expiredButton) {
      expiredButton.disabled = true;
    }
    toastTimerId = null;
  }, durationMs);
}

/**
 * Populate #category-filter options dynamically from the products array.
 */
function populateCategories() {
  const categorySelect = document.getElementById('category-filter');
  if (!categorySelect) return;

  // Preserve the default "All Categories" option and avoid duplicates on re-init
  const defaultOption = document.createElement('option');
  defaultOption.value = 'all';
  defaultOption.textContent = 'All Categories';
  categorySelect.replaceChildren(defaultOption);

  const categories = [...new Set(products.map((product) => product.category))];
  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });
}

/**
 * Calculate rounded whole-number discount percentage from selling and original prices.
 * @param {number} price
 * @param {number} originalPrice
 * @returns {number}
 */
function calculateDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/**
 * Create a lazy-loaded product <img> that swaps to a neutral fallback box on load error.
 * @param {string} src
 * @param {string} alt
 * @param {string} fallbackLabel
 * @param {boolean} isThumb
 * @returns {HTMLImageElement}
 */
function createProductImageElement(src, alt, fallbackLabel, isThumb = false) {
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.loading = 'lazy';

  img.addEventListener(
    'error',
    () => {
      const placeholder = document.createElement('div');
      placeholder.className = isThumb
        ? 'image-placeholder image-placeholder--thumb'
        : 'image-placeholder';
      placeholder.setAttribute('role', 'img');
      placeholder.setAttribute('aria-label', alt);
      placeholder.textContent = fallbackLabel;
      img.replaceWith(placeholder);
    },
    { once: true }
  );

  return img;
}

/**
 * Build a single product card element.
 * @param {object} product
 * @returns {HTMLElement}
 */
function createProductCard(product) {
  const isOutOfStock = product.stock <= 0;
  const isSaved = isInWishlist(product.id);
  const discountPercent = calculateDiscountPercent(product.price, product.originalPrice);

  const card = document.createElement('article');
  card.className = isOutOfStock ? 'product-card is-out-of-stock' : 'product-card';
  card.dataset.id = String(product.id);

  const imageArea = document.createElement('div');
  imageArea.className = 'product-image';

  const wishlistButton = document.createElement('button');
  wishlistButton.type = 'button';
  wishlistButton.className = isSaved ? 'wishlist-btn is-active' : 'wishlist-btn';
  wishlistButton.dataset.action = 'toggle-wishlist';
  wishlistButton.dataset.id = String(product.id);
  wishlistButton.setAttribute(
    'aria-label',
    isSaved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`
  );
  wishlistButton.setAttribute('aria-pressed', String(isSaved));
  wishlistButton.textContent = isSaved ? '♥' : '♡';
  imageArea.appendChild(wishlistButton);

  imageArea.appendChild(
    createProductImageElement(product.image, `${product.name} product photo`, product.name)
  );

  if (isOutOfStock) {
    const stockBadge = document.createElement('span');
    stockBadge.className = 'stock-badge';
    stockBadge.textContent = 'Out of Stock';
    imageArea.appendChild(stockBadge);
  }

  const body = document.createElement('div');
  body.className = 'product-body';

  const title = document.createElement('h3');
  title.className = 'product-title';

  const titleButton = document.createElement('button');
  titleButton.type = 'button';
  titleButton.className = 'product-title-btn';
  titleButton.textContent = product.name;
  title.appendChild(titleButton);

  const ratingRow = document.createElement('div');
  ratingRow.className = 'product-rating-row';

  const ratingBadge = document.createElement('span');
  ratingBadge.className = 'rating-badge';
  ratingBadge.textContent = `${product.rating.toFixed(1)} ★`;

  const reviewCount = document.createElement('span');
  reviewCount.className = 'review-count';
  reviewCount.textContent = `(${product.reviews})`;
  ratingRow.append(ratingBadge, reviewCount);

  const description = document.createElement('p');
  description.className = 'product-description';
  description.textContent = product.description;

  const pricingRow = document.createElement('div');
  pricingRow.className = 'product-pricing';

  const price = document.createElement('span');
  price.className = 'product-price';
  price.textContent = formatPrice(product.price);
  pricingRow.appendChild(price);

  if (discountPercent > 0) {
    const originalPrice = document.createElement('span');
    originalPrice.className = 'product-original-price';
    originalPrice.textContent = formatPrice(product.originalPrice);

    const discountLabel = document.createElement('span');
    discountLabel.className = 'product-discount';
    discountLabel.textContent = `${discountPercent}% off`;

    pricingRow.append(originalPrice, discountLabel);
  }

  const addButton = document.createElement('button');
  addButton.type = 'button';
  addButton.className = 'add-to-cart';
  addButton.dataset.action = 'add-to-cart';
  addButton.dataset.id = String(product.id);
  addButton.textContent = 'Add to Cart';
  addButton.disabled = isOutOfStock;

  body.append(title, ratingRow, description, pricingRow, addButton);
  card.append(imageArea, body);

  return card;
}

/**
 * Render product cards inside #product-grid, or an empty-state message.
 * @param {Array<object>} list
 * @param {{wishlistOnly?: boolean}} options
 */
function renderProducts(list, options = {}) {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  grid.replaceChildren();

  if (!Array.isArray(list) || list.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'products-empty';
    if (options.wishlistOnly && wishlist.length === 0) {
      emptyMessage.textContent =
        'Your wishlist is empty. Click the heart icon on any product to save it!';
    } else if (options.wishlistOnly) {
      emptyMessage.textContent =
        'No wishlisted products match your current search or category.';
    } else {
      emptyMessage.textContent = 'No products found';
    }
    grid.appendChild(emptyMessage);
    return;
  }

  const fragment = document.createDocumentFragment();
  list.forEach((product) => {
    fragment.appendChild(createProductCard(product));
  });
  grid.appendChild(fragment);
}

/**
 * Return a sorted shallow copy of a product list without mutating the original.
 * @param {Array<object>} list
 * @param {string} order
 * @returns {Array<object>}
 */
function sortProducts(list, order) {
  const copy = [...list];
  const comparators = {
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    'name-asc': (a, b) => a.name.localeCompare(b.name),
  };

  const compare = comparators[order];
  if (compare) {
    copy.sort(compare);
  }
  return copy;
}

/**
 * Filter products by search, category, and wishlist toggle, then sort and render.
 */
function filterProducts() {
  const searchInput = document.getElementById('product-search');
  const categorySelect = document.getElementById('category-filter');
  const sortSelect = document.getElementById('sort-select');
  const wishlistOnlyToggle = document.getElementById('wishlist-only');

  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const selectedCategory = categorySelect ? categorySelect.value : 'all';
  const selectedOrder = sortSelect ? sortSelect.value : 'default';
  const wishlistOnly = wishlistOnlyToggle ? wishlistOnlyToggle.checked : false;

  const filtered = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;

    const matchesQuery =
      query === '' ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);

    const matchesWishlist = !wishlistOnly || isInWishlist(product.id);

    return matchesCategory && matchesQuery && matchesWishlist;
  });

  const sorted = sortProducts(filtered, selectedOrder);
  renderProducts(sorted, { wishlistOnly });
}

/**
 * Compute a cart line total in integer paise so line and subtotal math stay exact.
 * @param {{id: number, quantity: number}} item
 * @returns {number}
 */
function getLinePaise(item) {
  const product = findProductById(item.id);
  if (!product) return 0;

  return toPaise(product.price) * item.quantity;
}

/**
 * Calculate line total in rupees for a cart item using integer paise math.
 * @param {{id: number, quantity: number}} item
 * @returns {number}
 */
function calculateLineTotal(item) {
  return getLinePaise(item) / 100;
}

/**
 * Calculate cart subtotal in integer paise.
 * @returns {number}
 */
function calculateSubtotalPaise() {
  return cart.reduce((sum, item) => sum + getLinePaise(item), 0);
}

/**
 * Calculate cart subtotal in rupees using integer paise math.
 * @returns {number}
 */
function calculateSubtotal() {
  return calculateSubtotalPaise() / 100;
}

/**
 * Calculate active discount amount in integer paise using half-up rounding.
 * @param {number} subtotalPaise
 * @returns {number}
 */
function calculateDiscountPaise(subtotalPaise) {
  if (!activeDiscountCode) return 0;

  const percent = discountCodes[activeDiscountCode];
  if (!percent) return 0;

  return Math.round((subtotalPaise * percent) / 100);
}

/**
 * Display a validation or status message beneath the discount input.
 * @param {string} message
 * @param {'success'|'error'|''} status
 */
function setDiscountMessage(message, status) {
  const messageEl = document.getElementById('discount-message');
  if (!messageEl) return;

  messageEl.classList.remove('discount-success', 'discount-error');

  if (!message) {
    messageEl.hidden = true;
    messageEl.textContent = '';
    return;
  }

  messageEl.hidden = false;
  messageEl.textContent = message;
  if (status === 'success') {
    messageEl.classList.add('discount-success');
  } else if (status === 'error') {
    messageEl.classList.add('discount-error');
  }
}

/**
 * Reset the active discount and clear any input/feedback in the discount form.
 */
function resetDiscountState() {
  activeDiscountCode = null;
  const discountInput = document.getElementById('discount-input');
  if (discountInput) {
    discountInput.value = '';
  }
  setDiscountMessage('', '');
}

/**
 * Validate and apply a promo code (one active code at a time).
 * @param {string} code
 * @returns {boolean}
 */
function applyDiscount(code) {
  dismissUndoToast();
  const normalized = typeof code === 'string' ? code.trim().toUpperCase() : '';

  if (cart.length === 0) {
    resetDiscountState();
    setDiscountMessage('Add items to your cart before applying a code.', 'error');
    return false;
  }

  if (!normalized) {
    setDiscountMessage('Please enter a discount code.', 'error');
    return false;
  }

  if (!Object.prototype.hasOwnProperty.call(discountCodes, normalized)) {
    setDiscountMessage('Invalid discount code. Try SAVE10 or WELCOME5.', 'error');
    return false;
  }

  // Replacing activeDiscountCode guarantees only one code is active at a time.
  activeDiscountCode = normalized;
  setDiscountMessage(
    `Code ${normalized} applied (${discountCodes[normalized]}% off).`,
    'success'
  );
  renderCart();
  return true;
}

/**
 * Sync cart state to storage and re-render the cart UI.
 */
function commitCartChanges() {
  saveCart();
  renderCart();
}

/**
 * Add a product (with optional color, size, and quantity) to the cart.
 * @param {number|string} productId
 * @param {{color?: string|null, size?: string|null, quantity?: number}} options
 * @returns {boolean}
 */
function addToCart(productId, options = {}) {
  const product = findProductById(productId);
  if (!product) return false;

  if (product.stock <= 0) {
    dismissUndoToast();
    showToast('Only 0 available');
    return false;
  }

  const { color = null, size = null, quantity = 1 } = options;
  const requestedQty = Math.max(1, Number(quantity) || 1);
  const currentTotal = getProductCartQuantity(product.id);

  if (currentTotal + requestedQty > product.stock) {
    dismissUndoToast();
    const message =
      currentTotal >= product.stock
        ? `Only ${product.stock} available`
        : `Only ${product.stock - currentTotal} more available`;
    showToast(message);
    return false;
  }

  const lineKey = buildCartLineKey(product.id, color, size);
  const existing = findCartItem(lineKey);
  if (existing) {
    existing.quantity += requestedQty;
  } else {
    cart.push({
      key: lineKey,
      id: product.id,
      color: color || null,
      size: size || null,
      quantity: requestedQty,
    });
  }

  lastRemovedItem = null;
  commitCartChanges();
  showToast(`Added ${product.name} to cart`);
  return true;
}

/**
 * Increment the quantity of a cart line item.
 * @param {string} lineKey
 */
function increaseQuantity(lineKey) {
  const item = findCartItem(lineKey);
  const product = item ? findProductById(item.id) : null;
  if (!item || !product) return;

  dismissUndoToast();

  if (getProductCartQuantity(product.id) >= product.stock) {
    showToast(`Only ${product.stock} available`);
    return;
  }

  item.quantity += 1;
  commitCartChanges();
}

/**
 * Decrement the quantity of a cart line item without dropping below 1.
 * @param {string} lineKey
 */
function decreaseQuantity(lineKey) {
  const item = findCartItem(lineKey);
  if (!item || item.quantity <= 1) return;

  dismissUndoToast();
  item.quantity -= 1;
  commitCartChanges();
}

/**
 * Restore the most recently removed cart item at its previous position and quantity.
 */
function undoRemove() {
  if (!lastRemovedItem) return;

  const snapshot = lastRemovedItem;
  lastRemovedItem = null;

  const product = findProductById(snapshot.id);
  if (!product || product.stock <= 0) {
    dismissUndoToast();
    return;
  }

  const available = product.stock - getProductCartQuantity(product.id);
  if (available <= 0) {
    showToast(`Only ${product.stock} available`);
    return;
  }

  const existing = findCartItem(snapshot.key);
  if (!existing) {
    const insertIndex = Math.min(Math.max(0, snapshot.index), cart.length);
    cart.splice(insertIndex, 0, {
      key: snapshot.key,
      id: snapshot.id,
      color: snapshot.color,
      size: snapshot.size,
      quantity: Math.min(snapshot.quantity, available),
    });
  }

  // Restore discount code if removing the last item cleared it automatically
  if (snapshot.discountCode && !activeDiscountCode && discountCodes[snapshot.discountCode]) {
    activeDiscountCode = snapshot.discountCode;
    setDiscountMessage(
      `Code ${snapshot.discountCode} applied (${discountCodes[snapshot.discountCode]}% off).`,
      'success'
    );
  }

  commitCartChanges();
  showToast(`Restored ${product.name} to cart`);
}

/**
 * Remove a cart line item and offer a 5-second Undo option.
 * @param {string} lineKey
 */
function removeFromCart(lineKey) {
  const removedIndex = cart.findIndex((item) => item.key === lineKey);
  if (removedIndex === -1) return;

  const existing = cart[removedIndex];
  const product = findProductById(existing.id);
  const previousDiscountCode = activeDiscountCode;

  lastRemovedItem = {
    key: existing.key,
    id: existing.id,
    color: existing.color,
    size: existing.size,
    quantity: existing.quantity,
    index: removedIndex,
    discountCode: previousDiscountCode,
  };

  cart = cart.filter((item) => item.key !== lineKey);
  if (cart.length === 0) {
    resetDiscountState();
  }

  commitCartChanges();
  if (product) {
    showToast(`Removed ${product.name} from cart`, {
      undoAction: undoRemove,
      durationMs: UNDO_TOAST_DURATION_MS,
    });
  }
}

/**
 * Remove all items from the cart without offering Undo.
 */
function clearCart() {
  if (cart.length === 0) return;

  lastRemovedItem = null;
  cart = [];
  resetDiscountState();
  commitCartChanges();
  showToast('Cart cleared');
}

/**
 * Create a cart action button carrying data-action and data-key attributes.
 * @param {string} label
 * @param {string} className
 * @param {string} action
 * @param {string} lineKey
 * @param {string} ariaLabel
 * @returns {HTMLButtonElement}
 */
function createCartActionButton(label, className, action, lineKey, ariaLabel) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.dataset.action = action;
  button.dataset.key = lineKey;
  button.setAttribute('aria-label', ariaLabel);
  button.textContent = label;
  return button;
}

/**
 * Resolve the thumbnail image path for a cart line item (matching chosen color if any).
 * @param {{color: string|null}} item
 * @param {object} product
 * @returns {string}
 */
function getCartItemImage(item, product) {
  if (item.color && Array.isArray(product.colors)) {
    const match = product.colors.find((colorObj) => colorObj.name === item.color);
    if (match && match.image) return match.image;
  }
  return product.image;
}

/**
 * Build a single cart list item element.
 * @param {{key: string, id: number, color: string|null, size: string|null, quantity: number}} item
 * @param {object} product
 * @returns {HTMLLIElement}
 */
function createCartItemElement(item, product) {
  const li = document.createElement('li');
  li.className = 'cart-item';

  const thumb = document.createElement('div');
  thumb.className = 'cart-item-thumb';
  thumb.appendChild(
    createProductImageElement(
      getCartItemImage(item, product),
      product.name,
      product.name,
      true
    )
  );

  const content = document.createElement('div');
  content.className = 'cart-item-content';

  const infoRow = document.createElement('div');
  infoRow.className = 'cart-item-info';

  const nameSpan = document.createElement('span');
  nameSpan.className = 'cart-item-name';
  nameSpan.textContent = product.name;

  const lineTotalSpan = document.createElement('span');
  lineTotalSpan.className = 'cart-item-price';
  lineTotalSpan.textContent = formatPrice(calculateLineTotal(item));

  infoRow.append(nameSpan, lineTotalSpan);

  const variantParts = [];
  if (item.color) variantParts.push(`Color: ${item.color}`);
  if (item.size) variantParts.push(`Size: ${item.size}`);

  let variantLine = null;
  if (variantParts.length > 0) {
    variantLine = document.createElement('p');
    variantLine.className = 'cart-item-variant';
    variantLine.textContent = variantParts.join(' • ');
  }

  const unitPrice = document.createElement('p');
  unitPrice.className = 'cart-item-unit-price';
  unitPrice.textContent = `${formatPrice(product.price)} each`;

  const actionsRow = document.createElement('div');
  actionsRow.className = 'cart-item-actions';

  const qtyControls = document.createElement('div');
  qtyControls.className = 'qty-controls';

  const minusBtn = createCartActionButton(
    '−',
    'qty-btn',
    'decrease',
    item.key,
    `Decrease quantity of ${product.name}`
  );
  minusBtn.disabled = item.quantity <= 1;

  const qtyValue = document.createElement('span');
  qtyValue.className = 'cart-item-qty';
  qtyValue.textContent = String(item.quantity);

  const plusBtn = createCartActionButton(
    '+',
    'qty-btn',
    'increase',
    item.key,
    `Increase quantity of ${product.name}`
  );

  qtyControls.append(minusBtn, qtyValue, plusBtn);

  const removeBtn = createCartActionButton(
    'Remove',
    'remove-btn',
    'remove',
    item.key,
    `Remove ${product.name} from cart`
  );

  actionsRow.append(qtyControls, removeBtn);
  if (variantLine) {
    content.append(infoRow, variantLine, unitPrice, actionsRow);
  } else {
    content.append(infoRow, unitPrice, actionsRow);
  }
  li.append(thumb, content);

  return li;
}

/**
 * Update the cart's free-shipping progress message based on the current subtotal.
 * @param {number} subtotal
 */
function updateShippingMessage(subtotal) {
  const shippingEl = document.getElementById('shipping-message');
  if (!shippingEl) return;

  if (cart.length === 0) {
    shippingEl.hidden = true;
    shippingEl.textContent = '';
    shippingEl.classList.remove('shipping-success', 'shipping-hint');
    return;
  }

  shippingEl.hidden = false;

  if (toPaise(subtotal) >= toPaise(FREE_SHIPPING_LIMIT)) {
    shippingEl.textContent = 'You get free shipping!';
    shippingEl.classList.add('shipping-success');
    shippingEl.classList.remove('shipping-hint');
  } else {
    const remaining = (toPaise(FREE_SHIPPING_LIMIT) - toPaise(subtotal)) / 100;
    shippingEl.textContent = `Add ${formatPrice(remaining)} more for free shipping.`;
    shippingEl.classList.add('shipping-hint');
    shippingEl.classList.remove('shipping-success');
  }
}

/**
 * Render the shopping cart items, empty state, subtotal, and header badge.
 */
function renderCart() {
  const cartList = document.getElementById('cart-items');
  const emptyMessage = document.getElementById('cart-empty');
  const discountForm = document.getElementById('discount-form');
  const cartSummary = document.getElementById('cart-summary');
  const subtotalValue = document.getElementById('cart-subtotal');
  const discountLabel = document.getElementById('discount-label');
  const discountValue = document.getElementById('cart-discount');
  const totalValue = document.getElementById('cart-total');
  const clearButton = document.getElementById('clear-cart');
  const cartBadge = document.getElementById('cart-count');

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartBadge) {
    cartBadge.textContent = String(totalQuantity);
  }

  if (cartList) {
    cartList.replaceChildren();
    const fragment = document.createDocumentFragment();

    cart.forEach((item) => {
      const product = findProductById(item.id);
      if (product) {
        fragment.appendChild(createCartItemElement(item, product));
      }
    });

    cartList.appendChild(fragment);
  }

  const isEmpty = cart.length === 0;
  if (isEmpty && activeDiscountCode !== null) {
    resetDiscountState();
  }

  const subtotalPaise = calculateSubtotalPaise();
  const discountPaise = calculateDiscountPaise(subtotalPaise);
  const finalTotalPaise = Math.max(0, subtotalPaise - discountPaise);
  const subtotal = subtotalPaise / 100;

  if (emptyMessage) {
    emptyMessage.hidden = !isEmpty;
  }

  if (discountForm) {
    discountForm.hidden = isEmpty;
  }

  if (cartSummary) {
    cartSummary.hidden = isEmpty;
  }

  if (subtotalValue) {
    subtotalValue.textContent = formatPrice(subtotal);
  }

  if (discountLabel) {
    discountLabel.textContent = activeDiscountCode
      ? `Discount (${activeDiscountCode}):`
      : 'Discount:';
  }

  if (discountValue) {
    discountValue.textContent =
      discountPaise > 0 ? `−${formatPrice(discountPaise / 100)}` : formatPrice(0);
  }

  if (totalValue) {
    totalValue.textContent = formatPrice(finalTotalPaise / 100);
  }

  updateShippingMessage(subtotal);

  if (clearButton) {
    clearButton.disabled = isEmpty;
    clearButton.hidden = isEmpty;
  }
}

/**
 * Handle delegated clicks inside #product-grid.
 * Action buttons (Add to Cart, Wishlist) take precedence over opening the modal.
 * @param {MouseEvent} event
 */
function handleProductGridClick(event) {
  const button = event.target.closest('button[data-action][data-id]');
  if (button) {
    const { action, id } = button.dataset;
    const actions = {
      'add-to-cart': addToCart,
      'toggle-wishlist': toggleWishlist,
    };

    const handler = actions[action];
    if (handler) {
      handler(id);
    }
    return;
  }

  const modalTrigger = event.target.closest('.product-image, .product-title-btn');
  if (!modalTrigger) return;

  const card = modalTrigger.closest('.product-card[data-id]');
  if (!card) return;

  const focusTarget = card.querySelector('.product-title-btn') || modalTrigger;
  openProductModal(card.dataset.id, focusTarget);
}

/**
 * Handle delegated clicks inside #cart-items.
 * @param {MouseEvent} event
 */
function handleCartItemsClick(event) {
  const button = event.target.closest('button[data-action][data-key]');
  if (!button) return;

  const { action, key } = button.dataset;
  const actions = {
    increase: increaseQuantity,
    decrease: decreaseQuantity,
    remove: removeFromCart,
  };

  const handler = actions[action];
  if (handler) {
    handler(key);
  }
}

/**
 * Handle discount code form submission without reloading the page.
 * @param {SubmitEvent} event
 */
function handleDiscountSubmit(event) {
  event.preventDefault();
  const discountInput = document.getElementById('discount-input');
  applyDiscount(discountInput ? discountInput.value : '');
}

/**
 * Validate and handle submission of the demo contact form.
 * @param {SubmitEvent} event
 */
function handleContactSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const thankYou = document.getElementById('contact-thank-you');

  const name = nameInput ? nameInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim() : '';
  const message = messageInput ? messageInput.value.trim() : '';
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !isEmailValid || !message) {
    if (thankYou) {
      thankYou.hidden = true;
    }
    showToast('Please enter your name, a valid email, and a message.');
    if (!name && nameInput) {
      nameInput.focus();
    } else if (!isEmailValid && emailInput) {
      emailInput.focus();
    } else if (messageInput) {
      messageInput.focus();
    }
    return;
  }

  if (thankYou) {
    thankYou.hidden = false;
  }
  form.reset();
  showToast('Thank you for your message!');
}

/**
 * Read a saved theme ('light' or 'dark') from localStorage if available.
 * @returns {'light'|'dark'|null}
 */
function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch (error) {
    return null;
  }
}

/**
 * Save the user's explicit theme choice to localStorage.
 * @param {'light'|'dark'} theme
 */
function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // Ignore storage errors in restricted/private browsing modes
  }
}

/**
 * Determine initial theme from localStorage, falling back to system preference.
 * @returns {'light'|'dark'}
 */
function getPreferredTheme() {
  const saved = getSavedTheme();
  if (saved) return saved;

  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

/**
 * Apply the given theme to the document and update the toggle button UI.
 * @param {'light'|'dark'} theme
 */
function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', theme);

  const toggleButton = document.getElementById('theme-toggle');
  if (toggleButton) {
    toggleButton.textContent = isDark ? '☀️' : '🌙';
    toggleButton.setAttribute(
      'aria-label',
      isDark ? 'Switch to light mode' : 'Switch to dark mode'
    );
    toggleButton.setAttribute('aria-pressed', String(isDark));
  }
}

/**
 * Toggle between light and dark themes and persist the choice.
 */
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  saveTheme(next);
}

/**
 * Initialise theme state, toggle click handler, and system preference listener.
 */
function initTheme() {
  applyTheme(getPreferredTheme());

  const toggleButton = document.getElementById('theme-toggle');
  if (toggleButton) {
    toggleButton.addEventListener('click', toggleTheme);
  }

  if (typeof window.matchMedia === 'function') {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', (event) => {
        if (!getSavedTheme()) {
          applyTheme(event.matches ? 'dark' : 'light');
        }
      });
    }
  }
}

/**
 * Toggle mobile navigation menu open/closed and keep aria-expanded in sync.
 */
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!menuToggle || !nav) return;

  nav.classList.add('is-collapsed');

  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
}

/**
 * Scroll back to the top (respecting reduced-motion) and move focus to the skip link.
 */
function scrollToTop() {
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });

  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    // preventScroll avoids interrupting smooth scrolling while moving keyboard focus
    skipLink.focus({ preventScroll: true });
  }
}

/**
 * Show or hide the Back to Top button once the page is scrolled down ~400px.
 */
function initBackToTop() {
  const button = document.getElementById('back-to-top');
  if (!button) return;

  let ticking = false;

  const updateVisibility = () => {
    button.hidden = window.scrollY < 400;
    ticking = false;
  };

  const handleScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateVisibility);
  };

  updateVisibility();
  window.addEventListener('scroll', handleScroll, { passive: true });
  button.addEventListener('click', scrollToTop);
}

/**
 * Return gallery image list for a product, falling back to its primary image.
 * @param {object} product
 * @returns {Array<string>}
 */
function getProductGalleryImages(product) {
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images;
  }
  return [product.image];
}

/**
 * Show or hide thumbnail prev/next arrows only when thumbnails overflow horizontally.
 */
function updateGalleryArrowsVisibility() {
  const thumbs = document.querySelector('#modal-body .modal-thumbs');
  const prevBtn = document.querySelector('#modal-body .gallery-nav-btn[data-dir="prev"]');
  const nextBtn = document.querySelector('#modal-body .gallery-nav-btn[data-dir="next"]');
  if (!thumbs || !prevBtn || !nextBtn) return;

  const overflows = thumbs.scrollWidth > thumbs.clientWidth + 2;
  prevBtn.hidden = !overflows;
  nextBtn.hidden = !overflows;
}

/**
 * Build the modal image gallery (main image + optional thumbnail strip).
 * @param {object} product
 * @returns {HTMLElement}
 */
function createModalGallery(product) {
  const gallery = document.createElement('div');
  gallery.className = 'modal-gallery';

  const mainImageWrap = document.createElement('div');
  mainImageWrap.className = 'modal-main-image';
  mainImageWrap.appendChild(
    createProductImageElement(
      modalState.selectedImage,
      `${product.name} preview`,
      product.name
    )
  );
  gallery.appendChild(mainImageWrap);

  const images = getProductGalleryImages(product);
  if (images.length <= 1) {
    return gallery;
  }

  const thumbsRow = document.createElement('div');
  thumbsRow.className = 'modal-thumbs-row';

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'gallery-nav-btn';
  prevBtn.dataset.dir = 'prev';
  prevBtn.setAttribute('aria-label', 'Previous thumbnails');
  prevBtn.textContent = '‹';
  prevBtn.hidden = true;

  const thumbsTrack = document.createElement('div');
  thumbsTrack.className = 'modal-thumbs';

  images.forEach((imgPath, idx) => {
    const thumbBtn = document.createElement('button');
    thumbBtn.type = 'button';
    thumbBtn.className =
      imgPath === modalState.selectedImage ? 'modal-thumb-btn is-selected' : 'modal-thumb-btn';
    thumbBtn.dataset.image = imgPath;
    thumbBtn.setAttribute('aria-label', `View ${product.name} image ${idx + 1}`);
    thumbBtn.setAttribute('aria-pressed', String(imgPath === modalState.selectedImage));
    thumbBtn.appendChild(
      createProductImageElement(imgPath, `${product.name} thumbnail ${idx + 1}`, product.name, true)
    );
    thumbsTrack.appendChild(thumbBtn);
  });

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'gallery-nav-btn';
  nextBtn.dataset.dir = 'next';
  nextBtn.setAttribute('aria-label', 'Next thumbnails');
  nextBtn.textContent = '›';
  nextBtn.hidden = true;

  prevBtn.addEventListener('click', () => {
    thumbsTrack.scrollBy({ left: -140, behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', () => {
    thumbsTrack.scrollBy({ left: 140, behavior: 'smooth' });
  });

  thumbsTrack.addEventListener('click', (event) => {
    const thumbBtn = event.target.closest('.modal-thumb-btn[data-image]');
    if (!thumbBtn) return;

    modalState.selectedImage = thumbBtn.dataset.image;
    updateModalGallerySelection(product);
  });

  thumbsRow.append(prevBtn, thumbsTrack, nextBtn);
  gallery.appendChild(thumbsRow);
  window.requestAnimationFrame(updateGalleryArrowsVisibility);

  return gallery;
}

/**
 * Refresh only the modal main image and thumbnail selected state without rebuilding info controls.
 * @param {object} product
 */
function updateModalGallerySelection(product) {
  const mainImageWrap = document.querySelector('#modal-body .modal-main-image');
  if (mainImageWrap) {
    mainImageWrap.replaceChildren(
      createProductImageElement(
        modalState.selectedImage,
        `${product.name} preview`,
        product.name
      )
    );
  }

  document.querySelectorAll('#modal-body .modal-thumb-btn').forEach((btn) => {
    const active = btn.dataset.image === modalState.selectedImage;
    btn.classList.toggle('is-selected', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

/**
 * Show or clear the inline validation/error message inside the product modal.
 * @param {string} message
 */
function setModalError(message) {
  const errorEl = document.getElementById('modal-error');
  if (!errorEl) return;

  if (!message) {
    errorEl.hidden = true;
    errorEl.textContent = '';
    return;
  }

  errorEl.hidden = false;
  errorEl.textContent = message;
}

/**
 * Build the modal details column (pricing, stock, description, highlights, options, purchase row).
 * @param {object} product
 * @returns {HTMLElement}
 */
function createModalInfo(product) {
  const info = document.createElement('div');
  info.className = 'modal-info';

  const title = document.createElement('h2');
  title.id = 'modal-product-title';
  title.textContent = product.name;

  const ratingRow = document.createElement('div');
  ratingRow.className = 'product-rating-row';

  const ratingBadge = document.createElement('span');
  ratingBadge.className = 'rating-badge';
  ratingBadge.textContent = `${product.rating.toFixed(1)} ★`;

  const reviewCount = document.createElement('span');
  reviewCount.className = 'review-count';
  reviewCount.textContent = `(${product.reviews} reviews)`;
  ratingRow.append(ratingBadge, reviewCount);

  const pricingRow = document.createElement('div');
  pricingRow.className = 'modal-pricing';

  const price = document.createElement('span');
  price.className = 'product-price';
  price.textContent = formatPrice(product.price);
  pricingRow.appendChild(price);

  const discountPercent = calculateDiscountPercent(product.price, product.originalPrice);
  if (discountPercent > 0) {
    const originalPrice = document.createElement('span');
    originalPrice.className = 'product-original-price';
    originalPrice.textContent = formatPrice(product.originalPrice);

    const discountLabel = document.createElement('span');
    discountLabel.className = 'product-discount';
    discountLabel.textContent = `${discountPercent}% off`;
    pricingRow.append(originalPrice, discountLabel);
  }

  const stockStatus = document.createElement('p');
  const isOutOfStock = product.stock <= 0;
  stockStatus.className = isOutOfStock
    ? 'modal-stock-status out-of-stock'
    : 'modal-stock-status in-stock';
  stockStatus.textContent = isOutOfStock
    ? 'Out of Stock'
    : `In Stock (${product.stock} available)`;

  const description = document.createElement('p');
  description.className = 'modal-description';
  description.textContent = product.description;

  info.append(title, ratingRow, pricingRow, stockStatus, description);

  if (Array.isArray(product.highlights) && product.highlights.length > 0) {
    const highlightsList = document.createElement('ul');
    highlightsList.className = 'modal-highlights';
    product.highlights.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      highlightsList.appendChild(li);
    });
    info.appendChild(highlightsList);
  }

  if (Array.isArray(product.colors) && product.colors.length > 0) {
    const colorGroup = document.createElement('div');
    colorGroup.className = 'modal-option-group';

    const colorLabel = document.createElement('p');
    colorLabel.className = 'modal-option-label';
    colorLabel.textContent = `Selected Color: ${modalState.selectedColor}`;

    const colorRow = document.createElement('div');
    colorRow.className = 'modal-options-row';

    product.colors.forEach((colorObj) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = modalState.selectedColor === colorObj.name;
      btn.className = isSelected ? 'color-btn is-selected' : 'color-btn';
      btn.textContent = colorObj.name;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.addEventListener('click', () => {
        modalState.selectedColor = colorObj.name;
        if (colorObj.image) {
          modalState.selectedImage = colorObj.image;
          updateModalGallerySelection(product);
        }
        colorLabel.textContent = `Selected Color: ${colorObj.name}`;
        colorRow.querySelectorAll('.color-btn').forEach((other) => {
          const selected = other === btn;
          other.classList.toggle('is-selected', selected);
          other.setAttribute('aria-pressed', String(selected));
        });
      });
      colorRow.appendChild(btn);
    });

    colorGroup.append(colorLabel, colorRow);
    info.appendChild(colorGroup);
  }

  if (Array.isArray(product.sizes) && product.sizes.length > 0) {
    const sizeGroup = document.createElement('div');
    sizeGroup.className = 'modal-option-group';

    const sizeLabel = document.createElement('p');
    sizeLabel.className = 'modal-option-label';
    sizeLabel.textContent = 'Select Size';

    const sizeRow = document.createElement('div');
    sizeRow.className = 'modal-options-row';
    const unavailableSizes = Array.isArray(product.outOfStockSizes)
      ? product.outOfStockSizes
      : [];

    product.sizes.forEach((sizeName) => {
      const isUnavailable = unavailableSizes.includes(sizeName);
      const isSelected = modalState.selectedSize === sizeName;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = isSelected ? 'size-btn is-selected' : 'size-btn';
      btn.textContent = sizeName;
      btn.disabled = isUnavailable || isOutOfStock;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.addEventListener('click', () => {
        modalState.selectedSize = sizeName;
        setModalError('');
        sizeRow.querySelectorAll('.size-btn').forEach((other) => {
          const selected = other === btn;
          other.classList.toggle('is-selected', selected);
          other.setAttribute('aria-pressed', String(selected));
        });
      });
      sizeRow.appendChild(btn);
    });

    sizeGroup.append(sizeLabel, sizeRow);
    info.appendChild(sizeGroup);
  }

  const purchaseRow = document.createElement('div');
  purchaseRow.className = 'modal-purchase-row';

  const qtyControls = document.createElement('div');
  qtyControls.className = 'qty-controls';

  const minusBtn = document.createElement('button');
  minusBtn.type = 'button';
  minusBtn.className = 'qty-btn';
  minusBtn.setAttribute('aria-label', 'Decrease quantity');
  minusBtn.textContent = '−';
  minusBtn.disabled = isOutOfStock || modalState.quantity <= 1;

  const qtyDisplay = document.createElement('span');
  qtyDisplay.className = 'cart-item-qty';
  qtyDisplay.textContent = String(modalState.quantity);

  const plusBtn = document.createElement('button');
  plusBtn.type = 'button';
  plusBtn.className = 'qty-btn';
  plusBtn.setAttribute('aria-label', 'Increase quantity');
  plusBtn.textContent = '+';
  plusBtn.disabled = isOutOfStock;

  const syncQtyButtons = () => {
    qtyDisplay.textContent = String(modalState.quantity);
    minusBtn.disabled = isOutOfStock || modalState.quantity <= 1;
  };

  minusBtn.addEventListener('click', () => {
    if (modalState.quantity <= 1) return;
    modalState.quantity -= 1;
    syncQtyButtons();
  });

  plusBtn.addEventListener('click', () => {
    if (modalState.quantity >= product.stock) {
      showToast(`Only ${product.stock} available`);
      return;
    }
    modalState.quantity += 1;
    syncQtyButtons();
  });

  qtyControls.append(minusBtn, qtyDisplay, plusBtn);

  const addButton = document.createElement('button');
  addButton.type = 'button';
  addButton.id = 'modal-add-to-cart';
  addButton.className = 'add-to-cart';
  addButton.textContent = isOutOfStock ? 'Out of Stock' : 'Add to Cart';
  addButton.disabled = isOutOfStock;

  addButton.addEventListener('click', () => {
    const requiresSize = Array.isArray(product.sizes) && product.sizes.length > 0;
    if (requiresSize && !modalState.selectedSize) {
      setModalError('Please select a size');
      return;
    }

    setModalError('');
    addToCart(product.id, {
      color: modalState.selectedColor,
      size: modalState.selectedSize,
      quantity: modalState.quantity,
    });
  });

  const errorMessage = document.createElement('p');
  errorMessage.id = 'modal-error';
  errorMessage.className = 'modal-error';
  errorMessage.setAttribute('role', 'alert');
  errorMessage.hidden = true;

  purchaseRow.append(qtyControls, addButton);
  info.append(purchaseRow, errorMessage);

  return info;
}

/**
 * Open the product details modal for the given product ID.
 * @param {number|string} productId
 * @param {HTMLElement|null} triggerElement
 */
function openProductModal(productId, triggerElement = null) {
  const product = findProductById(productId);
  const backdrop = document.getElementById('product-modal-backdrop');
  const modalBody = document.getElementById('modal-body');
  const closeBtn = document.getElementById('modal-close');
  if (!product || !backdrop || !modalBody) return;

  const images = getProductGalleryImages(product);
  const defaultColor =
    Array.isArray(product.colors) && product.colors.length > 0
      ? product.colors[0].name
      : null;

  modalState = {
    productId: product.id,
    selectedImage: images[0],
    selectedColor: defaultColor,
    selectedSize: null,
    quantity: 1,
    triggerElement,
  };

  modalBody.replaceChildren(createModalGallery(product), createModalInfo(product));
  backdrop.hidden = false;
  document.body.classList.add('modal-open');

  if (closeBtn) {
    closeBtn.focus();
  }
}

/**
 * Close the product details modal and restore focus to the triggering product card.
 */
function closeProductModal() {
  const backdrop = document.getElementById('product-modal-backdrop');
  if (!backdrop || backdrop.hidden) return;

  backdrop.hidden = true;
  document.body.classList.remove('modal-open');

  const trigger = modalState.triggerElement;
  const fallbackCardTrigger = modalState.productId
    ? document.querySelector(`.product-card[data-id="${modalState.productId}"] .product-title-btn`)
    : null;
  const focusTarget = trigger && trigger.isConnected ? trigger : fallbackCardTrigger;

  modalState.productId = null;
  modalState.triggerElement = null;

  if (focusTarget) {
    focusTarget.focus();
  }
}

/**
 * Keep Tab focus trapped inside the modal dialog and close on Escape.
 * @param {KeyboardEvent} event
 */
function handleModalKeydown(event) {
  const backdrop = document.getElementById('product-modal-backdrop');
  const modal = document.getElementById('product-modal');
  if (!backdrop || backdrop.hidden || !modal) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    closeProductModal();
    return;
  }

  if (event.key !== 'Tab') return;

  const focusable = Array.from(
    modal.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.hidden && el.offsetParent !== null);

  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/**
 * Wire modal close controls, backdrop click, keyboard trap, and thumbnail arrow resize updates.
 */
function initProductModal() {
  const backdrop = document.getElementById('product-modal-backdrop');
  const closeBtn = document.getElementById('modal-close');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeProductModal);
  }

  if (backdrop) {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeProductModal();
      }
    });
  }

  document.addEventListener('keydown', handleModalKeydown);
  window.addEventListener('resize', updateGalleryArrowsVisibility);
}

/**
 * Attach DOM event listeners for product filtering, cart actions, and contact form.
 */
function bindEvents() {
  const searchInput = document.getElementById('product-search');
  const categorySelect = document.getElementById('category-filter');
  const sortSelect = document.getElementById('sort-select');
  const wishlistOnlyToggle = document.getElementById('wishlist-only');
  const grid = document.getElementById('product-grid');
  const cartItems = document.getElementById('cart-items');
  const discountForm = document.getElementById('discount-form');
  const clearButton = document.getElementById('clear-cart');
  const contactForm = document.getElementById('contact-form');

  initMobileMenu();
  initBackToTop();
  initProductModal();

  if (searchInput) {
    searchInput.addEventListener('input', filterProducts);
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', filterProducts);
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', filterProducts);
  }

  if (wishlistOnlyToggle) {
    wishlistOnlyToggle.addEventListener('change', filterProducts);
  }

  if (grid) {
    grid.addEventListener('click', handleProductGridClick);
  }

  if (cartItems) {
    cartItems.addEventListener('click', handleCartItemsClick);
  }

  if (discountForm) {
    discountForm.addEventListener('submit', handleDiscountSubmit);
  }

  if (clearButton) {
    clearButton.addEventListener('click', clearCart);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }
}

/**
 * Initialise the storefront catalog and shopping cart once the DOM is ready.
 */
function init() {
  initTheme();
  cart = loadCart();
  wishlist = loadWishlist();
  populateCategories();
  renderProducts(products);
  renderWishlistCount();
  renderCart();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', init);
