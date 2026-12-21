"use strict";

const STORAGE_KEYS = {
  cart: "gadgethubCart",
  wishlist: "gadgethubWishlist",
  orders: "gadgethubOrders",
  session: "gadgethubDemoSession"
};

const DELIVERY_FEE = 99;
let categoryFromHashApplied = false;

const products = {
  "everyday-smartphone": {
    name: "Everyday Smartphone",
    price: 24999,
    image: "assets/products/smartphone.webp",
    category: "smartphones",
    categoryLabel: "Smartphones",
    badge: "POPULAR PICK",
    description: "Sample everyday phone listing; model-specific hardware details are not supplied.",
    purpose: "everyday study",
    newness: 6
  },
  "premium-smartphone": {
    name: "Premium Smartphone",
    price: 74999,
    image: "assets/products/smartphone.webp",
    category: "smartphones",
    categoryLabel: "Smartphones",
    badge: "SMARTPHONES",
    description: "Sample premium phone listing; model-specific hardware details are not supplied.",
    purpose: "everyday work",
    newness: 4,
    catalog: false
  },
  "performance-laptop": {
    name: "Performance Laptop",
    price: 59999,
    image: "assets/products/laptop.webp",
    category: "computing",
    categoryLabel: "Laptops",
    badge: "POPULAR PICK",
    description: "Sample laptop listing for study and work; exact model details are not supplied.",
    purpose: "study work",
    newness: 5
  },
  "gaming-laptop": {
    name: "Gaming Laptop",
    price: 79999,
    image: "assets/products/laptop.webp",
    category: "computing",
    categoryLabel: "Laptops",
    badge: "LAPTOPS",
    description: "Sample gaming laptop listing; exact model and hardware details are not supplied.",
    purpose: "gaming work",
    newness: 3,
    catalog: false
  },
  "wireless-headphones": {
    name: "Wireless Headphones",
    price: 4999,
    image: "assets/products/headphones.webp",
    category: "audio",
    categoryLabel: "Audio",
    badge: "AUDIO",
    description: "Sample over-ear audio listing; model-specific features are not supplied.",
    purpose: "study everyday",
    newness: 5
  },
  "smartwatch": {
    name: "Smartwatch",
    price: 3999,
    image: "assets/products/smartwatch.webp",
    category: "wearables",
    categoryLabel: "Wearables",
    badge: "WEARABLES",
    description: "Sample wearable listing for everyday use; technical details are not supplied.",
    purpose: "everyday",
    newness: 5
  },
  "gaming-controller": {
    name: "Gaming Controller",
    price: 3499,
    image: "assets/products/gaming.webp",
    category: "gaming",
    categoryLabel: "Gaming",
    badge: "GAMING",
    description: "Sample game controller listing; compatibility details are not supplied.",
    purpose: "gaming",
    newness: 2
  },
  "portable-tablet": {
    name: "Portable Tablet",
    price: 29999,
    image: "assets/products/tablet.webp",
    category: "computing",
    categoryLabel: "Tablets",
    badge: "TABLETS",
    description: "Sample tablet listing for study and work; exact model details are not supplied.",
    purpose: "study work",
    newness: 8
  },
  "mirrorless-camera": {
    name: "Mirrorless Camera",
    price: 69999,
    image: "assets/products/camera.webp",
    category: "camera-gear",
    categoryLabel: "Creator cameras",
    badge: "CREATOR GEAR",
    description: "Sample creator camera listing; sensor and lens details are not supplied.",
    purpose: "work",
    newness: 6
  },
  "everyday-tech-hub": {
    name: "Multiport USB Hub",
    price: 2499,
    image: "assets/products/usb-hub.webp",
    category: "accessories",
    categoryLabel: "Computer accessories",
    badge: "ACCESSORIES",
    description: "Sample computer accessory listing; port and compatibility details are not supplied.",
    purpose: "work study",
    newness: 9
  },
  earbuds: {
    name: "Earbuds",
    price: 2999,
    image: "assets/products/earbuds.webp",
    category: "audio",
    categoryLabel: "Audio",
    badge: "AUDIO",
    description: "Sample in-ear audio listing; model-specific features are not supplied.",
    purpose: "everyday",
    newness: 6
  },
  "smart-home-starter": {
    name: "Portable Bluetooth Speaker",
    price: 3499,
    image: "assets/products/speaker.webp",
    category: "audio",
    categoryLabel: "Audio",
    badge: "AUDIO",
    description: "Sample portable speaker listing; acoustic and connectivity details are not supplied.",
    purpose: "everyday",
    newness: 4
  },
  "studio-monitor": {
    name: "Desktop Monitor",
    price: 18999,
    image: "assets/products/monitor.webp",
    category: "computing",
    categoryLabel: "Monitors",
    badge: "COMPUTING",
    description: "Sample desktop display listing; panel and resolution details are not supplied.",
    purpose: "work study",
    newness: 5
  },
  "compact-keyboard": {
    name: "Compact Keyboard",
    price: 2499,
    image: "assets/products/keyboard.webp",
    category: "computing",
    categoryLabel: "Keyboards",
    badge: "COMPUTING",
    description: "Sample compact keyboard listing; layout and switch details are not supplied.",
    purpose: "work study gaming",
    newness: 8
  },
  "wireless-mouse": {
    name: "Wireless Mouse",
    price: 1299,
    image: "assets/products/mouse.webp",
    category: "computing",
    categoryLabel: "Mice",
    badge: "COMPUTING",
    description: "Sample wireless pointing-device listing; sensor details are not supplied.",
    purpose: "work study",
    newness: 7
  },
  "action-camera": {
    name: "Action Camera",
    price: 14999,
    image: "assets/products/action-camera.webp",
    category: "camera-gear",
    categoryLabel: "Action cameras",
    badge: "CREATOR GEAR",
    description: "Sample action camera listing; recording and durability details are not supplied.",
    purpose: "everyday gaming",
    newness: 10
  },
  "camera-tripod": {
    name: "Camera Tripod",
    price: 3999,
    image: "assets/products/tripod.webp",
    category: "camera-gear",
    categoryLabel: "Camera support",
    badge: "CREATOR GEAR",
    description: "Sample camera support listing; dimensions and load details are not supplied.",
    purpose: "work",
    newness: 9
  },
  "camera-microphone": {
    name: "Studio Microphone",
    price: 3499,
    image: "assets/products/studio-microphone.webp",
    category: "camera-gear",
    categoryLabel: "Microphones",
    badge: "CREATOR GEAR",
    description: "Sample studio audio input listing; pickup and connection details are not supplied.",
    purpose: "work",
    newness: 8
  },
  "ring-light": {
    name: "Ring Light",
    price: 2499,
    image: "assets/products/ring-light.webp",
    category: "camera-gear",
    categoryLabel: "Studio lighting",
    badge: "CREATOR GEAR",
    description: "Sample creator lighting listing; size and output details are not supplied.",
    purpose: "work",
    newness: 9
  },
  "studio-light-kit": {
    name: "Studio Light Kit",
    price: 8999,
    image: "assets/products/studio-setup.webp",
    category: "camera-gear",
    categoryLabel: "Studio lighting",
    badge: "CREATOR GEAR",
    description: "Sample multi-light studio setup listing; included items are not specified.",
    purpose: "work",
    newness: 7
  },
  "laptop-stand": {
    name: "Adjustable Laptop Stand",
    price: 2499,
    image: "assets/products/laptop-stand.webp",
    category: "computing",
    categoryLabel: "Laptop stands",
    badge: "COMPUTING",
    description: "Sample adjustable computer stand listing; dimensions are not supplied.",
    purpose: "work study",
    newness: 8
  },
  "portable-power-bank": {
    name: "Portable Power Bank",
    price: 2999,
    image: "assets/products/power-bank.webp",
    category: "accessories",
    categoryLabel: "Power accessories",
    badge: "ACCESSORIES",
    description: "Sample portable charging accessory; capacity and charging details are not supplied.",
    purpose: "everyday",
    newness: 7
  },
  "usb-charger": {
    name: "USB Charger Adapter",
    price: 1499,
    image: "assets/products/charger.webp",
    category: "accessories",
    categoryLabel: "Power accessories",
    badge: "ACCESSORIES",
    description: "Sample charging adapter listing; output and compatibility details are not supplied.",
    purpose: "everyday",
    newness: 6
  },
  "wireless-microphone": {
    name: "Wireless Microphone",
    price: 4999,
    image: "assets/products/wireless-microphone.webp",
    category: "camera-gear",
    categoryLabel: "Microphones",
    badge: "CREATOR GEAR",
    description: "Sample wireless creator audio listing; range and connection details are not supplied.",
    purpose: "work",
    newness: 10
  }
};

