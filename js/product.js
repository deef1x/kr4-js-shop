// Страница отдельного товара получает ID из адресной строки.
document.addEventListener("DOMContentLoaded", () => {
 const params = new URLSearchParams(window.location.search);
 const id = Number(params.get("id"));
 const product = products.find(item => item.id === id) || products[0];
 const root = document.querySelector("#product-detail");
 const image = document.createElement("img"); image.src=product.image; image.alt=product.name; image.className="detail-image";
 const info = document.createElement("div"); info.className="detail-info";
 const category = document.createElement("span"); category.className="eyebrow"; category.textContent=product.category;
 const title = document.createElement("h1"); title.textContent=product.name;
 const description = document.createElement("p"); description.textContent=product.description;
 const price = document.createElement("strong"); price.className="detail-price"; price.textContent=`${product.price.toLocaleString("ru-RU")} ₽`;
 const add = document.createElement("button"); add.className="button"; add.textContent="Добавить в корзину"; add.addEventListener("click",()=>addToCart(product.id));
 const back = document.createElement("a"); back.href="catalog.html"; back.className="text-link"; back.textContent="← Вернуться в каталог";
 info.append(category,title,description,price,add,back); root.append(image,info);
});