// --- E-Commerce Shop & Cart Functionality ---

let cart = [];

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  initCartToggle();
  initShopInteraction();
});

// --- Load Cart from LocalStorage ---
function loadCart() {
  const savedCart = localStorage.getItem('tsf_cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
    } catch (e) {
      cart = [];
    }
  }
  updateCartUI();
}

// --- Save Cart to LocalStorage ---
function saveCart() {
  localStorage.setItem('tsf_cart', JSON.stringify(cart));
  updateCartUI();
}

// --- Toggle Slide-out Cart Panel ---
function initCartToggle() {
  const cartBtn = document.getElementById('nav-cart-btn');
  const closeBtn = document.getElementById('cart-close-btn');
  const panel = document.getElementById('cart-panel');
  const overlay = document.getElementById('cart-overlay');

  if (!cartBtn || !panel || !overlay) return;

  const openCart = () => {
    panel.classList.add('open');
    overlay.classList.add('open');
  };

  const closeCart = () => {
    panel.classList.remove('open');
    overlay.classList.remove('open');
  };

  cartBtn.addEventListener('click', openCart);
  if (closeBtn) closeBtn.addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
}

// --- Add Item to Cart ---
function addToCart(id, name, price, img) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, name, price, img, quantity: 1 });
  }
  saveCart();

  // Slide open the cart panel to give immediate visual feedback
  const panel = document.getElementById('cart-panel');
  const overlay = document.getElementById('cart-overlay');
  if (panel && overlay) {
    panel.classList.add('open');
    overlay.classList.add('open');
  }
}

// --- Update Cart Count, Sidebar List, & Total Math ---
function updateCartUI() {
  const cartCountEl = document.getElementById('cart-count');
  const container = document.getElementById('cart-items-container');
  const totalValEl = document.getElementById('cart-total-val');

  if (!cartCountEl || !container || !totalValEl) return;

  // Calculate totals
  let totalQty = 0;
  let subtotal = 0;

  container.innerHTML = '';

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-message">
        <div class="empty-cart-icon"><i data-lucide="shopping-bag"></i></div>
        <p>Your workspace is empty.</p>
        <p style="font-size: 1.3rem; margin-top: 1rem; color: var(--text-muted);">Explore our shop to add gear!</p>
      </div>
    `;
    totalValEl.innerText = '$0.00';
    cartCountEl.innerText = '0';
    lucide.createIcons();
    return;
  }

  cart.forEach(item => {
    totalQty += item.quantity;
    subtotal += item.price * item.quantity;

    // Create item element
    const itemEl = document.createElement('div');
    itemEl.classList.add('cart-item');
    itemEl.innerHTML = `
      <div class="cart-item-img">
        ${item.id.includes('shirt') || item.id.includes('hoodie') ? 
          `<i data-lucide="shirt" style="width: 3.5rem; height: 3.5rem; color: var(--accent-gold);"></i>` : 
          `<img src="${item.img}" alt="${item.name}">`
        }
      </div>
      <div class="cart-item-details">
        <h4 class="cart-item-name">${item.name}</h4>
        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
        <div class="cart-item-qty">
          <button class="qty-btn qty-minus-btn" data-id="${item.id}">-</button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn qty-plus-btn" data-id="${item.id}">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item"><i data-lucide="trash-2"></i></button>
    `;
    container.appendChild(itemEl);
  });

  cartCountEl.innerText = totalQty.toString();
  totalValEl.innerText = `$${subtotal.toFixed(2)}`;

  // Re-run Lucide on dynamic additions
  lucide.createIcons();

  // Attach event listeners to cart items buttons
  attachCartEventListeners();
}

function attachCartEventListeners() {
  const plusBtns = document.querySelectorAll('.qty-plus-btn');
  const minusBtns = document.querySelectorAll('.qty-minus-btn');
  const removeBtns = document.querySelectorAll('.cart-item-remove');

  plusBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const item = cart.find(i => i.id === id);
      if (item) {
        item.quantity += 1;
        saveCart();
      }
    });
  });

  minusBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const item = cart.find(i => i.id === id);
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          cart = cart.filter(i => i.id !== id);
        }
        saveCart();
      }
    });
  });

  removeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      cart = cart.filter(i => i.id !== id);
      saveCart();
    });
  });

  // Checkout btn trigger
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    // Clone checkout button to clear old event listeners
    const newCheckoutBtn = checkoutBtn.cloneNode(true);
    checkoutBtn.parentNode.replaceChild(newCheckoutBtn, checkoutBtn);

    newCheckoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;

      const modal = document.getElementById('interactive-modal');
      const genericContent = document.getElementById('generic-modal-content');
      const panel = document.getElementById('cart-panel');
      const overlay = document.getElementById('cart-overlay');

      if (!modal || !genericContent) return;

      // Close cart pane
      if (panel) panel.classList.remove('open');
      if (overlay) overlay.classList.remove('open');

      // Hide all other modal contents
      const children = modal.querySelectorAll('.dialog-modal-card, #lightbox-modal-content');
      children.forEach(child => child.style.display = 'none');

      // Calc invoice subtotal
      let invoiceTotal = 0;
      cart.forEach(i => invoiceTotal += i.price * i.quantity);

      // Setup success checkout content
      document.getElementById('generic-title').innerText = 'Order Placed Successfully!';
      document.getElementById('generic-message').innerText = 
        `Thank you for your purchase from The Shutter Factory! We've received your order of $${invoiceTotal.toFixed(2)}. ` +
        `A confirmation receipt and tracking number will be emailed to you shortly. Respect the Shooter!`;

      const iconBox = document.getElementById('generic-modal-icon-box');
      if (iconBox) {
        iconBox.innerHTML = '<i data-lucide="package-check"></i>';
        lucide.createIcons();
      }

      // Empty Cart
      cart = [];
      saveCart();

      // Show Modal
      genericContent.style.display = 'block';
      modal.classList.add('open');
    });
  }
}

