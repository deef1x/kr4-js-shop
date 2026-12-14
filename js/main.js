// Общие функции сайта: корзина, избранное, мобильное меню и карточки.
const CART_KEY = "kittyStoreCart";
const FAVORITES_KEY = "kittyStoreFavorites";
function readStorage(key, fallback=[]) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch (error) { return fallback; }
}
function getCart() { return readStorage(CART_KEY, []); }
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartCount(); }
function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach(node => node.textContent = count);
}
function addToCart(id) {
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({id, quantity:1});
  saveCart(cart);
  showToast("Товар добавлен в корзину ♡");
}
function getFavorites() { return readStorage(FAVORITES_KEY, []); }
function toggleFavorite(id) {
  let favorites = getFavorites();
  favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  return favorites.includes(id);
}
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) { toast = document.createElement("div"); toast.className = "toast"; document.body.append(toast); }
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("visible"), 2200);
}
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  const imageLink = document.createElement("a");
  imageLink.href = `product.html?id=${product.id}`;
  imageLink.className = "product-image-link";
  const image = document.createElement("img");
  image.src = product.image; image.alt = product.name; image.loading = "lazy";
  imageLink.append(image);
  const info = document.createElement("div"); info.className = "product-info";
  const category = document.createElement("span"); category.className = "product-category"; category.textContent = product.category;
  const name = document.createElement("a"); name.className = "product-name"; name.href = imageLink.href; name.textContent = product.name;
  const bottom = document.createElement("div"); bottom.className = "product-bottom";
  const price = document.createElement("strong"); price.className = "price"; price.textContent = `${product.price.toLocaleString("ru-RU")} ₽`;
  const actions = document.createElement("div"); actions.className = "card-actions";
  const favorite = document.createElement("button"); favorite.className = "icon-button"; favorite.type = "button";
  favorite.textContent = getFavorites().includes(product.id) ? "♥" : "♡"; favorite.setAttribute("aria-label","Добавить в избранное");
  favorite.addEventListener("click", () => { const active = toggleFavorite(product.id); favorite.textContent = active ? "♥" : "♡"; showToast(active ? "Добавлено в избранное ♡" : "Удалено из избранного"); });
  const add = document.createElement("button"); add.className = "add-button"; add.type = "button"; add.textContent = "В корзину";
  add.addEventListener("click", () => addToCart(product.id));
  actions.append(favorite, add); bottom.append(price, actions); info.append(category, name, bottom);
  if (product.badge) { const badge = document.createElement("span"); badge.className = "product-badge"; badge.textContent = product.badge; card.append(badge); }
  card.append(imageLink, info); return card;
}
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) toggle.addEventListener("click", () => nav.classList.toggle("open"));
  const featured = document.querySelector("#featured-products");
  if (featured && typeof products !== "undefined") products.slice(0,4).forEach(item => featured.append(createProductCard(item)));
});