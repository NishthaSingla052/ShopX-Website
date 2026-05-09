let cart = [];

let total = 0;

/* PRODUCTS */
const products = [

  { name: "iPhone 14", price: 70000 },

  { name: "Samsung Galaxy S21", price: 50000 },

  { name: "Laptop Dell", price: 60000 },

  { name: "HP Laptop", price: 55000 },

  { name: "MacBook Air", price: 95000 },

  { name: "Sony Headphones", price: 8000 },

  { name: "Boat Earbuds", price: 1500 },

  { name: "Smart Watch", price: 3000 },

  { name: "Shoes Nike", price: 4000 },

  { name: "Adidas Shoes", price: 3500 },

  { name: "T-shirt", price: 800 },

  { name: "Jeans", price: 1500 },

  { name: "Backpack", price: 1200 },

  { name: "Gaming Mouse", price: 2000 },

  { name: "Keyboard RGB", price: 2500 },

  { name: "Monitor 24 inch", price: 12000 },

  { name: "Bluetooth Speaker", price: 2200 },

  { name: "Power Bank", price: 1800 },

  { name: "Tablet", price: 20000 },

  { name: "Printer", price: 9000 },

  { name: "Office Chair", price: 7000 },

  { name: "Study Table", price: 6000 },

  { name: "LED Lamp", price: 700 },

  { name: "Water Bottle", price: 300 },

  { name: "Sunglasses", price: 1200 },

  { name: "Perfume", price: 2500 },

  { name: "Wallet", price: 900 },

  { name: "Handbag", price: 2200 },

  { name: "Hair Dryer", price: 1500 },

  { name: "Trimmer", price: 1800 },

  { name: "Microwave", price: 10000 },

  { name: "Electric Kettle", price: 1200 }

];

/* LOGIN */
function login() {

  let user =
    document.getElementById("username").value;

  let pass =
    document.getElementById("password").value;

  if (user === "" || pass === "") {

    document.getElementById("loginError")
      .innerText =
      "Please fill all fields!";

    return;
  }

  document.getElementById("loginPage")
    .classList.add("hidden");

  document.getElementById("app")
    .classList.remove("hidden");

  loadProducts();
}

/* LOGOUT */
function logout() {

  location.reload();
}

/* LOAD PRODUCTS */
function loadProducts() {

  let container =
    document.getElementById("products");

  container.innerHTML = "";

  products.forEach((p, index) => {

    let div =
      document.createElement("div");

    div.classList.add("card");

    div.innerHTML = `

      <h3>${p.name}</h3>

      <p>₹${p.price}</p>

      <button onclick="addToCart(${index})">

        Add to Cart

      </button>

    `;

    container.appendChild(div);

  });
}

/* ADD TO CART */
function addToCart(index) {

  cart.push(products[index]);

  total += products[index].price;

  document.getElementById("cartCount")
    .innerText = cart.length;

  updateCart();
}

/* UPDATE CART */
function updateCart() {

  let cartContainer =
    document.getElementById("cartItems");

  cartContainer.innerHTML = "";

  /* EMPTY CART */
  if (cart.length === 0) {

    cartContainer.innerHTML =
      "<p>Your cart is empty!</p>";

    document.getElementById("total")
      .innerText = 0;

    return;
  }

  /* SHOW ITEMS */
  cart.forEach((item, index) => {

    let div =
      document.createElement("div");

    div.classList.add("cart-item");

    div.innerHTML = `

      <p>
        ${item.name}
      </p>

      <p>
        ₹${item.price}
      </p>

      <button onclick="removeFromCart(${index})">

        Remove

      </button>

    `;

    cartContainer.appendChild(div);

  });

  /* TOTAL BILL */
  document.getElementById("total")
    .innerText = total;
}

/* REMOVE FROM CART */
function removeFromCart(index) {

  total -= cart[index].price;

  cart.splice(index, 1);

  document.getElementById("cartCount")
    .innerText = cart.length;

  updateCart();
}

/* TOGGLE CART */
function toggleCart() {

  document.getElementById("cart")
    .classList.toggle("hidden");
}

/* CHECKOUT */
function checkout() {

  if (cart.length === 0) {

    alert("Cart is empty!");

    return;
  }

  alert(
    "Order placed successfully 🎉\n\n" +
    "Total Bill: ₹" + total
  );

  cart = [];

  total = 0;

  updateCart();

  document.getElementById("cartCount")
    .innerText = 0;
}

/* DARK / LIGHT MODE */
function toggleMode() {

  document.body.classList.toggle("light");
}

/* OPEN ABOUT POPUP */
function openAbout() {

  document.getElementById("aboutPopup")
    .classList.remove("hidden");
}

/* CLOSE ABOUT POPUP */
function closeAbout() {

  document.getElementById("aboutPopup")
    .classList.add("hidden");
}