function formatPrice(price) {
  return "\u20B9" + Number(price).toLocaleString("en-IN");
}

function showAppNotice(message) {
  let notice = document.getElementById("app-status");

  if (!notice) {
    notice = document.createElement("div");
    notice.id = "app-status";
    notice.className = "app-status";
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    document.body.appendChild(notice);
  }

  notice.textContent = message;
  notice.hidden = false;
}

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? fallback : JSON.parse(stored);
  } catch (error) {
    showAppNotice("Browser storage is unavailable or contains invalid data. Changes may not be saved.");
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    showAppNotice("Browser storage is unavailable. Your changes could not be saved.");
    return false;
  }
}

function readDemoSession() {
  if (readStorage(STORAGE_KEYS.session, false) === true) {
    return true;
  }
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEYS.session) || "false") === true;
  } catch (error) {
    showAppNotice("Browser session storage is unavailable.");
    return false;
  }
}

function setDemoSession(remember) {
  try {
    localStorage.removeItem(STORAGE_KEYS.session);
    sessionStorage.removeItem(STORAGE_KEYS.session);
  } catch (error) {
    showAppNotice("Browser storage is unavailable. The demo session could not be saved.");
    return false;
  }
  if (remember) {
    return writeStorage(STORAGE_KEYS.session, true);
  }
  try {
    sessionStorage.setItem(STORAGE_KEYS.session, JSON.stringify(true));
    return true;
  } catch (error) {
    showAppNotice("Browser session storage is unavailable. The demo session could not be saved.");
    return false;
  }
}

function clearDemoSession() {
  try {
    localStorage.removeItem(STORAGE_KEYS.session);
    sessionStorage.removeItem(STORAGE_KEYS.session);
  } catch (error) {
    showAppNotice("Browser storage is unavailable. The demo session could not be cleared.");
  }
}

function loadCart() {
  const storedCart = readStorage(STORAGE_KEYS.cart, []);

  if (!Array.isArray(storedCart)) {
    return [];
  }

  const cart = [];
  storedCart.forEach(function (item) {
    if (!item || !products[item.id]) {
      return;
    }

    const quantity = Number(item.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) {
      return;
    }

    const existing = cart.find(function (cartItem) {
      return cartItem.id === item.id;
    });

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ id: item.id, quantity: quantity });
    }
  });

  return cart;
}

function saveCart(cart) {
  writeStorage(STORAGE_KEYS.cart, cart);
}

function loadWishlist() {
  const stored = readStorage(STORAGE_KEYS.wishlist, []);
  return Array.isArray(stored)
    ? stored.filter(function (id, index) {
      return products[id] && stored.indexOf(id) === index;
    })
    : [];
}

function getCartQuantity(cart) {
  return cart.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);
}

function updateHeader() {
  const cart = loadCart();
  const cartLink = document.querySelector('.header-tools a[href="cart.html"]');

  if (cartLink) {
    cartLink.classList.add("cart-link");
    let badge = cartLink.querySelector(".cart-badge");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "cart-badge";
      badge.setAttribute("aria-label", "Cart quantity");
      cartLink.appendChild(badge);
    }

    const quantity = getCartQuantity(cart);
    badge.textContent = quantity > 99 ? "99+" : String(quantity);
    badge.hidden = quantity === 0;
  }

  const tools = document.querySelector(".header-tools");
  if (tools) {
    [
      { href: "wishlist.html", text: "Wishlist" },
      { href: "orders.html", text: "Orders" }
    ].forEach(function (linkInfo) {
      if (!tools.querySelector('a[href="' + linkInfo.href + '"]')) {
        const link = document.createElement("a");
        link.href = linkInfo.href;
        link.textContent = linkInfo.text;
        tools.appendChild(link);
      }
    });

    const loggedIn = readDemoSession();
    let sessionControl = tools.querySelector(".demo-session-control");
    if (loggedIn && !sessionControl) {
      sessionControl = document.createElement("button");
      sessionControl.type = "button";
      sessionControl.className = "demo-session-control";
      sessionControl.textContent = "Demo session · Sign out";
      sessionControl.addEventListener("click", function () {
        clearDemoSession();
        updateHeader();
        showAppNotice("Demo session ended.");
      });
      tools.appendChild(sessionControl);
    } else if (!loggedIn && sessionControl) {
      sessionControl.remove();
    }
  }
}

function addToCart(productId) {
  if (!products[productId]) {
    return;
  }

  const cart = loadCart();
  const existing = cart.find(function (item) {
    return item.id === productId;
  });

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);
  updateHeader();
  renderCart();
  showAppNotice(products[productId].name + " added to your cart.");
}

function setCartQuantity(productId, quantity) {
  const cart = loadCart();
  const item = cart.find(function (cartItem) {
    return cartItem.id === productId;
  });

  if (!item) {
    return;
  }

  if (quantity < 1) {
    saveCart(cart.filter(function (cartItem) {
      return cartItem.id !== productId;
    }));
  } else {
    item.quantity = quantity;
    saveCart(cart);
  }

  updateHeader();
  renderCart();
  renderCheckoutSummary();
}