// --- Shop Page Filters, Searches, and Sorts ---
function initShopInteraction() {
  const cards = document.querySelectorAll('.product-card');
  const grid = document.getElementById('shop-products-grid');
  
  // Attach quick-cart listeners to product cards
  cards.forEach(card => {
    const quickBtn = card.querySelector('.add-to-cart-quick-btn');
    const id = card.getAttribute('data-id');
    const name = card.getAttribute('data-name');
    const price = parseFloat(card.getAttribute('data-price'));
    const img = card.getAttribute('data-img');

    if (quickBtn) {
      quickBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Avoid triggering details modal if clicked card
        addToCart(id, name, price, img);
      });
    }

    // Clicking product card opens details
    card.addEventListener('click', () => {
      openProductDetailsModal(id, name, price, img, card);
    });
  });

  // Detail modal add-to-cart listener
  const modalAddBtn = document.getElementById('dialog-add-to-cart-btn');
  if (modalAddBtn) {
    modalAddBtn.addEventListener('click', () => {
      const id = modalAddBtn.getAttribute('data-id');
      const name = modalAddBtn.getAttribute('data-name');
      const price = parseFloat(modalAddBtn.getAttribute('data-price'));
      const img = modalAddBtn.getAttribute('data-img');
      
      // Close details modal
      const modal = document.getElementById('interactive-modal');
      if (modal) modal.classList.remove('open');
      
      addToCart(id, name, price, img);
    });
  }

  // --- Grid Filtering / Searching / Sorting (only on shop.html) ---
  const searchInput = document.getElementById('shop-search');
  const sortSelect = document.getElementById('shop-sort');
  const filterContainer = document.querySelector('[data-shop-filter]'); // Simple check if filter exists

  if (!grid || !cards.length) return;

  let activeFilter = 'all';
  let searchQuery = '';

  const applyFilters = () => {
    cards.forEach(card => {
      const cat = card.getAttribute('data-category');
      const title = card.getAttribute('data-name').toLowerCase();
      
      const matchesCategory = (activeFilter === 'all' || cat === activeFilter);
      const matchesSearch = title.includes(searchQuery.toLowerCase());

      card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  };

  // Filter click handlers
  const filterBtns = document.querySelectorAll('[data-shop-filter]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-shop-filter');
      applyFilters();
    });
  });

  // Search handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      applyFilters();
    });
  }

  // Sorting handler
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      let cardArray = Array.from(cards);

      if (val === 'low-to-high') {
        cardArray.sort((a, b) => parseFloat(a.getAttribute('data-price')) - parseFloat(b.getAttribute('data-price')));
      } else if (val === 'high-to-low') {
        cardArray.sort((a, b) => parseFloat(b.getAttribute('data-price')) - parseFloat(a.getAttribute('data-price')));
      }

      // Re-append sorted nodes to grid
      cardArray.forEach(card => grid.appendChild(card));
    });
  }
}

