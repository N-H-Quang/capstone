import Cart from "../models/Cart.js";
import ApiServices from "../services/apiService.js";
import { ProductListMapping } from "../until/until.js";

const api = new ApiServices();
let productList = [];
const cart = new Cart();

const getEle = (id) => {
  return document.getElementById(id);
};

const getListProduct = () => {
  const promise = api.getListProductApi();

  promise
    .then((result) => {
      productList = ProductListMapping(result.data);
      renderListProduct(productList);
    })
    .catch((error) => {
      console.log(error);
    });
};

getListProduct();

const renderListProduct = (data) => {
  let content = "";
  data.forEach((product) => {
    content += product.renderCardHtml();
  });
  document.getElementsByClassName("product-grid")[0].innerHTML = content;
};

getEle("type-filter").addEventListener("change", function () {
  const type = this.value;
  const filteredProducts = type === "all" ? productList : productList.filter(product => {
    if (!product.type)
      return false;
    return product.type.toLowerCase() === type.toLowerCase();
  });
  renderListProduct(filteredProducts);
});

const addItemToCart = (productId) => {
  const product = productList.find((prod) => prod.id == productId);
  if (product) {
    cart.addItem(product);
    renderCart();
    saveDataToStorage();
    updateCartBadge();
  }
};

window.addItemToCart = addItemToCart;

const getCartItems = () => {
  return cart.items || [];
};

const updateCartBadge = () => {
  const badge = getEle("cart-badge");
  if (!badge) return;
  const items = getCartItems();
  const totalCount = items.reduce((s, it) => s + (it.quantity || 0), 0);
  badge.textContent = totalCount > 0 ? totalCount : 0;
};

const renderCart = () => {
  const container = getEle("cart-items");
  if (!container) return;
  const items = getCartItems();
  if (!items || items.length === 0) {
    container.innerHTML = '<div class="empty">Your cart is empty.</div>';
    getEle("cart-total").textContent = "$0";
    return;
  }

  let html = "";
  items.forEach((it) => {
    const p = it.product || {};
    html += `
      <div class="item" data-id="${p.id}">
        <img src="${p.img || ''}" alt="${p.name || ''}" />
        <div class="meta">
          <div class="name">${p.name || ''}</div>
          <div class="price">$${p.price != null ? p.price : ''}</div>
          <div class="qty-controls">
            <button class="qty-decrease" data-id="${p.id}">-</button>
            <span class="qty">${it.quantity}</span>
            <button class="qty-increase" data-id="${p.id}">+</button>
          </div>
        </div>
        <button class="remove" data-id="${p.id}">Remove</button>
      </div>
    `;
  });
  container.innerHTML = html;
  const total = items.reduce((s, it) => s + ((it.product.price || 0) * (it.quantity || 0)), 0);
  getEle("cart-total").textContent = `$${total}`;
};

const cartButton = document.getElementById("cart-button");
const cartPanel = document.getElementById("cart-panel");
if (cartButton && cartPanel) {
  cartButton.addEventListener("click", () => {
    cartPanel.classList.toggle("open");
    const open = cartPanel.classList.contains("open");
    cartPanel.setAttribute("aria-hidden", !open);
    if (open) {
      renderCart();
    }
  });
}

document.addEventListener("click", (ev) => {
  const target = ev.target;
  if (!target) return;

  if (target.classList.contains("qty-increase")) {
    const id = Number(target.getAttribute("data-id"));
    const item = cart.items.find(i => i.product.id == id);
    if (item) {
      item.quantity += 1;
      renderCart();
      saveDataToStorage();
      updateCartBadge();
    }
  }

  if (target.classList.contains("qty-decrease")) {
    const id = Number(target.getAttribute("data-id"));
    const item = cart.items.find(i => i.product.id == id);
    if (item) {
      item.quantity -= 1;
      if (item.quantity <= 0) {
        cart.removeItem(id);
      }
      renderCart();
      saveDataToStorage();
      updateCartBadge();
    }
  }

  if (target.classList.contains("remove")) {
    const id = Number(target.getAttribute("data-id"));
    cart.removeItem(id);
    renderCart();
    saveDataToStorage();
    updateCartBadge();
  }

  if (target.id === "checkout-btn") {
    cart.items = [];
    renderCart();
    saveDataToStorage();
    updateCartBadge();
  }
});

updateCartBadge();

const getDataFromStorage = () => {
  const data = localStorage.getItem("cartItems");
  if (data) {
    try {
      const items = JSON.parse(data);
      if (Array.isArray(items)) {
        cart.items = items;
        renderCart();
        updateCartBadge();
      }
    } catch (e) {
      console.error("Failed to parse cart items from storage.", e);
    }
  }
};

getDataFromStorage();

const saveDataToStorage = () => {
  const data = JSON.stringify(cart.items || []);
  localStorage.setItem("cartItems", data);
};

