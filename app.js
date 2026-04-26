const ADMIN_EMAIL = "admin@stockflow.com";
const ADMIN_PASSWORD = "123456";

const defaultProducts = [
  {
    id: 1,
    name: "Natural Face Serum",
    category: "Skincare",
    price: 299,
    stock: 20,
    image: "images/home-care.jpg"
  },
  {
    id: 2,
    name: "Organic Moisturizer",
    category: "Skincare",
    price: 249,
    stock: 15,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be"
  },
  {
    id: 3,
    name: "Botanical Body Oil",
    category: "Body Care",
    price: 349,
    stock: 10,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108"
  },
  {
    id: 4,
    name: "Herbal Face Cream",
    category: "Skincare",
    price: 279,
    stock: 8,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03"
  }
];

function initData() {
  if (!localStorage.getItem("products")) {
    localStorage.setItem("products", JSON.stringify(defaultProducts));
  }

  if (!localStorage.getItem("cart")) {
    localStorage.setItem("cart", JSON.stringify([]));
  }
}

initData();

let products = JSON.parse(localStorage.getItem("products"));
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* LOGIN */
function loginAdmin() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    localStorage.setItem("currentUser", JSON.stringify({
      role: "admin",
      email: email
    }));

    window.location.href = "admin.html";
  } else {
    alert("Email ou mot de passe incorrect");
  }
}

function continueCustomer() {
  window.location.href = "index.html";
}

function registerCustomer() {
  let name = document.getElementById("regName").value;
  let email = document.getElementById("regEmail").value;
  let password = document.getElementById("regPassword").value;

  if (name === "" || email === "" || password === "") {
    alert("Remplir tous les champs");
    return;
  }

  let customers = JSON.parse(localStorage.getItem("customers")) || [];

  customers.push({
    name: name,
    email: email,
    password: password
  });

  localStorage.setItem("customers", JSON.stringify(customers));

  alert("Account created successfully");
  window.location.href = "login.html";
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

/* PRODUCTS PAGE */
if (document.getElementById("productsList")) {
  let container = document.getElementById("productsList");

  if (document.getElementById("cartCount")) {
    document.getElementById("cartCount").innerText = cart.length;
  }

  products.forEach((product, index) => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
          <p>${product.category}</p>
          <h3>${product.name}</h3>
          <div class="rating">★ ${index === 0 ? "4.8" : index === 1 ? "4.9" : index === 2 ? "4.7" : "4.6"}</div>
          <div class="price">${product.price}.00 DH</div>
          <button class="green-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    `;
  });
}

function addToCart(id) {
  let product = products.find(p => p.id === id);

  if (product.stock <= 0) {
    alert("Produit en rupture de stock");
    return;
  }

  cart.push(id);
  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Product added to cart");
}

/* CART PAGE */
if (document.getElementById("cart")) {
  let container = document.getElementById("cart");
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty</p>";
  }

  cart.forEach(id => {
    let product = products.find(p => p.id === id);

    if (product) {
      total += product.price;

      container.innerHTML += `
        <div class="cart-item">
          <span>${product.name}</span>
          <strong>${product.price}.00 DH</strong>
        </div>
      `;
    }
  });

  document.getElementById("total").innerText = total + ".00 DH";
}

function confirmOrder() {
  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  cart.forEach(id => {
    let product = products.find(p => p.id === id);

    if (product && product.stock > 0) {
      product.stock = product.stock - 1;
    }
  });

  localStorage.setItem("products", JSON.stringify(products));
  localStorage.setItem("cart", JSON.stringify([]));

  alert("Order confirmed! Stock updated automatically.");
  window.location.href = "index.html";
}

/* ADMIN PAGE */
if (document.getElementById("admin")) {
  let user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user || user.role !== "admin") {
    window.location.href = "login.html";
  }

  let container = document.getElementById("admin");

  container.innerHTML = `
    <div class="stock-row" style="font-weight:bold;">
      <span>Product</span>
      <span>Stock</span>
      <span>Quantity</span>
      <span>Action</span>
    </div>
  `;

  products.forEach(product => {
    container.innerHTML += `
      <div class="stock-row">
        <span>${product.name}</span>
        <span>${product.stock}</span>
        <input id="qty-${product.id}" type="number" placeholder="Qty">
        <button class="green-btn" onclick="removeStock(${product.id})">
          Sortie
        </button>
      </div>
    `;
  });
}

function removeStock(id) {
  let qty = parseInt(document.getElementById("qty-" + id).value);
  let product = products.find(p => p.id === id);

  if (!qty || qty <= 0) {
    alert("Enter valid quantity");
    return;
  }

  if (qty > product.stock) {
    alert("Quantity bigger than stock");
    return;
  }

  product.stock = product.stock - qty;

  localStorage.setItem("products", JSON.stringify(products));

  alert("Stock updated automatically");
  location.reload();
}

function resetDemo() {
  localStorage.clear();
  localStorage.setItem("products", JSON.stringify(defaultProducts));
  localStorage.setItem("cart", JSON.stringify([]));
  location.reload();
}