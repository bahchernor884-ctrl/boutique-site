const WHATSAPP_NUMBER = "72497013";
const CART_STORAGE_KEY = "velora-cart";
const DELIVERY_TOWN_STORAGE_KEY = "velora-delivery-town";
const PAYMENT_METHOD_STORAGE_KEY = "velora-payment-method";

// ===== DELIVERY FEES (in Leones). Replace with the shop's real prices. =====
const DELIVERY_FEES = {
  "Freetown": 50,
  "Bo": 60,
  "Kenema": 70,
  "Makeni": 60,
  "kono" : 70,
  "Other towns": 80
};

function getDeliveryFee(town) {
  return DELIVERY_FEES[town] ?? 0;
}

// Fill the dropdown from the object above
const townSelect = document.getElementById("delivery-town");

if (townSelect) {
  Object.entries(DELIVERY_FEES).forEach(([town, fee]) => {
    const option = document.createElement("option");
    option.value = town;
    option.textContent = `${town} (${formatPrice(fee)})`;
    townSelect.append(option);
  });

  try {
    const savedTown = window.localStorage.getItem(DELIVERY_TOWN_STORAGE_KEY);
    if (savedTown && [...townSelect.options].some((option) => option.value === savedTown)) {
      townSelect.value = savedTown;
    }
  } catch (error) {
    console.error("Unable to read the delivery town from localStorage.", error);
  }
}

const PAYMENT_METHODS = ["Pay on delivery", "Orange Money", "Afrimoney"];

const paymentSelect = document.getElementById("payment-method");

if (paymentSelect) {
  PAYMENT_METHODS.forEach((method) => {
    const option = document.createElement("option");
    option.value = method;
    option.textContent = method;
    paymentSelect.append(option);
  });

  try {
    const savedPaymentMethod = window.localStorage.getItem(PAYMENT_METHOD_STORAGE_KEY);
    if (
      savedPaymentMethod &&
      [...paymentSelect.options].some((option) => option.value === savedPaymentMethod)
    ) {
      paymentSelect.value = savedPaymentMethod;
    }
  } catch (error) {
    console.error("Unable to read the payment method from localStorage.", error);
  }

  paymentSelect.addEventListener("change", () => {
    try {
      window.localStorage.setItem(PAYMENT_METHOD_STORAGE_KEY, paymentSelect.value);
    } catch (error) {
      console.error("Unable to save the payment method to localStorage.", error);
    }
  });
}

const CART_KEY = "velora-cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    // storage is full or blocked: ignore it, the site still works
  }
}

function getProducts() {
  return typeof products !== "undefined" && Array.isArray(products) ? products : [];
}

function normalizeCart(cart) {
  if (!Array.isArray(cart)) {
    return [];
  }

  return cart.reduce((items, item) => {
    if (
      item &&
      (typeof item.productId === "number" || typeof item.productId === "string") &&
      typeof item.size === "string" &&
      Number.isInteger(Number(item.quantity)) &&
      Number(item.quantity) > 0
    ) {
      items.push({
        productId: item.productId,
        size: item.size,
        quantity: Number(item.quantity)
      });
    }

    return items;
  }, []);
}

function getCart() {
  try {
    return normalizeCart(JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) || "[]"));
  } catch (error) {
    console.error("Unable to read the shopping cart from localStorage.", error);
    return [];
  }
}

function saveCart(cart) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(normalizeCart(cart)));
  } catch (error) {
    console.error("Unable to save the shopping cart to localStorage.", error);
    updateCartCount();
    return false;
  }
  updateCartCount();
  return true;
}

function addToCart(productId, size, quantity) {
  const product = getProducts().find((item) => String(item.id) === String(productId));
  const amount = Number(quantity);

  if (
    !product ||
     isSoldOut(product) ||
    !product.sizes.includes(size) ||
    !Number.isInteger(amount) ||
    amount < 1
  ) {
    return;
  }

  const cart = getCart();
  const existingItem = cart.find(
    (item) => String(item.productId) === String(product.id) && item.size === size
  );

  if (existingItem) {
    existingItem.quantity += amount;
  } else {
    cart.push({ productId: product.id, size, quantity: amount });
  }

  return saveCart(cart);
}

function removeFromCart(productId, size) {
  saveCart(
    getCart().filter(
      (item) => !(String(item.productId) === String(productId) && item.size === size)
    )
  );
}

