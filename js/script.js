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

const collectionGrid = document.getElementById("collection-grid");

if (collectionGrid) {
  const productList = typeof products !== "undefined" && Array.isArray(products)
    ? products
    : [];
  const category = collectionGrid.dataset.category;
  const filterButtons = collectionGrid
    .closest("section")
    .querySelectorAll(".filter-btn");

  const renderCollection = (type) => {
    const filteredProducts = productList.filter((product) => (
      product.category === category && (type === "all" || product.type === type)
    ));

    collectionGrid.replaceChildren(
      ...filteredProducts.map((product) => {
        const card = document.createElement("article");
        const image = document.createElement("img");
        const name = document.createElement("h3");
        const price = document.createElement("p");
        const link = document.createElement("a");

        card.className = "product-card";
        image.src = product.image;
        image.alt = product.name;
        name.textContent = product.name;
        price.className = "product-price";
        price.textContent = formatPrice(product.price);
        link.className = "button product-button";
        link.href = `products.html?id=${product.id}`;
        link.textContent = "View Details";

        card.append(image, name, price, link);
        return card;
      })
    );

    initReveal();
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((filterButton) => {
        filterButton.classList.remove("is-active");
      });
      button.classList.add("is-active");
      renderCollection(button.dataset.type);
    });
  });

  renderCollection("all");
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

          card.className = "product-card";
          badge.className = "new-badge";
          badge.textContent = "New";
          image.src = product.image;
          image.alt = product.name;
          name.textContent = product.name;
          price.className = "product-price";
          price.textContent = formatPrice(product.price);
          link.className = "button product-button";
          link.href = `products.html?id=${product.id}`;
          link.textContent = "View Details";

          card.append(badge, image, name, price, link);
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
    productPrice.textContent = formatPrice(product.price);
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
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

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