function createCartItem(item) {
  const product = products[item.id];
  const row = document.createElement("div");
  row.className = "cart-item";

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.name;
  image.loading = "lazy";
  image.decoding = "async";

  const details = document.createElement("div");
  details.className = "cart-item-details";
  const title = document.createElement("h3");
  title.textContent = product.name;
  const price = document.createElement("span");
  price.className = "cart-item-price";
  price.textContent = "Unit price: " + formatPrice(product.price);
  const link = document.createElement("a");
  link.href = "product.html?id=" + encodeURIComponent(item.id);
  link.textContent = "View details";
  details.append(title, price, link);

  const actions = document.createElement("div");
  actions.className = "cart-item-actions";
  const controls = document.createElement("div");
  controls.className = "quantity-controls";
  controls.setAttribute("aria-label", "Quantity for " + product.name);

  [
    { action: "decrease", label: "Decrease", text: "\u2212", disabled: false },
    { action: "increase", label: "Increase", text: "+", disabled: false }
  ].forEach(function (control) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quantity-button";
    button.dataset.action = control.action;
    button.dataset.productId = item.id;
    button.textContent = control.text;
    button.setAttribute("aria-label", control.label + " " + product.name + " quantity");
    button.disabled = control.disabled;
    controls.appendChild(button);
    if (control.action === "decrease") {
      const quantity = document.createElement("span");
      quantity.className = "quantity-value";
      quantity.textContent = String(item.quantity);
      quantity.setAttribute("aria-label", "Quantity " + item.quantity);
      controls.appendChild(quantity);
    }
  });

  const subtotal = document.createElement("strong");
  subtotal.className = "cart-item-subtotal";
  subtotal.textContent = formatPrice(product.price * item.quantity);
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "remove-cart-item";
  remove.dataset.action = "remove";
  remove.dataset.productId = item.id;
  remove.textContent = "Remove";
  remove.setAttribute("aria-label", "Remove " + product.name + " from cart");
  actions.append(controls, subtotal, remove);
  row.append(image, details, actions);
  return row;
}

function renderCart() {
  const layout = document.getElementById("cart-layout");
  const itemsContainer = document.getElementById("cart-items");
  const summary = document.getElementById("cart-summary");

  if (!layout || !itemsContainer || !summary) {
    return;
  }

  const cart = loadCart();
  itemsContainer.replaceChildren();

  if (cart.length === 0) {
    layout.classList.add("cart-layout-empty");
    const empty = document.createElement("div");
    empty.className = "empty-cart";
    empty.innerHTML = '<span class="empty-cart-symbol" aria-hidden="true">&#9638;</span>';
    const heading = document.createElement("h2");
    heading.textContent = "Your Cart is Empty";
    const message = document.createElement("p");
    message.textContent = "Browse the catalogue and add a gadget to get started.";
    const link = document.createElement("a");
    link.className = "btn";
    link.href = "products.html";
    link.textContent = "Continue Shopping";
    empty.append(heading, message, link);
    itemsContainer.appendChild(empty);
    const emptySubtotalElement = document.getElementById("cart-subtotal");
    const emptyTotalElement = document.getElementById("cart-total");
    if (emptySubtotalElement) {
      emptySubtotalElement.textContent = formatPrice(0);
    }
    if (emptyTotalElement) {
      emptyTotalElement.textContent = formatPrice(0);
    }
    summary.hidden = true;
    return;
  }

  layout.classList.remove("cart-layout-empty");
  let subtotal = 0;
  cart.forEach(function (item) {
    subtotal += products[item.id].price * item.quantity;
    itemsContainer.appendChild(createCartItem(item));
  });

  const subtotalElement = document.getElementById("cart-subtotal");
  const totalElement = document.getElementById("cart-total");
  if (subtotalElement) {
    subtotalElement.textContent = formatPrice(subtotal);
  }
  if (totalElement) {
    totalElement.textContent = formatPrice(subtotal + DELIVERY_FEE);
  }
  summary.hidden = false;
}

function getCatalogCards() {
  return Array.from(document.querySelectorAll(".filter-layout .product-grid .product-card"));
}

function renderCatalogCards() {
  const grid = document.getElementById("catalog-grid");
  if (!grid) {
    return;
  }

  grid.replaceChildren();
  Object.keys(products).forEach(function (productId) {
    if (products[productId].catalog !== false) {
      grid.appendChild(makeProductCard(productId));
    }
  });
}

function renderHomeProductLists() {
  document.querySelectorAll("[data-product-list]").forEach(function (grid) {
    const productIds = (grid.dataset.productList || "").split(" ").filter(Boolean);
    grid.replaceChildren();
    productIds.forEach(function (productId) {
      if (products[productId] && products[productId].catalog !== false) {
        grid.appendChild(makeProductCard(productId));
      }
    });
  });
}

function setupProductCards() {
  getCatalogCards().forEach(function (card) {
    const heading = card.querySelector("h3");
    const productId = card.dataset.productId || Object.keys(products).find(function (id) {
      return products[id].name === (heading && heading.textContent.trim());
    });

    if (!productId || !products[productId]) {
      return;
    }

    card.dataset.productId = productId;
    const product = products[productId];
    if (!card.dataset.cat) {
      card.dataset.cat = product.category;
    }

    card.querySelectorAll(".product-actions a.btn-outline").forEach(function (link) {
      link.href = "product.html?id=" + encodeURIComponent(productId);
      link.textContent = "Details";
    });
    card.querySelectorAll(".product-actions a.btn").forEach(function (button) {
      if (button.textContent.trim().toLocaleLowerCase() === "add to cart") {
        button.classList.add("add-to-cart");
        button.dataset.productId = productId;
      }
    });

    if (!card.querySelector(".wishlist-toggle")) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wishlist-toggle";
      button.dataset.productId = productId;
      card.appendChild(button);
    }
    updateWishlistButton(card.querySelector(".wishlist-toggle"), productId);
  });
}

function updateWishlistButton(button, productId) {
  if (!button) {
    return;
  }
  const saved = loadWishlist().includes(productId);
  button.textContent = saved ? "♥ Saved" : "♡ Save";
  button.setAttribute("aria-pressed", saved ? "true" : "false");
  button.setAttribute("aria-label", (saved ? "Remove " : "Add ") + products[productId].name + " " + (saved ? "from" : "to") + " wishlist");
}

function toggleWishlist(productId) {
  if (!products[productId]) {
    return;
  }
  const wishlist = loadWishlist();
  const index = wishlist.indexOf(productId);
  if (index >= 0) {
    wishlist.splice(index, 1);
    showAppNotice(products[productId].name + " removed from your wishlist.");
  } else {
    wishlist.push(productId);
    showAppNotice(products[productId].name + " saved to your wishlist.");
  }
  writeStorage(STORAGE_KEYS.wishlist, wishlist);
  document.querySelectorAll('.wishlist-toggle[data-product-id="' + productId + '"]').forEach(function (button) {
    updateWishlistButton(button, productId);
  });
  renderWishlist();
}

