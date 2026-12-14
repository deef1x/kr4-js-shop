// Проверка полей формы и демонстрационная отправка заказа.
document.addEventListener("DOMContentLoaded", () => {
 const form=document.querySelector("#order-form");
 if (!form) return;
 const message=document.querySelector("#form-message");
 function showMessage(text,type) { message.textContent=text; message.className=`form-message ${type}`; }
 form.addEventListener("submit", event => {
   event.preventDefault();
   const name=form.elements.name.value.trim();
   const email=form.elements.email.value.trim();
   const phone=form.elements.phone.value.trim();
   const errors=[];
   if (name.length<2) errors.push("Имя должно содержать не менее двух символов.");
   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Проверь адрес электронной почты.");
   if (phone.replace(/\D/g,"").length<10) errors.push("Укажи корректный номер телефона.");
   if (errors.length) { showMessage(errors.join(" "), "error"); return; }
   showMessage("Спасибо! Заказ успешно оформлен в демонстрационном режиме ♡","success");
   form.reset(); localStorage.removeItem(CART_KEY); updateCartCount();
 });
 form.addEventListener("reset",()=>{message.textContent="";message.className="form-message";});
});