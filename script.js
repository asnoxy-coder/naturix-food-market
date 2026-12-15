const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");
const interactionStatus = document.querySelector("#interaction-status");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const cartLink = document.querySelector("#cart-link");
const cartDialog = document.querySelector("#cart-dialog");
const cartList = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartDialogTotal = document.querySelector("#cart-dialog-total");
const productDialog = document.querySelector("#product-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogPrice = document.querySelector("#dialog-price");
const newsletterForm = document.querySelector("#newsletter-form");
const newsletterStatus = document.querySelector("#newsletter-status");

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = button.closest("dialog");
    if (dialog && dialog.open) dialog.close();
  });
});

function announce(message) {
  if (interactionStatus) interactionStatus.textContent = message;
}

if (navToggle && siteNav) {
  const setNav = (open) => {
    siteNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  navToggle.addEventListener("click", () => {
    setNav(navToggle.getAttribute("aria-expanded") !== "true");
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setNav(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNav(false);
  });

  const desktopQuery = window.matchMedia("(min-width: 992px)");
  const closeMenuOnDesktop = (event) => {
    if (event.matches) setNav(false);
  };
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener("change", closeMenuOnDesktop);
  } else {
    desktopQuery.addListener(closeMenuOnDesktop);
  }
}

const gridFilters = new WeakMap();

function updateGrid(grid, filter, requestedPage) {
  const products = Array.from(grid.querySelectorAll(".product_item"));
  const matchingProducts = products.filter((product) => {
    const categories = (product.dataset.category || "").split(",");
    return filter === "all" || categories.includes(filter);
  });
  const pageSize = Number(grid.dataset.pageSize) || matchingProducts.length || 1;
  const pageCount = Math.max(1, Math.ceil(matchingProducts.length / pageSize));
  const page = Math.min(requestedPage, pageCount - 1);
  const visibleProducts = new Set(
    matchingProducts.slice(page * pageSize, (page + 1) * pageSize),
  );

  products.forEach((product) => {
    product.hidden = !visibleProducts.has(product);
  });

  const section = grid.closest("section");
  const emptyMessage = section.querySelector(".product-empty");
  if (emptyMessage) emptyMessage.hidden = matchingProducts.length > 0;

  const pagination = section.querySelector(".pagination");
  if (pagination) {
    pagination.replaceChildren();
    for (let index = 0; index < pageCount; index += 1) {
      const pageButton = document.createElement("button");
      pageButton.type = "button";
      pageButton.className = "dot";
      pageButton.textContent = String(index + 1);
      pageButton.setAttribute("aria-label", `Show page ${index + 1}`);
      pageButton.setAttribute("aria-current", index === page ? "page" : "false");
      if (index === page) pageButton.classList.add("active");
      pagination.appendChild(pageButton);
    }
    pagination.hidden = pageCount < 2;
  }

  gridFilters.set(grid, { filter, page });
}

document.querySelectorAll(".section-products, .section-goods").forEach((section) => {
  const grid = section.querySelector(".product-grid");
  if (grid) {
    const initialFilter = section.classList.contains("section-products")
      ? "vegetable"
      : "all";
    updateGrid(grid, initialFilter, 0);
  }
});

document.addEventListener("click", (event) => {
  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    const section = filterButton.closest(".section-products, .section-goods");
    const grid = section && section.querySelector(".product-grid");
    if (grid) {
      const filterGroup = filterButton.closest(".button-menu, .menu");
      filterGroup.querySelectorAll("[data-filter]").forEach((button) => {
        const selected = button === filterButton;
        button.classList.toggle("active", selected);
        button.classList.toggle("is-green", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
      updateGrid(grid, filterButton.dataset.filter, 0);
      const visibleCount = grid.querySelectorAll(".product_item:not([hidden])").length;
      announce(`${visibleCount} ${visibleCount === 1 ? "item" : "items"} shown.`);
    }
    return;
  }

  const pageButton = event.target.closest(".pagination .dot");
  if (pageButton) {
    const section = pageButton.closest("section");
    const grid = section && section.querySelector(".product-grid");
    const state = grid && gridFilters.get(grid);
    if (grid && state) {
      updateGrid(grid, state.filter, Number(pageButton.textContent) - 1);
      const pageCount = section.querySelectorAll(".pagination .dot").length;
      announce(`Page ${pageButton.textContent} of ${pageCount}.`);
    }
    return;
  }

  if (event.target.closest("[data-clear-cart]")) {
    cartItems.length = 0;
    renderCart();
    announce("Your demo cart is empty.");
  }
});

const cartItems = [];

function productDetails(card) {
  const title = card.querySelector(".product_text_block h3, .card-content h3");
  const description = card.querySelector(".card-content .content-text");
  const image = card.querySelector(".product_item img");
  const price = Number(card.dataset.price) || 0;
  return {
    name: title ? title.textContent.replace(/\s+/g, " ").trim() : "Selected item",
    description: description
      ? description.textContent.trim()
      : "A selection from the Naturix catalogue.",
    image: image ? image.currentSrc || image.src : "",
    price,
  };
}

document
  .querySelectorAll(".product_item .shade button, .card-sale .card-shade button")
  .forEach((button) => {
    if (!button.dataset.action) {
      const label = (button.getAttribute("aria-label") || "").toLowerCase();
      if (label.includes("cart")) button.dataset.action = "cart";
      else if (label.includes("wishlist")) button.dataset.action = "wishlist";
      else if (label.includes("quick view")) button.dataset.action = "quick-view";
    }

    const card = button.closest(".product_item, .card-sale");
    const product = productDetails(card);
    if (button.dataset.action === "cart") {
      button.setAttribute("aria-label", `Add ${product.name} to cart`);
    } else if (button.dataset.action === "wishlist") {
      button.setAttribute("aria-label", `Add ${product.name} to wishlist`);
      if (!button.hasAttribute("aria-pressed")) {
        button.setAttribute("aria-pressed", "false");
      }
    } else if (button.dataset.action === "quick-view") {
      button.setAttribute("aria-label", `Quick view: ${product.name}`);
    }
  });

function renderCart() {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  if (cartCount) cartCount.textContent = String(cartItems.length);
  if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
  if (cartLink) {
    cartLink.setAttribute(
      "aria-label",
      `Cart, ${cartItems.length} ${cartItems.length === 1 ? "item" : "items"}, $${total.toFixed(2)}`,
    );
  }
  if (cartList && cartEmpty && cartDialogTotal) {
    cartList.replaceChildren();
    cartItems.forEach((item) => {
      const row = document.createElement("li");
      const name = document.createElement("span");
      const price = document.createElement("strong");
      name.textContent = item.name;
      price.textContent = `$${item.price.toFixed(2)}`;
      row.append(name, price);
      cartList.appendChild(row);
    });
    cartEmpty.hidden = cartItems.length > 0;
    cartDialogTotal.textContent = `$${total.toFixed(2)}`;
  }
}

if (cartLink && cartDialog) {
  cartLink.addEventListener("click", () => cartDialog.showModal());
}

document.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const card = actionButton.closest(".product_item, .card-sale");
  if (!card) return;

  const product = productDetails(card);
  if (actionButton.dataset.action === "cart") {
    cartItems.push(product);
    renderCart();
    announce(`${product.name} added to your demo cart.`);
    return;
  }

  if (actionButton.dataset.action === "wishlist") {
    const saved = actionButton.getAttribute("aria-pressed") !== "true";
    actionButton.setAttribute("aria-pressed", String(saved));
    actionButton.setAttribute(
      "aria-label",
      `${saved ? "Remove" : "Add"} ${product.name} ${saved ? "from" : "to"} wishlist`,
    );
    actionButton.classList.toggle("is-saved", saved);
    announce(`${product.name} ${saved ? "added to" : "removed from"} your wishlist.`);
    return;
  }

  if (actionButton.dataset.action === "quick-view" && productDialog) {
    dialogTitle.textContent = product.name;
    dialogDescription.textContent = product.description;
    dialogPrice.textContent = `$${product.price.toFixed(2)}`;
    dialogImage.hidden = !product.image;
    if (product.image) {
      dialogImage.src = product.image;
      dialogImage.alt = product.name;
    } else {
      dialogImage.removeAttribute("src");
      dialogImage.alt = "";
    }
    productDialog.showModal();
  }
});

for (const dialog of [productDialog, cartDialog]) {
  if (dialog) {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }
}

if (newsletterForm && newsletterStatus) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    newsletterStatus.textContent =
      "Thanks for your interest. This portfolio demo does not send or store email addresses.";
    newsletterForm.reset();
  });
}
