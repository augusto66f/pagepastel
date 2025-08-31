// script.js

// Seletores principais
const cart = document.getElementById("cart");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCart");
const cartItemsList = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("whatsappCheckout");
const suggestionText = document.getElementById("suggestionText");

let cartItems = [];

// Função para abrir/fechar carrinho
openCartBtn.addEventListener("click", () => {
  cart.classList.add("open");
});

closeCartBtn.addEventListener("click", () => {
  cart.classList.remove("open");
});

// Adicionar ao carrinho
const addCartButtons = document.querySelectorAll(".add-cart-btn");
addCartButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const productCard = btn.closest(".product");
    const productName = productCard.querySelector(".product-name").innerText;
    const productPrice = parseFloat(productCard.querySelector(".price").innerText.replace("R$", "").replace(",", "."));
    const qtyInput = productCard.querySelector(".qty-input");
    const quantity = parseInt(qtyInput.value) || 1;

    // Verificar se já existe no carrinho
    const existingItem = cartItems.find(item => item.name === productName);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cartItems.push({ name: productName, price: productPrice, quantity });
    }

    updateCart();
    showSuggestion(productName);
  });
});

// Atualizar carrinho
function updateCart() {
  cartItemsList.innerHTML = "";
  let total = 0;
  cartItems.forEach((item, index) => {
    total += item.price * item.quantity;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.quantity}x ${item.name}</span>
      <span>R$ ${(item.price * item.quantity).toFixed(2).replace(".", ",")}</span>
      <button class="remove-btn" data-index="${index}">✕</button>
    `;
    cartItemsList.appendChild(li);
  });

  // Atualizar total e contagem
  cartTotalEl.innerText = `R$ ${total.toFixed(2).replace(".", ",")}`;
  cartCountEl.innerText = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Eventos de remover
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      cartItems.splice(index, 1);
      updateCart();
    });
  });
}

// Sugestão automática
function showSuggestion(productName) {
  if (productName.includes("Carne") || productName.includes("Frango")) {
    suggestionText.innerText = "Que tal um caldo de cana para acompanhar?";
    suggestionText.hidden = false;
  } else if (productName.includes("Chocolate")) {
    suggestionText.innerText = "Leve também um pastel salgado para equilibrar!";
    suggestionText.hidden = false;
  } else {
    suggestionText.hidden = true;
  }
}

// Finalizar pedido no WhatsApp
checkoutBtn.addEventListener("click", () => {
  if (cartItems.length === 0) {
    alert("Sua sacola está vazia!");
    return;
  }

  let message = "Olá! Gostaria de fazer um pedido:%0A%0A";
  cartItems.forEach(item => {
    message += `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2).replace(".", ",")} %0A`;
  });
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  message += `%0ATotal: R$ ${total.toFixed(2).replace(".", ",")}`;

  const phone = "5561999999999"; // coloque aqui o número da empresa (com DDI e DDD)
  const url = `https://wa.me/${phone}?text=${message}`;

  window.open(url, "_blank");
});