function updateQuantity(productId, size, quantity) {
  const amount = Number(quantity);
  const cart = getCart();
  const item = cart.find(
    (cartItem) =>
      String(cartItem.productId) === String(productId) && cartItem.size === size
  );

  if (!item) {
    return;
  }

  if (Number.isInteger(amount) && amount === 0) {
    removeFromCart(productId, size);
    return;
  }

  if (!Number.isInteger(amount) || amount < 1) {
    return;
  }

  item.quantity = amount;
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function getCartCount() {
  return getCart().reduce((count, item) => count + item.quantity, 0);
}

function getCartTotal() {
  const productList = getProducts();
  return getCart().reduce((total, item) => {
    const product = productList.find(
      (currentProduct) => String(currentProduct.id) === String(item.productId)
    );
    return product ? total + product.price * item.quantity : total;
  }, 0);
}

function updateCartCount() {
  const cartLink = document.querySelector('#site-nav a[href="cart.html"]');
  if (!cartLink) {
    return;
  }

  let countElement = cartLink.querySelector(".cart-count");
  if (!countElement) {
    countElement = document.createElement("span");
    countElement.className = "cart-count";
    countElement.setAttribute("aria-live", "polite");
    cartLink.append(countElement);
  }

  const count = getCartCount();
  countElement.textContent = String(count);
  countElement.hidden = count === 0;
  countElement.setAttribute("aria-label", `${count} items in cart`);
}

function updateDeliverySummary() {
  const deliveryElement = document.getElementById("cart-delivery");
  const totalElement = document.getElementById("cart-total");
  const selectedTown = townSelect ? townSelect.value : "";
  const fee = getDeliveryFee(selectedTown);

  if (deliveryElement) {
    deliveryElement.textContent = selectedTown ? formatPrice(fee) : "Choose your area";
  }
  if (totalElement) {
    totalElement.textContent = formatPrice(getCartTotal() + fee);
  }
}

function renderCart() {
  const cartItemsElement = document.getElementById("cart-items");
  if (!cartItemsElement) {
    return;
  }

  const cart = getCart();
  const productsList = getProducts();
  const emptyMessage = document.getElementById("empty-cart-message");
  const orderSummary = document.getElementById("order-summary");
  const customerDetails = document.querySelector(".customer-details-section");

  cartItemsElement.replaceChildren();

  cart.forEach((item) => {
    const product = productsList.find(
      (currentProduct) => String(currentProduct.id) === String(item.productId)
    );
    if (!product) {
      return;
    }

    const row = document.createElement("article");
    const image = document.createElement("img");
    const info = document.createElement("div");
    const name = document.createElement("h2");
    const size = document.createElement("p");
    const price = document.createElement("p");
    const quantityLabel = document.createElement("label");
    const quantityInput = document.createElement("input");
    const lineTotal = document.createElement("p");
    const removeButton = document.createElement("button");

    row.className = "cart-item";
    image.className = "cart-item-image";
    image.src = product.image;
    image.alt = product.name;
    info.className = "cart-item-info";
    name.textContent = product.name;
    size.textContent = `Size: ${item.size}`;
    price.innerHTML = `Price: ${priceHTML(product)}`;
    quantityLabel.textContent = "Quantity";
    quantityLabel.htmlFor = `cart-quantity-${product.id}-${item.size}`;
    quantityInput.id = quantityLabel.htmlFor;
    quantityInput.type = "number";
    quantityInput.min = "1";
    quantityInput.step = "1";
    quantityInput.value = String(item.quantity);
    quantityInput.addEventListener("change", () => {
      updateQuantity(product.id, item.size, quantityInput.value);
      renderCart();
    });
    lineTotal.className = "cart-item-total";
    lineTotal.textContent = `Line total: ${formatPrice(product.price * item.quantity)}`;
    removeButton.className = "cart-item-remove";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${product.name}, size ${item.size}`);
    removeButton.addEventListener("click", () => {
      removeFromCart(product.id, item.size);
      renderCart();
    });

    if (isSoldOut(product)) {
      const soldOutNote = document.createElement("p");
      soldOutNote.className = "soldout-note";
      soldOutNote.textContent = "This item is now sold out. Please remove it.";
      info.append(name, size, price, soldOutNote, quantityLabel, quantityInput, lineTotal, removeButton);
    } else {
      info.append(name, size, price, quantityLabel, quantityInput, lineTotal, removeButton);
    }
    row.append(image, info);
    cartItemsElement.append(row);
  });

  const isEmpty = cart.length === 0;
  if (emptyMessage) {
    emptyMessage.hidden = !isEmpty;
  }
  if (orderSummary) {
    orderSummary.hidden = isEmpty;
  }
  if (customerDetails) {
    customerDetails.hidden = isEmpty;
  }

  const subtotal = formatPrice(getCartTotal());
  const subtotalElement = document.getElementById("cart-subtotal");
  const totalElement = document.getElementById("cart-total");
  if (subtotalElement) {
    subtotalElement.textContent = subtotal;
  }
  updateDeliverySummary();
}

const addToCartButton = document.getElementById("add-to-cart-btn");
if (addToCartButton) {
  let feedback = document.getElementById("cart-feedback");
  if (!feedback) {
    feedback = document.createElement("p");
    feedback.id = "cart-feedback";
    feedback.setAttribute("aria-live", "polite");
    addToCartButton.insertAdjacentElement("afterend", feedback);
  }

  addToCartButton.addEventListener("click", () => {
    const productId = new URLSearchParams(window.location.search).get("id");
    const size = document.getElementById("size-select").value;
    const quantity = document.getElementById("quantity-input").value;

    if (addToCart(productId, size, quantity)) {
      feedback.textContent = "Added to cart";
    }
  });
}

const clearCartButton = document.getElementById("clear-cart-btn");
if (clearCartButton) {
  clearCartButton.addEventListener("click", () => {
    clearCart();
    renderCart();
  });
}

if (townSelect) {
  townSelect.addEventListener("change", () => {
    try {
      window.localStorage.setItem(DELIVERY_TOWN_STORAGE_KEY, townSelect.value);
    } catch (error) {
      console.error("Unable to save the delivery town to localStorage.", error);
    }
    updateDeliverySummary();
  });
}

const whatsappOrderButton = document.getElementById("whatsapp-order-btn");
if (whatsappOrderButton) {
  whatsappOrderButton.addEventListener("click", () => {
    let orderError = document.getElementById("order-error");
    if (!orderError) {
      orderError = document.createElement("p");
      orderError.id = "order-error";
      orderError.className = "order-error";
      orderError.setAttribute("role", "alert");
      whatsappOrderButton.insertAdjacentElement("beforebegin", orderError);
    }

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();
    const cart = getCart();
    const deliveryTown = townSelect ? townSelect.value : "";
    const paymentMethod = paymentSelect ? paymentSelect.value : "";
    const productList = getProducts();

    if (cart.some((item) => {
      const product = productList.find(
        (currentProduct) => String(currentProduct.id) === String(item.productId)
      );
      return product && isSoldOut(product);
    })) {
      orderError.textContent = "Some items are sold out. Please remove them to continue.";
      orderError.hidden = false;
      return;
    }

    if (!deliveryTown) {
      orderError.textContent = "Please choose your delivery area";
      orderError.hidden = false;
      return;
    }

    if (!paymentMethod) {
      orderError.textContent = "Please choose a payment method";
      orderError.hidden = false;
      return;
    }

    if (!name || !phone || !address || cart.length === 0) {
      orderError.textContent =
        "Enter your name, phone number, and delivery address, and add an item to your cart.";
      orderError.hidden = false;
      return;
    }

    const itemLines = cart.map((item, index) => {
      const product = productList.find(
        (currentProduct) => String(currentProduct.id) === String(item.productId)
      );
      return `${index + 1}. ${product.name} - Size ${item.size} x ${item.quantity} - ${formatPrice(
        product.price * item.quantity
      )}`;
    });
    const deliveryFee = getDeliveryFee(deliveryTown);
    const orderTotal = getCartTotal() + deliveryFee;
    const message = [
      "Hello VELORA Boutique, I would like to place an order:",
      "",
      ...itemLines,
      "",
      `Delivery area: ${deliveryTown}`,
      `Delivery fee (estimate): ${formatPrice(deliveryFee)}`,
      `Total: ${formatPrice(orderTotal)}`,
      `Payment method: ${paymentMethod}`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Delivery: ${address}`
    ].join("\n");
    const url = `https://wa.me/${23271452260}?text=${encodeURIComponent(message)}`;

    orderError.textContent = "";
    orderError.hidden = true;
    window.open(url, "_blank", "noopener");
  });
}

document.querySelectorAll(".site-footer .whatsapp-link").forEach((link) => {
  link.href = `https://wa.me/${72497013}?text=${encodeURIComponent(
    "Hello VELORA Boutique"
  )}`;
});


updateCartCount();
renderCart();
window.addEventListener("storage", (event) => {
  updateCartCount();
  renderCart();
  if (event.key === DELIVERY_TOWN_STORAGE_KEY && townSelect) {
    const savedTown = event.newValue;
    townSelect.value =
      savedTown && [...townSelect.options].some((option) => option.value === savedTown)
        ? savedTown
        : "";
    updateDeliverySummary();
  }
  if (event.key === PAYMENT_METHOD_STORAGE_KEY && paymentSelect) {
    const savedPaymentMethod = event.newValue;
    paymentSelect.value =
      savedPaymentMethod &&
      [...paymentSelect.options].some((option) => option.value === savedPaymentMethod)
        ? savedPaymentMethod
        : "";
  }
});