// --- Product Details Dialog Modal ---
function openProductDetailsModal(id, name, price, img, cardElement) {
  const modal = document.getElementById('interactive-modal');
  const detailsContent = document.getElementById('dialog-modal-content');
  const bookingContent = document.getElementById('booking-modal-content');
  const genericContent = document.getElementById('generic-modal-content');
  const lightboxContent = document.getElementById('lightbox-modal-content');

  const titleEl = document.getElementById('dialog-title');
  const priceEl = document.getElementById('dialog-product-price');
  const imgEl = document.getElementById('dialog-product-img');
  const imgBox = document.getElementById('dialog-product-img-box');
  const descEl = document.getElementById('dialog-product-desc');
  const addBtn = document.getElementById('dialog-add-to-cart-btn');

  if (!modal || !detailsContent) return;

  // Setup Details
  titleEl.innerText = name;
  priceEl.innerText = `$${price.toFixed(2)}`;
  
  // Custom check for hoodie or t-shirt placeholder graphic
  if (id.includes('shirt') || id.includes('hoodie')) {
    imgEl.style.display = 'none';
    imgBox.innerHTML = `
      <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; position: relative;">
        <i data-lucide="${id.includes('shirt') ? 'shirt' : 'pocket'}" style="width: 8rem; height: 8rem; color: var(--accent-gold);"></i>
      </div>
    `;
    lucide.createIcons();
  } else {
    imgEl.style.display = 'block';
    imgEl.src = img;
    imgBox.innerHTML = '';
    imgBox.appendChild(imgEl);
  }

  // Setup dynamic description based on product name
  if (id.includes('create')) {
    descEl.innerText = "Premium 'Eat Sleep Create' extra-wide desk mat. Features a smooth speed-optimized polyester surface, stitched non-fraying borders, and a heavy textured rubber backing that keeps it locked to your workspace. 900x400mm sizing.";
  } else if (id.includes('official')) {
    descEl.innerText = "The Shutter Factory Official creative desk mat. Premium materials with custom topographic visual line art patterns. Designed to support optical gaming mouse sensors and give your setup a sleek cinematic design.";
  } else if (id.includes('shooter')) {
    descEl.innerText = "Official 'Respect The Shooter' heavy-weight premium cotton t-shirt. Double-stitched sleeve and waist borders, crewneck collar, and pre-shrunk premium fits. Show your support for visual creators.";
  } else {
    descEl.innerText = "TSF Creator Heavyweight Hoodie. Double-brushed cotton fleece interior for extreme warmth and comfort. Features custom embroidered branding details on the chest, a lined hood, and heavy-duty ribbed cuffs.";
  }

  // Set values on add-to-cart modal button
  addBtn.setAttribute('data-id', id);
  addBtn.setAttribute('data-name', name);
  addBtn.setAttribute('data-price', price);
  addBtn.setAttribute('data-img', img);

  // Close other contents
  if (bookingContent) bookingContent.style.display = 'none';
  if (genericContent) genericContent.style.display = 'none';
  if (lightboxContent) lightboxContent.style.display = 'none';

  // Open modal
  detailsContent.style.display = 'block';
  modal.classList.add('open');
}
