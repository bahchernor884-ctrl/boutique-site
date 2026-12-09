const productNameElement = document.getElementById("product-name");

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