function makeProductCard(productId) {
  const product = products[productId];
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.productId = productId;
  card.dataset.cat = product.category;
  card.dataset.purpose = product.purpose || "";
  card.dataset.price = product.price < 5000
    ? "under5"
    : product.price <= 25000
      ? "5-25"
      : product.price <= 60000
        ? "25-60"
        : "above60";
  card.dataset.new = String(product.newness || 0);

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image";
  const detailsLink = document.createElement("a");
  detailsLink.href = "product.html?id=" + encodeURIComponent(productId);
  detailsLink.setAttribute("aria-label", "View details for " + product.name);
  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.imageAlt || product.name;
  image.loading = "lazy";
  image.decoding = "async";
  detailsLink.appendChild(image);
  imageWrap.appendChild(detailsLink);
  const badge = document.createElement("span");
  badge.className = "product-badge";
  badge.textContent = product.categoryLabel || product.badge;
  const title = document.createElement("h3");
  const titleLink = document.createElement("a");
  titleLink.href = "product.html?id=" + encodeURIComponent(productId);
  titleLink.textContent = product.name;
  title.appendChild(titleLink);
  const description = document.createElement("p");
  description.className = "product-meta";
  description.textContent = product.description;
  const priceRow = document.createElement("div");
  priceRow.className = "price-row";
  const price = document.createElement("span");
  price.className = "price";
  price.textContent = formatPrice(product.price);
  priceRow.appendChild(price);
  const actions = document.createElement("div");
  actions.className = "product-actions";
  const add = document.createElement("button");
  add.type = "button";
  add.className = "btn add-to-cart";
  add.dataset.productId = productId;
  add.textContent = "Add to Cart";
  const details = document.createElement("a");
  details.className = "btn btn-outline";
  details.href = "product.html?id=" + encodeURIComponent(productId);
  details.textContent = "Details";
  actions.append(add, details);
  const save = document.createElement("button");
  save.type = "button";
  save.className = "wishlist-toggle";
  save.dataset.productId = productId;
  updateWishlistButton(save, productId);
  card.append(imageWrap, badge, title, description, priceRow, actions, save);
  return card;
}

function renderWishlist() {
  const container = document.getElementById("wishlist-items");
  if (!container) {
    return;
  }
  const wishlist = loadWishlist();
  container.replaceChildren();
  if (wishlist.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const heading = document.createElement("h2");
    heading.textContent = "Your wishlist is empty";
    const message = document.createElement("p");
    message.textContent = "Save products you like and they will be collected here.";
    const link = document.createElement("a");
    link.className = "btn";
    link.href = "products.html";
    link.textContent = "Explore Products";
    empty.append(heading, message, link);
    container.appendChild(empty);
    return;
  }
  wishlist.forEach(function (id) {
    container.appendChild(makeProductCard(id));
  });
}

function renderProductDetail() {
  const container = document.getElementById("product-detail");
  if (!container) {
    return;
  }
  const productId = new URLSearchParams(window.location.search).get("id");
  const product = products[productId];
  container.replaceChildren();
  if (!product) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const heading = document.createElement("h1");
    heading.textContent = "Product not found";
    const message = document.createElement("p");
    message.textContent = "Choose a product from the catalogue to view its details.";
    const link = document.createElement("a");
    link.className = "btn";
    link.href = "products.html";
    link.textContent = "Browse Products";
    empty.append(heading, message, link);
    container.appendChild(empty);
    return;
  }

  const gallery = document.createElement("div");
  gallery.className = "detail-gallery";
  const mainImage = document.createElement("img");
  mainImage.className = "detail-image";
  mainImage.src = product.image;
  mainImage.alt = product.imageAlt || product.name;
  mainImage.decoding = "async";
  gallery.appendChild(mainImage);

  const images = Array.isArray(product.images) && product.images.length
    ? product.images
    : [product.image];
  if (images.length > 1) {
    const thumbnails = document.createElement("div");
    thumbnails.className = "detail-thumbnails";
    thumbnails.setAttribute("aria-label", "Product images");
    images.forEach(function (imagePath, index) {
      const thumbnail = document.createElement("button");
      thumbnail.type = "button";
      thumbnail.className = "detail-thumbnail";
      thumbnail.setAttribute("aria-label", "Show product image " + (index + 1));
      thumbnail.setAttribute("aria-pressed", index === 0 ? "true" : "false");
      const thumbnailImage = document.createElement("img");
      thumbnailImage.src = imagePath;
      thumbnailImage.alt = "";
      thumbnail.appendChild(thumbnailImage);
      thumbnail.addEventListener("click", function () {
        mainImage.src = imagePath;
        mainImage.alt = product.name + " image " + (index + 1);
        thumbnails.querySelectorAll(".detail-thumbnail").forEach(function (button) {
          button.setAttribute("aria-pressed", button === thumbnail ? "true" : "false");
        });
      });
      thumbnails.appendChild(thumbnail);
    });
    gallery.appendChild(thumbnails);
  }

  const info = document.createElement("div");
  info.className = "detail-info";
  const category = document.createElement("span");
  category.className = "product-badge";
  category.textContent = product.categoryLabel || product.category;
  const title = document.createElement("h1");
  title.textContent = product.name;
  const description = document.createElement("p");
  description.textContent = product.description;
  const price = document.createElement("p");
  price.className = "detail-price";
  price.textContent = formatPrice(product.price);
  const note = document.createElement("p");
  note.className = "small-print";
  note.textContent = "Sample catalogue content. Manufacturer-provided specifications are not available for this listing.";
  const specifications = document.createElement("section");
  specifications.className = "detail-specifications";
  const specificationsTitle = document.createElement("h2");
  specificationsTitle.textContent = "Product information";
  const specificationList = document.createElement("dl");
  [
    ["Category", product.categoryLabel || product.category],
    ["Catalogue ID", productId],
    ["Intended use", (product.purpose || "general use").replace(/\b\w/g, function (letter) {
      return letter.toUpperCase();
    })],
    ["Technical specifications", "Not supplied for this sample listing"]
  ].forEach(function (entry) {
    const term = document.createElement("dt");
    term.textContent = entry[0];
    const value = document.createElement("dd");
    value.textContent = entry[1];
    specificationList.append(term, value);
  });
  specifications.append(specificationsTitle, specificationList);
  const actions = document.createElement("div");
  actions.className = "detail-actions";
  const add = document.createElement("button");
  add.type = "button";
  add.className = "btn add-to-cart";
  add.dataset.productId = productId;
  add.textContent = "Add to Cart";
  const save = document.createElement("button");
  save.type = "button";
  save.className = "wishlist-toggle";
  save.dataset.productId = productId;
  updateWishlistButton(save, productId);
  const continueShopping = document.createElement("a");
  continueShopping.className = "btn btn-outline";
  continueShopping.href = "products.html";
  continueShopping.textContent = "Continue Shopping";
  actions.append(add, save, continueShopping);
  info.append(category, title, description, price, note, specifications, actions);
  container.append(gallery, info);
  renderRelatedProducts(productId, product);
}

function renderRelatedProducts(productId, product) {
  const container = document.getElementById("related-products");
  if (!container) {
    return;
  }

  container.replaceChildren();
  const relatedIds = Object.keys(products).filter(function (id) {
    return id !== productId && products[id].category === product.category && products[id].catalog !== false;
  }).slice(0, 4);
  const intendedUses = (product.purpose || "").split(/\s+/);
  const purposeRelatedIds = Object.keys(products).filter(function (id) {
    return id !== productId && products[id].catalog !== false &&
      (products[id].purpose || "").split(/\s+/).some(function (purpose) {
        return intendedUses.includes(purpose);
      });
  }).slice(0, 4);
  let ids = relatedIds;
  if (!ids.length) {
    ids = purposeRelatedIds;
  }
  if (!ids.length) {
    ids = Object.keys(products).filter(function (id) {
      return id !== productId && products[id].catalog !== false;
    }).slice(0, 4);
  }
  if (!ids.length) {
    return;
  }

  const heading = document.createElement("h2");
  heading.textContent = "Related products";
  const grid = document.createElement("div");
  grid.className = "product-grid";
  ids.forEach(function (id) {
    grid.appendChild(makeProductCard(id));
  });
  container.append(heading, grid);
}

