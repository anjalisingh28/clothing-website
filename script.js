let allProducts = [];

fetch("products.json")
  .then(response => response.json())
  .then(data => {
    allProducts = data.products;
    displayProducts(allProducts);
  });
 
function displayProducts(products){
  const container = document.getElementById("productContainer");
  container.innerHTML = "";

  const fragment = document.createDocumentFragment();

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src ="${product.image}" alt = ${product.name} ">
      <h4>${product.name}</h4>
      <p>₹${product.price}</p>
      <p>Color: ${product.colors}</p>
      <p>Category: ${product.category}</p>
      <p>Rating: ${product.rating}</p>
    `;

    fragment.appendChild(card);
  });
  container.appendChild(fragment)
}

function filterProducts(){
  const searchValue = document.getElementById("searchInput").value.toLowerCase();
  const categoryValue = document.getElementById("categoryFilter").value;
  const colorValue = document.getElementById("colorFilter").value;
  const priceValue = document.getElementById("priceFilter").value;

  let filtered = allProducts.filter(product =>{
    const nameMatch = product.name.toLowerCase().includes(searchValue);
    const categoryMatch = categoryValue === "all" || product.category === categoryValue;
    const colorMatch = colorValue === "all" || product.colors === colorValue;

    let priceMatch = true;
    if(priceValue === "low") priceMatch =product.price<1000;
    if (priceValue === "mid") priceMatch = product.price >= 1000 && product.price <= 3000;
    if (priceValue === "high") priceMatch = product.price > 3000;

    return nameMatch && categoryMatch && colorMatch && priceMatch;
  });

  displayProducts(filtered);
}

const searchInput = document.getElementById("searchInput");
const debouncedFilter = debounce(filterProducts,300);
searchInput.addEventListener("input",debouncedFilter)

document.getElementById("categoryFilter").addEventListener("change",filterProducts);
document.getElementById("colorFilter").addEventListener("change",filterProducts);
document.getElementById("priceFilter").addEventListener("change",filterProducts);


const toggleBtn = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");
if(savedTheme){
  document.body.classList.add(savedTheme);
  toggleBtn.textContent = savedTheme ==="dark"?"light Mode":"Dark Mode";
}else{
  document.body.classList.add("light");
  toggleBtn.textContent = "Dark Mode";
}

toggleBtn.addEventListener("click",()=>{
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");

  const currentTheme = document.body.classList.contains("dark") ? "dark" :"light";
  localStorage.setItem("theme",currentTheme);
  toggleBtn.textContent = currentTheme === "dark" ? "Light Mode":"Dark Mode"
 
})


function debounce(fn,delay){
  let timer;
  return function(...args){
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this,args);
    }, delay);
  }
}

