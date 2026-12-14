// Корзина: изменение количества, удаление и итог через reduce().
document.addEventListener("DOMContentLoaded", () => {
 const root = document.querySelector("#cart-content");
 function renderCart() {
   const cart = getCart(); root.replaceChildren();
   const items = cart.map(entry => ({...entry, product:products.find(p=>p.id===entry.id)})).filter(entry=>entry.product);
   if (!items.length) { const empty=document.createElement("div"); empty.className="empty-card"; const text=document.createElement("p"); text.textContent="Твоя корзина пока пуста ♡"; const link=document.createElement("a"); link.className="button"; link.href="catalog.html"; link.textContent="Перейти в каталог"; empty.append(text,link); root.append(empty); return; }
   const list=document.createElement("div"); list.className="cart-list";
   items.forEach(entry => {
     const row=document.createElement("article"); row.className="cart-row";
     const img=document.createElement("img"); img.src=entry.product.image; img.alt=entry.product.name;
     const details=document.createElement("div"); details.className="cart-details";
     const name=document.createElement("h3"); name.textContent=entry.product.name;
     const price=document.createElement("p"); price.textContent=`${entry.product.price.toLocaleString("ru-RU")} ₽ за шт.`;
     const controls=document.createElement("div"); controls.className="quantity-controls";
     const minus=document.createElement("button"); minus.textContent="−"; minus.setAttribute("aria-label","Уменьшить количество");
     const qty=document.createElement("span"); qty.textContent=entry.quantity;
     const plus=document.createElement("button"); plus.textContent="+"; plus.setAttribute("aria-label","Увеличить количество");
     minus.addEventListener("click",()=>{const next=getCart().map(x=>x.id===entry.id?{...x,quantity:x.quantity-1}:x).filter(x=>x.quantity>0);saveCart(next);renderCart();});
     plus.addEventListener("click",()=>{const next=getCart().map(x=>x.id===entry.id?{...x,quantity:x.quantity+1}:x);saveCart(next);renderCart();});
     controls.append(minus,qty,plus);
     const remove=document.createElement("button"); remove.className="remove-button"; remove.textContent="Удалить"; remove.addEventListener("click",()=>{saveCart(getCart().filter(x=>x.id!==entry.id));renderCart();});
     details.append(name,price,controls,remove); row.append(img,details); list.append(row);
   });
   const total=items.reduce((sum,entry)=>sum+entry.product.price*entry.quantity,0);
   const summary=document.createElement("div"); summary.className="cart-summary";
   const totalText=document.createElement("strong"); totalText.textContent=`Итого: ${total.toLocaleString("ru-RU")} ₽`;
   const checkout=document.createElement("a"); checkout.href="order.html"; checkout.className="button"; checkout.textContent="Оформить заказ";
   const clear=document.createElement("button"); clear.className="plain-button"; clear.textContent="Очистить корзину"; clear.addEventListener("click",()=>{saveCart([]);renderCart();});
   summary.append(totalText,checkout,clear); root.append(list,summary);
 }
 renderCart();
});