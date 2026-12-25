// ===== WISHLIST (saved items) =====
const WISHLIST_KEY = "velora-wishlist";

function getWishlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveWishlist(list) {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
  } catch (error) {
    // storage blocked or full: ignore it, the site still works
  }
}

function isSaved(productId) {
  return getWishlist().includes(Number(productId));
}

function toggleWishlist(productId) {
  const id = Number(productId);
  const list = getWishlist();
  const next = list.includes(id)
    ? list.filter((item) => item !== id)
    : [...list, id];

  saveWishlist(next);
  return next.includes(id);
}

function heartHTML(product) {
  const saved = isSaved(product.id);
  return `<button class="wishlist-btn${saved ? " is-saved" : ""}" type="button" data-id="${product.id}" aria-pressed="${saved}" aria-label="Save ${product.name} to wishlist">${saved ? "♥" : "♡"}</button>`;
}

// One click listener for every heart on the page, even hearts created later
document.addEventListener("click", (event) => {
  const heart = event.target.closest(".wishlist-btn");
  if (!heart) return;

  event.preventDefault();
  const nowSaved = toggleWishlist(heart.dataset.id);
  heart.classList.toggle("is-saved", nowSaved);
  heart.setAttribute("aria-pressed", String(nowSaved));
  heart.textContent = nowSaved ? "♥" : "♡";

  updateWishlistCount();
  renderWishlistPage();
});

const productNameElement = document.getElementById("product-name");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

function initReveal() {
  const revealElements = document.querySelectorAll(
    ".categories-section h2, .category-card, "
    + ".featured-products-section h2, .new-arrivals-section h2, "
    + ".product-card, .filter-bar, .delivery-strip, "
    + ".about-preview-section > *"
  );

  revealElements.forEach((element, index) => {
    if (element.classList.contains("reveal")) {
      return;
    }

    element.classList.add("reveal");
    element.style.setProperty("--delay", `${(index % 4) * 0.1}s`);
    revealObserver.observe(element);
  });
}

const featuredGrid = document.getElementById("featured-grid");

if (featuredGrid) {
  const productList = typeof products !== "undefined" && Array.isArray(products)
    ? products
    : [];
  const featuredIds = [1, 2, 3, 8, 9, 11];

  featuredGrid.replaceChildren(
    ...featuredIds.map((id) => productList.find((product) => product.id === id))
      .filter((product) => product)
      .map((product) => {
        const card = document.createElement("article");
        const image = document.createElement("img");
        const name = document.createElement("h3");
        const price = document.createElement("p");
        const link = document.createElement("a");

        card.className = isSoldOut(product) ? "product-card is-soldout" : "product-card";
        card.insertAdjacentHTML("afterbegin", heartHTML(product));
        card.insertAdjacentHTML("afterbegin", soldOutBadgeHTML(product));
        image.src = product.image;
        image.alt = product.name;
        name.textContent = product.name;
        price.className = "product-price";
        price.innerHTML = priceHTML(product);
        link.className = "button product-button";
        link.href = `products.html?id=${product.id}`;
        link.textContent = "View Details";

        card.append(image, name, price, link);
        image.insertAdjacentHTML("beforebegin", saleBadgeHTML(product));
        return card;
      })
  );

  initReveal();
}

const collectionGrid = document.getElementById("collection-grid");

