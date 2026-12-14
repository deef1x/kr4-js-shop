// Поиск, фильтрация и сортировка каталога.
document.addEventListener("DOMContentLoaded", () => {
 const container = document.querySelector("#catalog-products");
 const search = document.querySelector("#search-input");
 const category = document.querySelector("#category-filter");
 const sort = document.querySelector("#sort-select");
 const count = document.querySelector("#results-count");
 const empty = document.querySelector("#empty-state");
 const reset = document.querySelector("#reset-filters");
 function renderCatalog() {
   const query = search.value.trim().toLowerCase();
   let result = products.filter(item => item.name.toLowerCase().includes(query));
   if (category.value !== "all") result = result.filter(item => item.category === category.value);
   if (sort.value === "price-asc") result.sort((a,b) => a.price-b.price);
   if (sort.value === "price-desc") result.sort((a,b) => b.price-a.price);
   if (sort.value === "name") result.sort((a,b) => a.name.localeCompare(b.name,"ru"));
   container.replaceChildren();
   result.forEach(item => container.append(createProductCard(item)));
   count.textContent = `Найдено товаров: ${result.length}`;
   empty.classList.toggle("hidden", result.length !== 0);
 }
 [search, category, sort].forEach(control => control.addEventListener("input", renderCatalog));
 reset.addEventListener("click", () => { search.value=""; category.value="all"; sort.value="default"; renderCatalog(); });
 renderCatalog();
});