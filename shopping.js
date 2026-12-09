let figure = [
  {
    name: "Gao Shan Liu Shui",
    price: 365.0,
    type: "Scale",
    year: 2023,
    limited: false,
    img: "images/GaoShanLiuShui.jpg",
  },
  {
    name: "Magical Mirai 2024",
    price: 633.0,
    type: "Scale",
    year: 2025,
    limited: false,
    img: "images/MagicalMirai2024.webp",
  },
  {
    name: "Grand Voyage",
    price: 168.0,
    type: "Figma",
    year: 2022,
    limited: true,
    img: "images/SnowMikuGrandVoyage.webp",
  },
  {
    name: "Cinnamoroll Miku",
    price: 84.0,
    type: "Prize",
    year: 2023,
    limited: false,
    img: "images/HatsuneMikuxCinnamoroll.webp",
  },
  {
    name: "Fashion Series Fancy",
    price: 35.0,
    type: "Prize",
    year: 2025,
    limited: false,
    img: "images/FashionSeriesFancy.webp",
  },
  {
    name: "Flower Fairy Clover",
    price: 33.0,
    type: "Noodle Stopper",
    year: 2025,
    limited: false,
    img: "images/FlowerFairyClover.png",
  },
  {
    name: "Sakura Miku Coreful",
    price: 42.0,
    type: "Prize",
    year: 2024,
    limited: true,
    img: "images/SakuraMikuCoreful.webp",
  },
  {
    name: "World Is Mine",
    price: 59.0,
    type: "Nendoroid",
    year: 2024,
    limited: false,
    img: "images/WorldIsMine.webp",
  },
  {
    name: "100th Adventure",
    price: 65.0,
    type: "Nendoroid",
    year: 2025,
    limited: false,
    img: "images/100thAdventure.webp",
  },
  {
    name: "Snow Miku 2020",
    price: 98.0,
    type: "Figma",
    year: 2020,
    limited: true,
    img: "images/SnowMiku2020.webp",
  },
  {
    name: "Racing Miku 2015",
    price: 3939.0,
    type: "Figma",
    year: 2015,
    limited: true,
    img: "images/RacingMiku2015.webp",
  },
  {
    name: "Greatest Idol",
    price: 388.0,
    type: "Scale",
    year: 2011,
    limited: false,
    img: "images/GreatestIdol.webp",
  },
  {
    name: "Sakura Fairy",
    price: 298.0,
    type: "Scale",
    year: 2021,
    limited: false,
    img: "images/SakuraFairy.jpg",
  },
  {
    name: "Citrus Miku",
    price: 65.0,
    type: "Noodle Stopper",
    year: 2026,
    limited: false,
    img: "images/CitrusMiku.webp",
  },
  {
    name: "3rd Season Winter",
    price: 26.0,
    type: "Prize",
    year: 2021,
    limited: false,
    img: "images/3rdSeasonWinter.webp",
  },
  {
    name: "Summer Clothes",
    price: 34.0,
    type: "Prize",
    year: 2019,
    limited: false,
    img: "images/OriginalSummerClothes.jpg",
  },
  {
    name: "Miku Expo 2021",
    price: 101.0,
    type: "Nendoroid",
    year: 2022,
    limited: false,
    img: "images/MikuExpo2021.webp",
  },
  {
    name: "Magical Mirai 2016",
    price: 393939.0,
    type: "Nendoroid",
    year: 2017,
    limited: false,
    img: "images/MagicalMirai2016.webp",
  },
  {
    name: "Birthday 2024 Flower",
    price: 42.0,
    type: "Prize",
    year: 2024,
    limited: true,
    img: "images/Birthday2024Flower.webp",
  },
  {
    name: "Snow Miku Sky Town",
    price: 40.0,
    type: "Noodle Stopper",
    year: 2025,
    limited: false,
    img: "images/SnowMikuSkyTown.webp",
  },
  {
    name: "Meihua Sannong",
    price: 259.0,
    type: "Scale",
    year: 2026,
    limited: false,
    img: "images/MeihuaSannong.webp",
  },
];

let cart = {};
let cartTotal = 0;