if (collectionGrid) {
  const productList = typeof products !== "undefined" && Array.isArray(products)
    ? products
    : [];
  const category = collectionGrid.dataset.category;
  const filterButtons = collectionGrid
    .closest("section")
    .querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const resultsCount = document.getElementById("results-count");
  let activeType = "all";
  let searchText = "";
  let sortMode = "default";

  function getVisibleProducts(category) {
    const normalizedSearch = searchText.trim().toLowerCase();
    const visibleProducts = productList.filter((product) => (
      product.category === category
      && (activeType === "all" || product.type === activeType)
      && `${product.name} ${product.type}`.toLowerCase().includes(normalizedSearch)
    ));

    if (sortMode === "low") {
      return visibleProducts.sort((a, b) => a.price - b.price);
    }
    if (sortMode === "high") {
      return visibleProducts.sort((a, b) => b.price - a.price);
    }
    if (sortMode === "name") {
      return visibleProducts.sort((a, b) => a.name.localeCompare(b.name));
    }
    return visibleProducts;
  }

  const renderCollection = () => {
    const visibleProducts = getVisibleProducts(category);

    if (visibleProducts.length === 0) {
      const noResults = document.createElement("p");
      noResults.className = "no-results";
      noResults.textContent = "No products found. Try another word.";
      collectionGrid.replaceChildren(noResults);
    } else {
      collectionGrid.replaceChildren(
        ...visibleProducts.map((product) => {
        const card = document.createElement("article");
        const image = document.createElement("img");
        const name = document.createElement("h3");
        const price = document.createElement("p");
        const link = document.createElement("a");

        card.className = isSoldOut(product) ? "product-card is-soldout" : "product-card";
        card.insertAdjacentHTML("afterbegin", heartHTML(product));
        card.insertAdjacentHTML("afterbegin", soldOutBadgeHTML(product));
        image.src = product.image;
        image.alt = product.name;
        name.textContent = product.name;
        price.className = "product-price";
        price.innerHTML = priceHTML(product);
        link.className = "button product-button";
        link.href = `products.html?id=${product.id}`;
        link.textContent = "View Details";

        card.append(image, name, price, link);
        image.insertAdjacentHTML("beforebegin", saleBadgeHTML(product));
        return card;
      })
      );
    }

    if (resultsCount) {
      resultsCount.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "product" : "products"}`;
    }

    initReveal();
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((filterButton) => {
        filterButton.classList.remove("is-active");
      });
      button.classList.add("is-active");
      activeType = button.dataset.type;
      renderCollection();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchText = searchInput.value;
      renderCollection();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      sortMode = sortSelect.value;
      renderCollection();
    });
  }

  renderCollection();
}

const newArrivalsGrid = document.getElementById("new-arrivals-grid");

if (newArrivalsGrid) {
  const productList = typeof products !== "undefined" && Array.isArray(products)
    ? products
    : [];

  const renderNewArrivals = () => {
    newArrivalsGrid.replaceChildren(
      ...productList
        .filter((product) => product.isNew)
        .map((product) => {
          const card = document.createElement("article");
          const badge = document.createElement("span");
          const image = document.createElement("img");
          const name = document.createElement("h3");
          const price = document.createElement("p");
          const link = document.createElement("a");

          card.className = isSoldOut(product) ? "product-card is-soldout" : "product-card";
          card.insertAdjacentHTML("afterbegin", heartHTML(product));
          card.insertAdjacentHTML("afterbegin", soldOutBadgeHTML(product));
          badge.className = "new-badge";
          badge.textContent = "New";
          image.src = product.image;
          image.alt = product.name;
          name.textContent = product.name;
          price.className = "product-price";
          price.innerHTML = priceHTML(product);
          link.className = "button product-button";
          link.href = `products.html?id=${product.id}`;
          link.textContent = "View Details";

          card.append(badge, image, name, price, link);
          image.insertAdjacentHTML("beforebegin", saleBadgeHTML(product));
          return card;
        })
    );

    initReveal();
  };

  renderNewArrivals();
}

if (productNameElement) {
  const productId = new URLSearchParams(window.location.search).get("id");
  const productList = typeof products !== "undefined" && Array.isArray(products)
    ? products
    : [];
  const product = productId
    ? productList.find((item) => String(item.id) === productId)
    : undefined;

  if (!product) {
    const productSection = productNameElement.closest(".product-detail-section");
    const message = document.createElement("p");
    const homeLink = document.createElement("a");

    message.textContent = "Product not found";
    homeLink.href = "index.html";
    homeLink.textContent = "Return to home";
    productSection.replaceChildren(message, homeLink);
  } else {
    const productImage = document.getElementById("product-image");
    const productPrice = document.getElementById("product-price");
    const productDescription = document.getElementById("product-description");
    const sizeSelect = document.getElementById("size-select");
    const collectionLink = document.querySelector(".back-to-collection-link");

    productImage.src = product.image;
    productImage.alt = product.name;
    productNameElement.textContent = product.name;
    productPrice.innerHTML = priceHTML(product);
    productImage.insertAdjacentHTML("beforebegin", saleBadgeHTML(product));
    if (isSoldOut(product)) {
      productImage.parentElement.insertAdjacentHTML("afterbegin", soldOutBadgeHTML(product));
      const addToCartButton = document.getElementById("add-to-cart-btn");
      const orderNowButton = document.getElementById("order-now-btn");
      addToCartButton.disabled = true;
      addToCartButton.textContent = "Sold out";
      orderNowButton.textContent = "Ask when it is back on WhatsApp";
    }
    productDescription.textContent = product.description;
    sizeSelect.replaceChildren(
      ...product.sizes.map((size) => {
        const option = document.createElement("option");
        option.value = size;
        option.textContent = size;
        return option;
      })
    );
    document.title = `${product.name} | VELORA Boutique`;
    renderRelatedProducts(product);

    const category = String(product.category).toLowerCase();
    if (category === "men" || category === "women") {
      collectionLink.href = `${category}.html`;
    }
  }
}

const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");

if (menuToggle && siteNav) {
  const closeMenu = () => {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });
}

const contactSendButton = document.getElementById("contact-send-btn");

if (contactSendButton) {
  contactSendButton.addEventListener("click", () => {
    let contactError = document.getElementById("contact-error");
    if (!contactError) {
      contactError = document.createElement("p");
      contactError.id = "contact-error";
      contactError.className = "order-error";
      contactError.setAttribute("role", "alert");
      contactSendButton.insertAdjacentElement("beforebegin", contactError);
    }

    const name = document.getElementById("contact-name").value.trim();
    const phone = document.getElementById("contact-phone").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !phone || !message) {
      contactError.textContent = "Please fill in your name, phone number, and message.";
      contactError.hidden = false;
      return;
    }

    const text = `Hello VELORA Boutique, my name is ${name}.\n\nPhone: ${phone}\n\nMessage: ${message}`;
    const url = `https://wa.me/${72497013}?text=${encodeURIComponent(text)}`;

    contactError.textContent = "";
    contactError.hidden = true;
    window.open(url, "_blank", "noopener");
  });
}