function applyCatalogFilters(searchValue) {
  const grid = document.querySelector(".filter-layout .product-grid");
  if (!grid) {
    return;
  }
  const searchInput = document.getElementById("site-search");
  const initialQuery = new URLSearchParams(window.location.search).get("q") || "";
  let query = typeof searchValue === "string"
    ? searchValue
    : searchInput && searchInput.value
      ? searchInput.value
      : initialQuery;
  if (searchInput && !searchInput.value) {
    searchInput.value = query;
  }
  const search = query.trim().toLocaleLowerCase();

  if (!categoryFromHashApplied) {
    const hashId = window.location.hash.slice(1);
    const hashTarget = document.getElementById(hashId);
    const categoryId = hashTarget && hashTarget.matches('input[name="cat"]')
      ? hashTarget.id
      : hashTarget && hashTarget.dataset.cat
        ? "cat-" + hashTarget.dataset.cat
        : "";
    const categoryInput = categoryId ? document.getElementById(categoryId) : null;
    if (categoryInput) {
      categoryInput.checked = true;
    }
    categoryFromHashApplied = true;
  }

  const selectedCategory = document.querySelector('input[name="cat"]:checked');
  const selectedPurpose = document.querySelector('input[name="pur"]:checked');
  const selectedPrice = document.querySelector('input[name="price"]:checked');
  const sort = document.getElementById("sort");
  const cards = getCatalogCards();

  cards.forEach(function (card, index) {
    if (card.dataset.originalOrder === undefined) {
      card.dataset.originalOrder = String(index);
    }
    const id = card.dataset.productId;
    const product = products[id];
    const text = product.name + " " + product.description + " " + product.categoryLabel;
    const categoryMatch = !selectedCategory || selectedCategory.id === "cat-all" || card.dataset.cat === selectedCategory.id.replace("cat-", "");
    const purposeMatch = !selectedPurpose || selectedPurpose.id === "pur-all" || (card.dataset.purpose || "").split(" ").includes(selectedPurpose.id.replace("pur-", ""));
    const priceMatch = !selectedPrice || selectedPrice.id === "price-any" || card.dataset.price === selectedPrice.id.replace("price-", "");
    const searchMatch = !search || text.toLocaleLowerCase().includes(search);
    card.hidden = !(categoryMatch && purposeMatch && priceMatch && searchMatch);
  });

  if (sort) {
    cards.sort(function (a, b) {
      const productA = products[a.dataset.productId];
      const productB = products[b.dataset.productId];
      if (sort.value === "low") {
        return productA.price - productB.price;
      }
      if (sort.value === "high") {
        return productB.price - productA.price;
      }
      if (sort.value === "new") {
        return productB.newness - productA.newness;
      }
      return Number(a.dataset.originalOrder) - Number(b.dataset.originalOrder);
    });
    cards.forEach(function (card) {
      grid.appendChild(card);
    });
  }

  const visibleCount = cards.filter(function (card) {
    return !card.hidden;
  }).length;
  const count = document.querySelector(".result-count");
  if (count) {
    count.textContent = search
      ? "Showing " + visibleCount + " results for “" + query + "”"
      : "Showing " + visibleCount + " of " + cards.length + " products";
  }

  let empty = grid.parentElement.querySelector(".catalog-empty");
  if (visibleCount === 0 && !empty) {
    empty = document.createElement("p");
    empty.className = "catalog-empty empty-state";
    empty.textContent = "No products match those filters. Try another search or clear your filters.";
    grid.insertAdjacentElement("afterend", empty);
  } else if (visibleCount > 0 && empty) {
    empty.remove();
  }
}

function renderCheckoutSummary() {
  const summary = document.getElementById("checkout-summary");
  if (!summary) {
    return;
  }
  const cart = loadCart();
  const lines = document.getElementById("checkout-lines");
  if (!lines) {
    return;
  }
  lines.replaceChildren();

  const layout = document.querySelector(".checkout-layout");
  const form = document.getElementById("checkout-form");
  if (cart.length === 0) {
    if (form) {
      form.hidden = true;
    }
    let empty = document.getElementById("checkout-empty");
    if (!empty) {
      empty = document.createElement("div");
      empty.id = "checkout-empty";
      empty.className = "empty-state";
      empty.innerHTML = '<h2>Your cart is empty</h2><p>Add products before continuing to checkout.</p><a class="btn" href="products.html">Explore Products</a>';
      if (layout) {
        layout.insertBefore(empty, summary);
      }
    }
    summary.hidden = true;
    return;
  }

  if (form) {
    form.hidden = false;
  }
  const empty = document.getElementById("checkout-empty");
  if (empty) {
    empty.remove();
  }
  let subtotal = 0;
  cart.forEach(function (item) {
    const product = products[item.id];
    const lineTotal = product.price * item.quantity;
    subtotal += lineTotal;
    const row = document.createElement("div");
    row.className = "summary-line";
    const name = document.createElement("span");
    name.textContent = product.name + " × " + item.quantity;
    const amount = document.createElement("strong");
    amount.textContent = formatPrice(lineTotal);
    row.append(name, amount);
    lines.appendChild(row);
  });
  const subtotalElement = document.getElementById("checkout-subtotal");
  const totalElement = document.getElementById("checkout-total");
  if (subtotalElement) {
    subtotalElement.textContent = formatPrice(subtotal);
  }
  if (totalElement) {
    totalElement.textContent = formatPrice(subtotal + DELIVERY_FEE);
  }
  summary.hidden = false;
}

function renderOrders() {
  const container = document.getElementById("order-history");
  if (!container) {
    return;
  }
  const orders = readStorage(STORAGE_KEYS.orders, []);
  container.replaceChildren();
  if (!Array.isArray(orders) || orders.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const heading = document.createElement("h2");
    heading.textContent = "No demo orders yet";
    const message = document.createElement("p");
    message.textContent = "Completed demo checkouts will appear here in this browser.";
    const link = document.createElement("a");
    link.className = "btn";
    link.href = "products.html";
    link.textContent = "Explore Products";
    empty.append(heading, message, link);
    container.appendChild(empty);
    return;
  }

  orders.slice().reverse().forEach(function (order) {
    const card = document.createElement("article");
    card.className = "content-card order-card";
    const title = document.createElement("h2");
    title.textContent = "Demo order " + order.id;
    const date = document.createElement("p");
    date.className = "small-print";
    date.textContent = new Date(order.createdAt).toLocaleString();
    const list = document.createElement("ul");
    order.items.forEach(function (item) {
      const line = document.createElement("li");
      line.textContent = item.name + " × " + item.quantity + " — " + formatPrice(item.price * item.quantity);
      list.appendChild(line);
    });
    const total = document.createElement("p");
    total.className = "order-total";
    total.textContent = "Demo total: " + formatPrice(order.total);
    const note = document.createElement("p");
    note.className = "small-print";
    note.textContent = "Saved in this browser only. This is not a real purchase.";
    card.append(title, date, list, total, note);
    container.appendChild(card);
  });
}