// INJECT
function inject(figure, index) {
  const productlist = document.querySelector("#product-list");
  productlist.insertAdjacentHTML(
    "beforeend",
    `<div class="product" data-item="${index}" data-category="${figure.type}">
      <img class="image" src="${figure.img}" alt="image of figure">
      <h2 class="product-header">${figure.name}</h2>
      <div class="details">
        <h3 class="text">${figure.type}</h3>
        <h3 class="text">${figure.year}</h3>
        <h3 class="text">$${figure.price.toFixed(2)}</h3>
      </div>
      <button class="btn add">Add to cart</button>
    </div>`,
  );
}
figure.forEach(inject);

const addbuttons = document.querySelectorAll(".add");
addbuttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    let dataItem = event.target.closest(".product").getAttribute("data-item");
    addToCart(figure[dataItem], dataItem);
  }),
);

const minusbuttons = document.querySelectorAll(".minus");
minusbuttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    let dataItem = event.target.closest(".product").getAttribute("data-item");
    removeFromCart(figure[dataItem], dataItem);
  }),
);

// ADD TO CART FUNCTION
function addToCart(figure, id) {
  const cartItems = document.getElementById("cart-item");
  if (cart[id]) {
    cart[id].qty++;
    cartTotal += figure.price;
    let entryAmt = document.getElementById(`${id}amt`);
    let entry = document.getElementById(id);
    entryAmt.remove();
    entry.insertAdjacentHTML(
      "beforeend",
      `<p id="${id}amt">×${cart[id].qty}</p>`,
    );
  } else {
    cart[id] = { ...figure, qty: 1 };
    cartTotal += figure.price;
    cartItems.insertAdjacentHTML(
      "beforeend",
      `<div id="${id}" class="cart-item" data-item="${id}">
        <h2 class="text">${figure.name}</h2>
        <p id="${id}amt">×1</p>
        <h3 class="text">For each: $${figure.price.toFixed(2)}</h3>
        <button class="btn add">+</button>
        <button class="btn minus">-</button>
      </div>`,
    );
    let entry = document.getElementById(id);
    let addButton = entry.querySelector(".add");
    let minusButton = entry.querySelector(".minus");
    addButton.addEventListener("click", function () {
      addToCart(figure, id);
    });
    minusButton.addEventListener("click", function () {
      removeFromCart(figure, id);
    });
  }
  updateQuantity(id);
  updateTotal();
  document.querySelector(".pop").style.display = "block";
}

// REMOVE FROM CART FUNCTION
function removeFromCart(figure, id) {
  if (cart[id]) {
    cart[id].qty--;
    cartTotal -= figure.price;
    let entry = document.getElementById(id);
    let entryAmt = document.getElementById(`${id}amt`);
    entryAmt.remove();
    if (cart[id].qty > 0) {
      entry.insertAdjacentHTML(
        "beforeend",
        `<p id="${id}amt">×${cart[id].qty}</p>`,
      );
    } else {
      entry.remove();
      delete cart[id];
    }
    updateQuantity(id);
    updateTotal();
  }
}

// UPDATE QUANTITY FUNCTION
function updateQuantity(id) {
  let quantity = document.getElementById("quantity" + id);
  let number = cart[id] ? cart[id].qty : 0;
  quantity.insertAdjacentHTML(
    "afterend",
    `<p id="quantity${id}">${number}</p>`,
  );
  quantity.remove();
}

// UPDATE TOTAL FUNCTION
function updateTotal() {
  let total = document.getElementById("total");
  let totalPrice = document.getElementById("total-price");
  totalPrice.remove();
  total.insertAdjacentHTML(
    "beforeend",
    `<h1 id="total-price">Total $${cartTotal.toFixed(2)}</h1>`,
  );
}

const categorybuttons = document.querySelectorAll(".catbtn"); // selects category buttons in html
// CATEGORY BUTTONS
categorybuttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    let dataCatBtn = event.target
      .closest(".catbtn") // targets each button
      .getAttribute("data-category"); // gets data-category of each button and inserts it into dataCatBtn
    filterByCat(dataCatBtn); // calls filter function
  }),
);

// FILTER BY CATEGORY BUTTON
function filterByCat(dataCatBtn) {
  document.querySelectorAll(".product").forEach((product) => {
    let dataCatProduct = product.getAttribute("data-category");
    if (dataCatBtn === "all" || dataCatBtn === dataCatProduct) {
      // checks if each product's category matches with button's category
      product.style.display = "";
    } else {
      product.style.display = "none";
    }
  });
}
