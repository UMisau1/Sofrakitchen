const menuItems = [
  {
    id: 1,
    name: "Jollof Rice & Chicken",
    category: "Rice",
    price: 4500,
    description: "Jollof rice served with grilled chicken.",
    image: "images/jollof.jpg"
  },
  {
    id: 2,
    name: "Fried Rice",
    category: "Rice",
    price: 4000,
    description: "Fried rice served with vegetables and chicken.",
    image: "images/fried-rice.jpg"
  },
  {
    id: 3,
    name: "Tuwo Shinkafa",
    category: "Local",
    price: 3500,
    description: "Traditional rice meal served with soup.",
    image: "images/tuwo.jpg"
  },
  {
    id: 4,
    name: "Grilled Chicken",
    category: "Grills",
    price: 6000,
    description: "Seasoned and freshly grilled chicken.",
    image: "images/grilled-chicken.jpg"
  },
  {
    id: 5,
    name: "Fresh Juice",
    category: "Drinks",
    price: 1500,
    description: "Refreshing freshly prepared fruit juice.",
    image: "images/juice.jpg"
  }
];

const foodGrid = document.getElementById("foodGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function formatPrice(price) {
  return "₦" + price.toLocaleString("en-NG");
}

function renderMenu(category = "All") {
  const items = category === "All"
    ? menuItems
    : menuItems.filter(item => item.category === category);

  foodGrid.innerHTML = items.map(item => `
    <article class="food-card">
      <img src="${item.image}"
        alt="${item.name}"
        class="food-image"
        loading="lazy"
        onerror="this.onerror=null; this.src='images/food-placeholder.svg'">

      <div class="food-info">
        <span class="food-category">${item.category}</span>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <strong class="food-price">${formatPrice(item.price)}</strong>
      </div>
    </article>
  `).join("");
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    renderMenu(button.dataset.category);
  });
});

renderMenu();