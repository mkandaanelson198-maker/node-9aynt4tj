// Sample product structure
const products = [
  {
    id: 112,
    name: "Natural Vitamin C Serum",
    price: 1250,
    image: "https://example.com/vitamin_c_serum.jpg"
  },
  {
    id: 113,
    name: "Hydrating Aloe Vera Gel",
    price: 950,
    image: "https://example.com/aloe_vera_gel.jpg"
  }
];

// Cart array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add item to cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const cartItem = cart.find(item => item.id === productId);

  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  renderCart();
}

// Remove item from cart
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

// Update item quantity
function updateQuantity(productId, newQuantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = newQuantity;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    }
  }
  saveCart();
  renderCart();
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Calculate total price
function calculateTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// Render cart to HTML
function renderCart() {
  const cartContainer = document.getElementById("cart");
  cartContainer.innerHTML = "";

  cart.forEach(item => {
    const div = document.createElement("div");
    div.innerHTML = `
      <img src="${item.image}" width="50">
      <strong>${item.name}</strong><br>
      Price: KES ${item.price}<br>
      Quantity: 
      <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
      <button onclick="removeFromCart(${item.id})">Remove</button>
      <hr>
    `;
    cartContainer.appendChild(div);
  });

  const total = calculateTotal();
  document.getElementById("total").innerText = `Total: KES ${total}`;
}