const siteHeader = document.querySelector(".site-header");

if (siteHeader) {
  const updateHeader = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 10);
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
}

initReveal();

// ===== ANNOUNCEMENT BAR + FLOATING WHATSAPP BUTTON =====
function addSiteExtras() {
  const bar = document.createElement("div");
  bar.className = "announcement-bar";
  bar.innerHTML = '<span class="announcement-kicker">VELORA</span><span class="announcement-divider" aria-hidden="true"></span><span class="announcement-message">Nationwide delivery across Sierra Leone · Order easily on WhatsApp</span>';
  document.body.prepend(bar);

  const chat = document.createElement("a");
  chat.className = "whatsapp-float";
  chat.href = `https://wa.me/${72497013}?text=${encodeURIComponent("Hello VELORA Boutique")}`;
  chat.target = "_blank";
  chat.rel = "noopener";
  chat.innerHTML = '<svg class="whatsapp-float-icon" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3A12.91 12.91 0 0 0 5.1 22.43L3.23 29l6.72-1.76A12.94 12.94 0 1 0 16.04 3Zm0 23.64a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-3.98 1.04 1.06-3.88-.25-.4a10.67 10.67 0 1 1 9.01 4.96Zm5.86-7.99c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.52-.16-.74.16-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.58-1.59-.95-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.22-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.71s1.17 3.14 1.33 3.36c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.9-.78 2.17-1.53.27-.76.27-1.41.19-1.54-.08-.14-.3-.22-.62-.38Z"/></svg><span class="whatsapp-float-label">Chat with us</span>';
  chat.setAttribute("aria-label", "Chat with VELORA on WhatsApp");
  document.body.append(chat);
}

addSiteExtras();

// ===== ORDER THIS ITEM ON WHATSAPP =====
const orderNowBtn = document.getElementById("order-now-btn");

