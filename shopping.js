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

// name: ,
// price: ,
// type: ,
// year: ,
// limited: ,

let cart = {};
let cartTotal = 0;

function inject(figure, index) {
  const catalog = document.querySelector("#product-list");
  catalog.insertAdjacentHTML(
    "beforeend",
    `<div class="product" data-item="${index}">
      <img id="image" src=${figure.img} alt=image of figure>
      <h2 id="product-header">${figure.name}</h2>
      <div id="details">
      <h3 id="type" class="text">${figure.type}</h3>
      <h3 id="year" class="text">${figure.year}</h3>
      <h3 id="price" class="text">$${figure.price}.00</h3>
      </div>
      <button class="btn" class="add">Add to cart</button>
      <button class="btn" class="minus" data-index="${index}">Remove from cart</button>
    </div>`,
  );
}
figure.forEach(inject);

const addbuttons = document.quearySelectorAll(".add");
addbuttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    let dataItem = event.target.closest(".product").getAttribute("data-item");
    addToCart(figure[dataItem], dataItem);
  }),
);

const minusbuttons = document.quearySelectorAll(".minus");
minusbuttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    let dataItem = event.target.closest(".product").getAttribute("data-item");
    removeFromCart(figure[dataItem], dataItem);
  }),
);

function addToCart(figure, id) {
  const cart = document.getElementById("cart");
  cart[id] = figure;
  cartTotal += figure.price;
  cart.insertAdjacentHTML(
    "beforeend",
    `<div id="${id}" class="cart-item">
    <h2>${figure.name}</h2>
    <h2>${figure.price}</h2>
    </div>`,
  );
  updateTotal();
  document.querySelector(".pop").style.display = "block";
}

function removeFromCart(figure, id) {
  cartTotal -= figure.price;
  let entry = document.getElementById(id);
  entry.remove();
  delete cart[id];
  updateTotal();
  document.querySelector(".pop").style.display = "block";
}

function updateTotal() {
  let total = document.getElementById("total");
  let totalPrice = document.getElementById("total-price");
  totalPrice.remove();
  total.insertAdjacentHTML(
    "beforeend",
    `<h1 id="total-price">${cartTotal.toFixed(2)}</h1>`,
  );
}
