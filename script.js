document.addEventListener("DOMContentLoaded", function () {
  const subscribeBtn = document.getElementById("subscribeBtn");
  const subscribeInput = document.getElementById("subscribeEmail");

  if (subscribeBtn && subscribeInput) {
    subscribeBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const email = subscribeInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        alert("Please enter your email.");
      } else if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
      } else {
        alert("Thank you for subscribing.");
        subscribeInput.value = "";
      }
    });
  }

  function getCart() {
    return JSON.parse(sessionStorage.getItem("cart")) || [];
  }

  function saveCart(cart) {
    sessionStorage.setItem("cart", JSON.stringify(cart));
  }

  function addToCart(productName) {
    const cart = getCart();
    cart.push(productName);
    saveCart(cart);
    updateCartPopup();
    alert(`Added "${productName}" to cart!`);
  }

  function updateCartPopup() {
    const cartItemsList = document.getElementById("cartItemsList");
    if (!cartItemsList) return;
    const cart = getCart();
    cartItemsList.innerHTML = "";
    if (cart.length === 0) {
      cartItemsList.innerHTML = "<li>Your cart is empty.</li>";
    } else {
      const itemCounts = {};
      cart.forEach((item) => {
        itemCounts[item] = (itemCounts[item] || 0) + 1;
      });
      for (const [item, count] of Object.entries(itemCounts)) {
        const li = document.createElement("li");
        li.textContent = `${item} × ${count}`;
        cartItemsList.appendChild(li);
      }
    }
  }

  function showCart() {
    updateCartPopup();
    document.getElementById("cartPopup").style.display = "block";
    document.getElementById("overlay").style.display = "block";
  }

  function hideCart() {
    document.getElementById("cartPopup").style.display = "none";
    document.getElementById("overlay").style.display = "none";
  }

  const addCartButtons = document.querySelectorAll(".add-cart-button");
  addCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productBox = button.closest(".product-box");
      const productName = productBox.querySelector("h3").textContent;
      addToCart(productName);
    });
  });

  const viewCartBtn = document.getElementById("viewCartBtn");
  if (viewCartBtn) {
    viewCartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      showCart();
    });
  }

  const closeCartBtn = document.getElementById("closeCartBtn");
  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", hideCart);
  }

  const overlay = document.getElementById("overlay");
  if (overlay) {
    overlay.addEventListener("click", hideCart);
  }

  const clearCartBtn = document.getElementById("clearCartBtn");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      sessionStorage.removeItem("cart");
      updateCartPopup();
      alert("Cart cleared.");
    });
  }

  const processOrderBtn = document.getElementById("processOrderBtn");
  if (processOrderBtn) {
    processOrderBtn.addEventListener("click", () => {
      const cart = getCart();
      if (cart.length > 0) {
        alert("Thank you for your order!");
        sessionStorage.removeItem("cart");
        updateCartPopup();
        hideCart();
      } else {
        alert("Your cart is empty.");
      }
    });
  }

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const message = document.getElementById("message").value.trim();
      const customOrder = document.getElementById("customOrder").checked;
      const orderData = { name, email, phone, message, customOrder };
      localStorage.setItem("customOrderData", JSON.stringify(orderData));
      alert("Thank you for your message. Your info has been saved.");
      contactForm.reset();
    });
  }
});