if (orderNowBtn) {
  orderNowBtn.addEventListener("click", () => {
    const id = new URLSearchParams(window.location.search).get("id");
    const product = products.find((item) => String(item.id) === id);
    if (!product) return;

    if (isSoldOut(product)) {
      window.open(
        `https://wa.me/${72497013}?text=${encodeURIComponent(`Hello VELORA Boutique, will ${product.name} be back in stock?`)}`,
        "_blank",
        "noopener"
      );
      return;
    }

    const size = document.getElementById("size-select").value;
    const quantity = Math.max(1, Number(document.getElementById("quantity-input").value) || 1);
    const total = product.price * quantity;

    const message = [
      "Hello VELORA Boutique, I would like to order:",
      "",
      `${product.name} - Size ${size} x ${quantity} - ${formatPrice(total)}`,
      "",
      "Delivery fee to be confirmed."
    ].join("\n");

    window.open(
      `https://wa.me/${72497013}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );
  });
}

// ===== ASK ABOUT A DISCOUNT =====
function openChatWithMessage(message) {
  window.open(
    `https://wa.me/${72497013}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener"
  );
}

const askDiscountLink = document.getElementById("ask-discount-link");

if (askDiscountLink) {
  askDiscountLink.addEventListener("click", (event) => {
    event.preventDefault();

    const id = new URLSearchParams(window.location.search).get("id");
    const product = products.find((item) => String(item.id) === id);
    if (!product) return;

    openChatWithMessage(
      `Hello VELORA Boutique, I am interested in ${product.name} (${formatPrice(product.price)}). Is a discount available?`
    );
  });
}

const pageLoader = document.getElementById("page-loader");

if (pageLoader) {
  const loaderStartedAt = Date.now();

  function hideLoader() {
    if (pageLoader.classList.contains("is-hidden")) {
      return;
    }
    pageLoader.classList.add("is-hidden");
    try {
      sessionStorage.setItem("velora-seen", "1");
    } catch (e) {}
  }

  const MIN_SHOW_MS = 1500; // 1.5 seconds so the message can be read

  const hideAfterMinimumTime = () => {
    const elapsed = Date.now() - loaderStartedAt;
    window.setTimeout(hideLoader, Math.max(0, MIN_SHOW_MS - elapsed));
  };

  if (document.readyState === "complete") {
    hideAfterMinimumTime();
  } else {
    window.addEventListener("load", hideAfterMinimumTime, { once: true });
  }

  pageLoader.addEventListener("click", hideLoader); // tap anywhere to skip
}

// ===== SAVED ITEMS: header counter and page =====
function updateWishlistCount() {
  const link = document.querySelector('#site-nav a[href="wishlist.html"]');
  if (!link) return;

  let badge = link.querySelector(".wishlist-count");
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "cart-count wishlist-count";
    link.append(badge);
  }

  const count = getWishlist().length;
  badge.textContent = String(count);
  badge.hidden = count === 0;
}

function renderWishlistPage() {
  const grid = document.getElementById("wishlist-grid");
  if (!grid) return;

  const saved = getWishlist();
  const items = products.filter((p) => saved.includes(p.id));

  grid.innerHTML = items
    .map(
      (p) => `
    <article class="product-card${isSoldOut(p) ? " is-soldout" : ""}">
      ${soldOutBadgeHTML(p)}
      ${saleBadgeHTML(p)}
      ${heartHTML(p)}
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="product-price">${priceHTML(p)}</p>
      <a class="button product-button" href="products.html?id=${p.id}">View Details</a>
    </article>`
    )
    .join("");

  const emptyMessage = document.getElementById("wishlist-empty");
  if (emptyMessage) emptyMessage.hidden = items.length > 0;
}

updateWishlistCount();
renderWishlistPage();

// ===== YOU MAY ALSO LIKE =====
function productCardHTML(p) {
  return `
    <article class="product-card${isSoldOut(p) ? " is-soldout" : ""}">
      ${soldOutBadgeHTML(p)}
      ${saleBadgeHTML(p)}
      ${heartHTML(p)}
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="product-price">${priceHTML(p)}</p>
      <a class="button product-button" href="products.html?id=${p.id}">View Details</a>
    </article>`;
}

function renderRelatedProducts(current) {
  const grid = document.getElementById("related-grid");
  if (!grid) return;

  const others = products.filter(
    (p) => p.id !== current.id && p.category === current.category && !isSoldOut(p)
  );
  const sameType = others.filter((p) => p.type === current.type);
  const otherTypes = others.filter((p) => p.type !== current.type);
  const picks = [...sameType, ...otherTypes].slice(0, 4);

  grid.innerHTML = picks.map(productCardHTML).join("");
  grid.closest(".related-section").hidden = picks.length === 0;

  if (typeof initReveal === "function") initReveal();
}