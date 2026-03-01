// Check Login
let isLoggedIn = localStorage.getItem("isLoggedIn");

if (isLoggedIn === "true") {
  document.getElementById("logoutBtn")?.style.display = "inline";
  document.getElementById("loginLink")?.style.display = "none";
  document.getElementById("signupLink")?.style.display = "none";
}

// Logout
document.getElementById("logoutBtn")?.addEventListener("click", function () {
  localStorage.setItem("isLoggedIn", "false");
  alert("Logged Out Successfully");
  window.location.href = "index.html";
});

// ----------------- SIGNUP -----------------
function signup() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let confirm = document.getElementById("confirm").value;

  if (!name || !email || !password || !confirm) {
    alert("All fields required");
    return;
  }

  if (password !== confirm) {
    alert("Passwords do not match");
    return;
  }

  let user = { name, email, password };
  localStorage.setItem("user", JSON.stringify(user));
  alert("Signup Successful!");
  window.location.href = "login.html";
}

// ----------------- LOGIN -----------------
function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.email !== email || user.password !== password) {
    alert("Invalid Credentials");
    return;
  }

  localStorage.setItem("isLoggedIn", "true");
  alert("Login Successful!");
  window.location.href = "index.html";
}

// ----------------- PRODUCTS -----------------
let products = [
  { id: 1, name: "Apple", price: 120, category: "Fruits", stock: true },
  { id: 2, name: "Tomato", price: 40, category: "Vegetables", stock: true },
  { id: 3, name: "Turmeric", price: 60, category: "Spices", stock: false },
  { id: 4, name: "Millets", price: 80, category: "Millets", stock: true }
];

function displayProducts(list) {
  let container = document.getElementById("productList");
  if (!container) return;

  container.innerHTML = "";

  list.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="https://via.placeholder.com/200">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <p>${p.stock ? "In Stock" : "Out of Stock"}</p>
        <button onclick="addToCart(${p.id})" ${!p.stock ? "disabled" : ""}>Add to Cart</button>
      </div>
    `;
  });
}

displayProducts(products);

// Search
function searchProduct() {
  let value = document.getElementById("search").value.toLowerCase();
  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  displayProducts(filtered);
}

// Add to Cart
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let product = products.find(p => p.id === id);

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Product Added to Cart");
}

// ----------------- CART -----------------
function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cartItems");
  if (!container) return;

  let total = 0;
  container.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price;

    container.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}

displayCart();

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}