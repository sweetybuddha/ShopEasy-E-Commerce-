'use strict';

// Sample product catalog for ShopEasy (INR pricing)
const products = [
  {
    id: 1,
    name: 'Wireless Noise-Cancelling Headphones',
    category: 'Electronics',
    description: 'Over-ear Bluetooth headphones with 30-hour battery life and crisp call clarity.',
    price: 2999,
    stock: 5,
    image: '🎧',
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    category: 'Electronics',
    description: 'Water-resistant activity tracker with heart-rate monitoring and sleep insights.',
    price: 3499,
    stock: 4,
    image: '⌚',
  },
  {
    id: 3,
    name: 'Portable Bluetooth Speaker',
    category: 'Electronics',
    description: 'Compact splash-proof speaker delivering balanced 360-degree room sound.',
    price: 1799,
    stock: 0,
    image: '🔊',
  },
  {
    id: 4,
    name: 'Organic Cotton Crew T-Shirt',
    category: 'Clothing',
    description: 'Breathable everyday tee crafted from 100% combed organic cotton.',
    price: 699,
    stock: 3,
    image: '👕',
  },
  {
    id: 5,
    name: 'Lightweight Zip Hoodie',
    category: 'Clothing',
    description: 'Soft French terry zip-up hoodie designed for layering across seasons.',
    price: 1499,
    stock: 6,
    image: '🧥',
  },
  {
    id: 6,
    name: 'Canvas Everyday Backpack',
    category: 'Accessories',
    description: 'Durable 18L commuter pack with a padded 15-inch laptop sleeve.',
    price: 1899,
    stock: 4,
    image: '🎒',
  },
  {
    id: 7,
    name: 'Polarized Classic Sunglasses',
    category: 'Accessories',
    description: 'UV400 polarized lenses in a lightweight matte acetate frame.',
    price: 899,
    stock: 0,
    image: '🕶️',
  },
  {
    id: 8,
    name: 'Insulated Stainless Bottle',
    category: 'Home',
    description: 'Double-wall vacuum flask that keeps drinks cold for 24 hours or hot for 12.',
    price: 749,
    stock: 8,
    image: '🧴',
  },
  {
    id: 9,
    name: 'Ceramic Pour-Over Coffee Mug Set',
    category: 'Home',
    description: 'Hand-glazed stoneware mug paired with a matching saucer for slow mornings.',
    price: 1199,
    stock: 5,
    image: '☕',
  },
  {
    id: 10,
    name: 'Warm LED Desk Lamp',
    category: 'Home',
    description: 'Adjustable minimalist study lamp with three stepless brightness levels.',
    price: 1299,
    stock: 7,
    image: '💡',
  },
];

const CART_STORAGE_KEY = 'shopeasy_cart';
const FREE_SHIPPING_LIMIT = 1000;
const discountCodes = {
  SAVE10: 10,
  WELCOME5: 5,
};

// Cart state stored as [{ id, quantity }]
let cart = [];
let activeDiscountCode = null;
let toastTimerId = null;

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
 * Look up an existing cart entry by product ID.
 * @param {number|string} productId
 * @returns {{id: number, quantity: number}|null}
 */
function findCartItem(productId) {
  const numericId = Number(productId);
  return cart.find((item) => item.id === numericId) || null;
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
 * @returns {Array<{id: number, quantity: number}>}
 */
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const validated = [];
    const seenIds = new Set();

    parsed.forEach((entry) => {
      if (!entry || typeof entry !== 'object') return;
      const id = Number(entry.id);
      const quantity = Number(entry.quantity);
      const product = findProductById(id);

      if (
        Number.isInteger(id) &&
        Number.isInteger(quantity) &&
        quantity >= 1 &&
        !seenIds.has(id) &&
        product &&
        product.stock > 0
      ) {
        seenIds.add(id);
        validated.push({ id, quantity: Math.min(quantity, product.stock) });
      }
    });

    return validated;
  } catch (error) {
    return [];
  }
}

/**
 * Display a temporary toast notification at the bottom of the screen.
 * @param {string} message
 */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  if (toastTimerId !== null) {
    clearTimeout(toastTimerId);
  }

  toastTimerId = setTimeout(() => {
    toast.classList.remove('show');
    toastTimerId = null;
  }, 2500);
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
 * Build a single product card element.
 * @param {object} product
 * @returns {HTMLElement}
 */
function createProductCard(product) {
  const isOutOfStock = product.stock <= 0;

  const card = document.createElement('article');
  card.className = 'product-card';

  const imageArea = document.createElement('div');
  imageArea.className = 'product-image';

  const imageGlyph = document.createElement('span');
  imageGlyph.setAttribute('role', 'img');
  imageGlyph.setAttribute('aria-label', product.name);
  imageGlyph.textContent = product.image;
  imageArea.appendChild(imageGlyph);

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
  title.textContent = product.name;

  const description = document.createElement('p');
  description.className = 'product-description';
  description.textContent = product.description;

  const price = document.createElement('p');
  price.className = 'product-price';
  price.textContent = formatPrice(product.price);

  const addButton = document.createElement('button');
  addButton.type = 'button';
  addButton.className = 'add-to-cart';
  addButton.dataset.action = 'add-to-cart';
  addButton.dataset.id = String(product.id);
  addButton.textContent = 'Add to Cart';
  addButton.disabled = isOutOfStock;

  body.append(title, description, price, addButton);
  card.append(imageArea, body);

  return card;
}

/**
 * Render product cards inside #product-grid, or an empty-state message.
 * @param {Array<object>} list
 */