function showFormMessage(form, message, isError) {
  let feedback = form.querySelector(".form-feedback");
  if (!feedback) {
    feedback = document.createElement("p");
    feedback.className = "form-feedback";
    feedback.setAttribute("role", isError ? "alert" : "status");
    feedback.setAttribute("aria-live", "polite");
    form.appendChild(feedback);
  }
  feedback.classList.toggle("form-feedback-error", Boolean(isError));
  feedback.hidden = false;
  feedback.textContent = message;
}

const REGEX_PATTERNS = {
  name: /^[\p{L}][\p{M}]*(?:[ .'-]*[\p{L}][\p{M}]*)*$/u,
  email: /^(?=.{3,254}$)[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,60}[A-Za-z0-9]))+$/,
  indianMobile: /^(?:(?:\+?91)[ -]?)?[6-9][0-9](?:[ -]?[0-9]){8}$/,
  password: /^(?=.{8,128}$)(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s])\S+$/,
  address: /^(?=.{3,120}$)(?=.*[\p{L}\p{M}])[\p{L}\p{M}0-9\s.,#\/'-]+$/u,
  place: /^[\p{L}][\p{M}]*(?:[ '-]*[\p{L}][\p{M}]*)*$/u,
  pin: /^[0-9]{6}$/,
  subject: /^(?=.{1,80}$)(?=.*[\p{L}\p{M}0-9])[\p{L}\p{M}0-9\s.,!?&\/'()\-]+$/u,
  message: /^(?=.{10,1000}$)(?=.*[\p{L}\p{M}0-9])[\p{L}\p{M}0-9\p{P}\p{S}\s]+$/u,
  search: /^(?=.{1,80}$)(?=.*[\p{L}\p{M}0-9])[\p{L}\p{M}0-9\s&+'.,!?()\/#-]+$/u
};

const FORM_VALIDATION_RULES = {
  "contact-form": {
    "contact-name": { required: true, pattern: REGEX_PATTERNS.name, message: "Enter a name using letters, spaces, apostrophes or hyphens." },
    "contact-email": { required: true, pattern: REGEX_PATTERNS.email, message: "Enter a valid email address." },
    "contact-subject": { required: true, pattern: REGEX_PATTERNS.subject, message: "Choose a subject." },
    "contact-message": { required: true, pattern: REGEX_PATTERNS.message, message: "Enter a meaningful message between 10 and 1,000 characters." }
  },
  "login-form": {
    "login-email": { required: true, pattern: REGEX_PATTERNS.email, message: "Enter a valid email address." },
    "login-password": { required: true, pattern: REGEX_PATTERNS.password, message: "Use at least 8 characters with uppercase, lowercase, a number and a special character. No spaces." }
  },
  "signup-form": {
    "signup-name": { required: true, pattern: REGEX_PATTERNS.name, message: "Enter a name using letters, spaces, apostrophes or hyphens." },
    "signup-email": { required: true, pattern: REGEX_PATTERNS.email, message: "Enter a valid email address." },
    "signup-phone": { required: false, pattern: REGEX_PATTERNS.indianMobile, message: "Enter a valid mobile number." },
    "signup-password": { required: true, pattern: /^(?=.*[A-Za-z])(?=.*\d).{8,64}$/, message: "Use 8–64 characters with at least one letter and one number." },
    "signup-confirm": { required: true, pattern: /^.{8,64}$/, message: "Confirm the password using 8–64 characters." },
    "signup-terms": { required: true, message: "Accept the terms and privacy policy to continue." }
  },
  "recovery-form": {
    "recovery-email": { required: true, pattern: REGEX_PATTERNS.email, message: "Enter a valid email address." }
  },
  "checkout-form": {
    "checkout-first": { required: true, pattern: /^[\p{L}\p{M}](?:[\p{L}\p{M} .'-]*[\p{L}\p{M}])?$/u, message: "Enter a valid first name." },
    "checkout-last": { required: true, pattern: /^[\p{L}\p{M}](?:[\p{L}\p{M} .'-]*[\p{L}\p{M}])?$/u, message: "Enter a valid last name." },
    "checkout-email": { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: "Enter a valid email address." },
    "checkout-phone": { required: true, pattern: /^(?:(?:\+91|91)[ -]?)?[6-9][0-9](?:[ -]?[0-9]){8}$/, message: "Enter a valid mobile number." },
    "address-line": { required: true, pattern: /^(?=[\s\S]{3,120}$)(?=.*[\p{L}\p{M}])[\p{L}\p{M}0-9 .,#/'\-]+$/u, message: "Enter a valid street address with meaningful text." },
    "city": { required: true, pattern: /^[\p{L}\p{M}](?:[\p{L}\p{M} .'-]*[\p{L}\p{M}])?$/u, message: "Enter a valid city." },
    "state": { required: true, pattern: /^[\p{L}\p{M}](?:[\p{L}\p{M} .'-]*[\p{L}\p{M}])?$/u, message: "Enter a valid state." },
    "pincode": { required: true, pattern: /^[0-9]{6}$/, message: "Enter a 6-digit PIN code." },
    "country": { required: true, pattern: /^India$/, message: "Choose a country." }
  }
};

Object.assign(FORM_VALIDATION_RULES["signup-form"], {
  "signup-password": { required: true, pattern: REGEX_PATTERNS.password, message: "Use at least 8 characters with uppercase, lowercase, a number and a special character. No spaces." },
  "signup-confirm": { required: true, pattern: REGEX_PATTERNS.password, message: "Confirm the password using all password requirements." }
});
Object.assign(FORM_VALIDATION_RULES["checkout-form"], {
  "checkout-first": { required: true, pattern: REGEX_PATTERNS.name, message: "Enter a valid first name." },
  "checkout-last": { required: true, pattern: REGEX_PATTERNS.name, message: "Enter a valid last name." },
  "checkout-email": { required: true, pattern: REGEX_PATTERNS.email, message: "Enter a valid email address." },
  "checkout-phone": { required: true, pattern: REGEX_PATTERNS.indianMobile, message: "Enter a valid mobile number." },
  "address-line": { required: true, pattern: REGEX_PATTERNS.address, message: "Enter a valid street address with meaningful text." },
  "city": { required: true, pattern: REGEX_PATTERNS.place, message: "Enter a valid city." },
  "state": { required: true, pattern: REGEX_PATTERNS.place, message: "Enter a valid state." },
  "pincode": { required: true, pattern: REGEX_PATTERNS.pin, message: "Enter a 6-digit PIN code." },
  "country": { required: true, pattern: /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u, validator: function (value) { return Array.from(document.getElementById("country").options).some(function (option) { return option.value === value || option.text === value; }); }, message: "Choose a country." }
});

// Password checklist semantics remain separate from the password RegExp used for submission.
function normalizeMobile(value) { return value.replace(/[\s-]/g, ""); }
function getPasswordChecks(value) {
  return { length: value.length >= 8, uppercase: /[A-Z]/.test(value), lowercase: /[a-z]/.test(value), number: /[0-9]/.test(value), special: /[^A-Za-z0-9\s]/.test(value), noWhitespace: !/\s/.test(value) };
}
function getFieldMessage(fieldId, fallback) {
  if (fieldId.indexOf("password") !== -1) return "Use at least 8 characters with uppercase, lowercase, a number and a special character. No spaces.";
  if (fieldId.indexOf("phone") !== -1) return "Enter a valid Indian mobile number: 10 digits starting with 6–9, with optional +91 or 91.";
  if (fieldId === "signup-confirm") return "Passwords must match and meet all password requirements.";
  return fallback;
}
function getFieldErrorElement(field) {
  const errorId = field.id + "-error";
  let error = document.getElementById(errorId);
  if (!error) {
    error = document.createElement("p");
    error.id = errorId;
    error.className = "field-error";
    error.setAttribute("role", "alert");
    error.hidden = true;
    field.insertAdjacentElement("afterend", error);
  }
  const describedBy = field.getAttribute("aria-describedby");
  if (!describedBy || !describedBy.split(" ").includes(errorId)) {
    field.setAttribute("aria-describedby", [describedBy, errorId].filter(Boolean).join(" "));
  }
  return error;
}

function setFieldError(field, message) {
  const error = getFieldErrorElement(field);
  const hasError = Boolean(message);
  error.textContent = message || "";
  error.hidden = !hasError;
  field.setAttribute("aria-invalid", hasError ? "true" : "false");
  field.classList.toggle("input-error", hasError);
  return !hasError;
}

function clearFormValidation(form) {
  form.querySelectorAll("input, select, textarea").forEach(function (field) {
    setFieldError(field, "");
  });
}

function bindPasswordTools(field) {
  if (!field || field.dataset.passwordTools === "true") return;
  field.dataset.passwordTools = "true";
  const container = field.parentElement;
  const controls = document.createElement("div");
  controls.className = "password-tools";
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "password-toggle";
  toggle.textContent = "Show password";
  toggle.setAttribute("aria-controls", field.id);
  toggle.addEventListener("click", function () {
    const visible = field.type === "text";
    field.type = visible ? "password" : "text";
    toggle.textContent = visible ? "Show password" : "Hide password";
  });
  const strength = document.createElement("span");
  strength.className = "password-strength";
  strength.setAttribute("aria-live", "polite");
  const checklist = document.createElement("ul");
  checklist.className = "password-checklist";
  const labels = { length: "At least 8 characters", uppercase: "One uppercase letter", lowercase: "One lowercase letter", number: "One number", special: "One special character", noWhitespace: "No spaces" };
  Object.keys(labels).forEach(function (key) {
    const item = document.createElement("li");
    item.dataset.check = key;
    item.textContent = "○ " + labels[key];
    checklist.appendChild(item);
  });
  controls.append(toggle, strength, checklist);
  container.appendChild(controls);
  const update = function () {
    const checks = getPasswordChecks(field.value);
    const passed = Object.keys(checks).filter(function (key) { return checks[key]; }).length;
    const level = passed === 6 ? "Strong" : passed >= 4 ? "Medium" : "Weak";
    strength.textContent = "Strength: " + level;
    strength.className = "password-strength password-strength-" + level.toLowerCase();
    Object.keys(labels).forEach(function (key) {
      const item = checklist.querySelector('[data-check="' + key + '"]');
      item.textContent = (checks[key] ? "✓ " : "○ ") + labels[key];
      item.classList.toggle("is-met", checks[key]);
    });
  };
  field.addEventListener("input", update);
  update();
}

function getFieldValidationMessage(fieldId, rule) {
  const field = document.getElementById(fieldId);
  if (!field) {
    return "";
  }

  let value = field.type === "checkbox" ? (field.checked ? "checked" : "") : field.value.trim();
  if (rule.required && !value) {
    return "This field is required.";
  }
  if (value && rule.pattern && !rule.pattern.test(value)) {
    return getFieldMessage(fieldId, rule.message);
  }
  if (value && rule.validator && !rule.validator(value)) {
    return getFieldMessage(fieldId, rule.message);
  }
  if (fieldId === "signup-confirm" && value && value !== document.getElementById("signup-password").value) {
    return "Passwords do not match.";
  }
  return "";
}

function bindValidationFeedback(form) {
  const rules = FORM_VALIDATION_RULES[form.id];
  if (!rules) {
    return;
  }
  form.noValidate = true;

  form.addEventListener("invalid", function (event) {
    const field = event.target;
    if (field && rules[field.id]) setFieldError(field, getFieldValidationMessage(field.id, rules[field.id]));
  }, true);

  Object.keys(rules).forEach(function (fieldId) {
    const field = document.getElementById(fieldId);
    if (!field) {
      return;
    }
    if (field.type === "password") bindPasswordTools(field);
    const updateFieldError = function () {
      setFieldError(field, getFieldValidationMessage(fieldId, rules[fieldId]));
      if (fieldId === "signup-password" || fieldId === "signup-confirm") {
        const confirm = document.getElementById("signup-confirm");
        if (confirm) {
          setFieldError(confirm, getFieldValidationMessage("signup-confirm", rules["signup-confirm"]));
        }
      }
    };
    field.addEventListener("input", updateFieldError);
    field.addEventListener("change", updateFieldError);
    field.addEventListener("blur", function () {
      if (field.type !== "password" && field.type !== "checkbox") field.value = field.value.trim();
      updateFieldError();
    });
  });
}

function validateForm(form) {
  const rules = FORM_VALIDATION_RULES[form.id];
  if (!rules) {
    return true;
  }

  let isValid = true;
  let firstInvalidField = null;
  Object.keys(rules).forEach(function (fieldId) {
    const field = document.getElementById(fieldId);
    const rule = rules[fieldId];
    if (!field) {
      return;
    }

    let message = getFieldValidationMessage(fieldId, rule);
    if (message) {
      isValid = false;
      firstInvalidField = firstInvalidField || field;
    }
    setFieldError(field, message);
  });

  if (!isValid && firstInvalidField) {
    firstInvalidField.focus();
  }
  return isValid;
}

function validateSearchForm(form) {
  const searchInput = document.getElementById("site-search");
  if (!searchInput) {
    return true;
  }
  let query = searchInput.value.trim();
  let message = query ? "" : "Enter a search term.";
  if (query && !REGEX_PATTERNS.search.test(query)) {
    message = "Use 1–80 characters: letters, numbers, spaces or basic punctuation only.";
  }
  setFieldError(searchInput, message);
  const feedback = form.querySelector(".form-feedback");
  if (!message && feedback) feedback.hidden = true;
  if (message) {
    searchInput.focus();
    showFormMessage(form, "Please correct the search term.", true);
    return false;
  }
  return true;
}

function handleContactFormSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateForm(form)) {
    showFormMessage(form, "Please correct the highlighted fields.", true);
    return;
  }

  let name = document.getElementById("contact-name").value;
  let email = document.getElementById("contact-email").value;
  let subject = document.getElementById("contact-subject").value;
  let message = document.getElementById("contact-message").value;

  console.log("Contact form demo submission received:", {
    subject: subject,
    messageLength: message.length
  });
  showFormMessage(form, "Your sample enquiry is ready. This frontend demo does not send or store messages.", false);
  form.reset();
  clearFormValidation(form);
}

function finishDemoOrder(form) {
  const cart = loadCart();
  if (cart.length === 0) {
    showFormMessage(form, "Your cart is empty. Add products before checking out.", true);
    return;
  }

  const subtotal = cart.reduce(function (total, item) {
    return total + products[item.id].price * item.quantity;
  }, 0);
  const orders = readStorage(STORAGE_KEYS.orders, []);
  const order = {
    id: "GH-" + Date.now().toString().slice(-8),
    createdAt: new Date().toISOString(),
    items: cart.map(function (item) {
      return {
        id: item.id,
        name: products[item.id].name,
        price: products[item.id].price,
        quantity: item.quantity
      };
    }),
    subtotal: subtotal,
    delivery: DELIVERY_FEE,
    total: subtotal + DELIVERY_FEE
  };
  const nextOrders = Array.isArray(orders) ? orders.concat(order) : [order];
  if (!writeStorage(STORAGE_KEYS.orders, nextOrders)) {
    showFormMessage(form, "The order could not be saved in this browser. Check storage availability and try again.", true);
    return;
  }

  saveCart([]);
  updateHeader();
  renderCheckoutSummary();
  const layout = document.querySelector(".checkout-layout");
  const confirmation = document.getElementById("order-confirmation");
  if (confirmation) {
    confirmation.hidden = false;
    confirmation.replaceChildren();
    const heading = document.createElement("h2");
    heading.textContent = "Demo order confirmed";
    const message = document.createElement("p");
    message.textContent = "Order " + order.id + " has been saved in this browser. No payment or delivery request was made.";
    const link = document.createElement("a");
    link.className = "btn";
    link.href = "orders.html";
    link.textContent = "View Order History";
    confirmation.append(heading, message, link);
  }
  if (layout) {
    layout.hidden = true;
  }
  renderOrders();
}

function handleFormSubmissions() {
  document.querySelectorAll("form").forEach(function (form) {
    bindValidationFeedback(form);
    if (form.id === "checkout-form") {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!validateForm(form)) {
          showFormMessage(form, "Please correct the highlighted fields.", true);
          return;
        }
        finishDemoOrder(form);
      });
    } else if (form.id === "signup-form") {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!validateForm(form)) {
          showFormMessage(form, "Please correct the highlighted fields.", true);
          return;
        }
        setDemoSession(true);
        updateHeader();
        showFormMessage(form, "Demo account created for this session. No password or personal details were saved, and no real account was created.", false);
      });
    } else if (form.id === "login-form") {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!validateForm(form)) {
          showFormMessage(form, "Please correct the highlighted fields.", true);
          return;
        }
        const remember = form.querySelector('input[name="remember"]');
        setDemoSession(Boolean(remember && remember.checked));
        updateHeader();
        showFormMessage(form, "Demo sign-in complete. Credentials are not checked or saved; this is not real authentication.", false);
      });
    } else if (form.id === "recovery-form") {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!validateForm(form)) {
          showFormMessage(form, "Please correct the highlighted fields.", true);
          return;
        }
        showFormMessage(form, "Demo recovery request complete. No address was saved and no email was sent.", false);
      });
    } else if (form.id === "contact-form") {
      form.addEventListener("submit", handleContactFormSubmit);
    } else if (form.classList.contains("search-form")) {
      const searchInput = document.getElementById("site-search");
      if (searchInput) {
        searchInput.required = true;
        form.noValidate = true;
        form.addEventListener("invalid", function (event) {
          if (event.target === searchInput) setFieldError(searchInput, "Enter a search term.");
        }, true);
        searchInput.addEventListener("input", function () {
          validateSearchForm(form);
        });
      }
      form.addEventListener("submit", function (event) {
        if (!validateSearchForm(form)) {
          event.preventDefault();
        }
      });
    }
  });
}

function bindInteractions() {
  document.addEventListener("click", function (event) {
    const button = event.target.closest("button, a.add-to-cart");
    if (!button) {
      return;
    }
    if (button.classList.contains("add-to-cart")) {
      event.preventDefault();
      addToCart(button.dataset.productId);
      return;
    }
    if (button.classList.contains("wishlist-toggle")) {
      toggleWishlist(button.dataset.productId);
      return;
    }

    const action = button.dataset.action;
    if (action) {
      const item = loadCart().find(function (cartItem) {
        return cartItem.id === button.dataset.productId;
      });
      if (!item) {
        return;
      }
      if (action === "increase") {
        setCartQuantity(item.id, item.quantity + 1);
      } else if (action === "decrease") {
        setCartQuantity(item.id, item.quantity - 1);
      } else if (action === "remove") {
        setCartQuantity(item.id, 0);
      }
    }
  });

  const filterLayout = document.querySelector(".filter-layout");
  if (filterLayout) {
    filterLayout.addEventListener("change", function (event) {
      if (event.target.matches('input[type="radio"], #sort')) {
        applyCatalogFilters();
      }
    });
    window.addEventListener("hashchange", function () {
      const hashTarget = document.getElementById(window.location.hash.slice(1));
      if (hashTarget && hashTarget.matches('input[name="cat"]')) {
        categoryFromHashApplied = false;
        applyCatalogFilters();
      }
    });
  }

  const searchInput = document.getElementById("site-search");
  if (searchInput && document.querySelector(".filter-layout")) {
    searchInput.addEventListener("input", function (event) {
      applyCatalogFilters(event.currentTarget.value);
    });
  }
}

function initializeHeroSlider() {
  const slider = document.querySelector("[data-hero-slider]");
  if (!slider) {
    return;
  }

  const slides = Array.from(slider.querySelectorAll(".hero-slide"));
  const indicators = Array.from(slider.querySelectorAll("[data-slide-to]"));
  const status = slider.querySelector("[data-slide-status]");
  if (slides.length === 0) {
    return;
  }

  let activeIndex = 0;
  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach(function (slide, slideIndex) {
      const active = slideIndex === activeIndex;
      slide.hidden = !active;
      slide.setAttribute("aria-hidden", active ? "false" : "true");
      slide.classList.toggle("is-active", active);
    });
    indicators.forEach(function (indicator, slideIndex) {
      const active = slideIndex === activeIndex;
      indicator.setAttribute("aria-pressed", active ? "true" : "false");
      indicator.setAttribute("aria-label", "Show slide " + (slideIndex + 1));
    });
    if (status) {
      status.textContent = "Featured collection " + (activeIndex + 1) + " of " + slides.length;
    }
  }

  slider.querySelectorAll("[data-slide-step]").forEach(function (button) {
    button.addEventListener("click", function () {
      showSlide(activeIndex + Number(button.dataset.slideStep));
    });
  });
  indicators.forEach(function (button) {
    button.addEventListener("click", function () {
      showSlide(Number(button.dataset.slideTo));
    });
  });
  showSlide(0);
}

document.addEventListener("DOMContentLoaded", function () {
  renderCatalogCards();
  renderHomeProductLists();
  setupProductCards();
  initializeHeroSlider();
  updateHeader();
  bindInteractions();
  handleFormSubmissions();
  applyCatalogFilters();
  renderProductDetail();
  renderCart();
  renderWishlist();
  renderCheckoutSummary();
  renderOrders();
});

window.addEventListener("storage", function (event) {
  if (Object.values(STORAGE_KEYS).includes(event.key)) {
    updateHeader();
    setupProductCards();
    renderCart();
    renderWishlist();
    renderCheckoutSummary();
    renderOrders();
  }
});