function renderProducts(list) {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  grid.replaceChildren();

  if (!Array.isArray(list) || list.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'products-empty';
    emptyMessage.textContent = 'No products found';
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
 * Filter products by search text and category, then sort and render.
 */
function filterProducts() {
  const searchInput = document.getElementById('product-search');
  const categorySelect = document.getElementById('category-filter');
  const sortSelect = document.getElementById('sort-select');

  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const selectedCategory = categorySelect ? categorySelect.value : 'all';
  const selectedOrder = sortSelect ? sortSelect.value : 'default';

  const filtered = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;

    const matchesQuery =
      query === '' ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);

    return matchesCategory && matchesQuery;
  });

  const sorted = sortProducts(filtered, selectedOrder);
  renderProducts(sorted);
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
 * Add a product to the cart or increment its quantity if already present.
 * @param {number|string} productId
 */
function addToCart(productId) {
  const product = findProductById(productId);
  if (!product) return;

  if (product.stock <= 0) {
    showToast('Only 0 available');
    return;
  }

  const existing = findCartItem(product.id);
  if (existing) {
    if (existing.quantity >= product.stock) {
      showToast(`Only ${product.stock} available`);
      return;
    }
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, quantity: 1 });
  }

  commitCartChanges();
  showToast(`Added ${product.name} to cart`);
}

/**
 * Increment the quantity of an item already in the cart.
 * @param {number|string} productId
 */
function increaseQuantity(productId) {
  const item = findCartItem(productId);
  const product = findProductById(productId);
  if (!item || !product) return;

  if (item.quantity >= product.stock) {
    showToast(`Only ${product.stock} available`);
    return;
  }

  item.quantity += 1;
  commitCartChanges();
}

/**
 * Decrement the quantity of an item in the cart without dropping below 1.
 * @param {number|string} productId
 */
function decreaseQuantity(productId) {
  const item = findCartItem(productId);
  if (!item || item.quantity <= 1) return;

  item.quantity -= 1;
  commitCartChanges();
}

/**
 * Remove an item completely from the cart.
 * @param {number|string} productId
 */
function removeFromCart(productId) {
  const numericId = Number(productId);
  const existing = findCartItem(numericId);
  if (!existing) return;

  const product = findProductById(numericId);
  cart = cart.filter((item) => item.id !== numericId);
  if (cart.length === 0) {
    resetDiscountState();
  }

  commitCartChanges();
  if (product) {
    showToast(`Removed ${product.name} from cart`);
  }
}

/**
 * Remove all items from the cart.
 */
function clearCart() {
  if (cart.length === 0) return;

  cart = [];
  resetDiscountState();
  commitCartChanges();
  showToast('Cart cleared');
}

/**
 * Create a button element with data-action and data-id attributes.
 * @param {string} label
 * @param {string} className
 * @param {string} action
 * @param {number} productId
 * @param {string} ariaLabel
 * @returns {HTMLButtonElement}
 */
function createCartActionButton(label, className, action, productId, ariaLabel) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.dataset.action = action;
  button.dataset.id = String(productId);
  button.setAttribute('aria-label', ariaLabel);
  button.textContent = label;
  return button;
}

/**
 * Build a single cart list item element.
 * @param {{id: number, quantity: number}} item
 * @param {object} product
 * @returns {HTMLLIElement}
 */
function createCartItemElement(item, product) {
  const li = document.createElement('li');
  li.className = 'cart-item';

  const infoRow = document.createElement('div');
  infoRow.className = 'cart-item-info';

  const nameSpan = document.createElement('span');
  nameSpan.className = 'cart-item-name';
  nameSpan.textContent = product.name;

  const lineTotalSpan = document.createElement('span');
  lineTotalSpan.className = 'cart-item-price';
  lineTotalSpan.textContent = formatPrice(calculateLineTotal(item));

  infoRow.append(nameSpan, lineTotalSpan);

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
    product.id,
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
    product.id,
    `Increase quantity of ${product.name}`
  );

  qtyControls.append(minusBtn, qtyValue, plusBtn);

  const removeBtn = createCartActionButton(
    'Remove',
    'remove-btn',
    'remove',
    product.id,
    `Remove ${product.name} from cart`
  );

  actionsRow.append(qtyControls, removeBtn);
  li.append(infoRow, unitPrice, actionsRow);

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
 * @param {MouseEvent} event
 */
function handleProductGridClick(event) {
  const button = event.target.closest('button[data-action="add-to-cart"][data-id]');
  if (!button) return;

  addToCart(button.dataset.id);
}

/**
 * Handle delegated clicks inside #cart-items.
 * @param {MouseEvent} event
 */
function handleCartItemsClick(event) {
  const button = event.target.closest('button[data-action][data-id]');
  if (!button) return;

  const { action, id } = button.dataset;
  const actions = {
    increase: increaseQuantity,
    decrease: decreaseQuantity,
    remove: removeFromCart,
  };

  const handler = actions[action];
  if (handler) {
    handler(id);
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
 * Attach DOM event listeners for product filtering, cart actions, and contact form.
 */
function bindEvents() {
  const searchInput = document.getElementById('product-search');
  const categorySelect = document.getElementById('category-filter');
  const sortSelect = document.getElementById('sort-select');
  const grid = document.getElementById('product-grid');
  const cartItems = document.getElementById('cart-items');
  const discountForm = document.getElementById('discount-form');
  const clearButton = document.getElementById('clear-cart');
  const contactForm = document.getElementById('contact-form');

  initMobileMenu();

  if (searchInput) {
    searchInput.addEventListener('input', filterProducts);
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', filterProducts);
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', filterProducts);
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
  cart = loadCart();
  populateCategories();
  renderProducts(products);
  renderCart();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', init);
