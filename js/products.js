
 
export const PRODUCTS =  [

    {id: 1, name: "Apple",  price: 5.8, category: "Fruit", img: "../imeges/image-1-apple.jpg" },
    {id: 2, name: "coconut",        price: 4.2, category: "Fruit", img: "../imeges/image-2-coconut.jpg" },
    {id: 3, name: "Orange",        price: 1.8, category: "Fruit", img: "../imeges/orange.jpeg" },
    {id : 4,name: "Mango",        price: 3.6, category: "Fruit", img: "../imeges/mango.jpeg" },
    {id: 5, name: "banana",         price: 6.2, category: "Fruit", img: "./imeges/image-6-Banana Bread Muffin Tops.jpg" },
    {id: 6, name: "pineapple",     price: 12.4, category: "Fruit", img: "../imeges/pineapple.jpeg" },
    {id: 7, name: "Carrot",   price:  2.7, category: "Vegetable",  img: "../imeges/carrot home.jpg" },
    {id: 8, name: "Tomato",   price:  0.75, category: "Vegetable",  img: "../imeges/image-5-tomato.jpg" },
    {id: 9, name: "Potato",   price:  1.35, category: "Vegetable",  img: "../imeges/potatoes.jpeg" },
    {id: 10, name: "onion", price: 0.80, category: "Vegetable",  img: "../imeges/onion.jpeg" },
    {id: 11, name: "kiwi",   price: 8.4, category: "Vegetable",  img: "../imeges/kiwi.jpeg" },
    {id: 12, name: "spinach",  price: 0.5, category: "Vegetable", img: "../imeges/spinach.jpeg" },
];

export function getProducts() {
  return allProducts; // array-gaaga products
}

export function getProductsByCategory(category) {
  return allProducts.filter(p => p.category.toLowerCase() === category.toLowerCase());
}

export function renderProducts(PRODUCTS){
const container = document.querySelector(".catalog");
if(!container) return;
container.innerHTML = '';


   PRODUCTS.forEach(product => {
        container.innerHTML += `
       <article class="product" data-name="${product.name}" data-category="${product.category}" data-price="${product.price}">
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3><p class="price">$${product.price.toFixed(2)}</p>
             <button class="btn add-to-cart" data-id="${product.id}">Add to Cart</button>
    </article>
          
             `;
    });
    
}

console.log(PRODUCTS);

// Filter logic

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedPrice = Number(priceFilter.value);

    const filtered = PRODUCTS.filter(product => 
        product.name.toLowerCase().includes(searchText) &&
        (selectedCategory === "All" || product.category === selectedCategory) && 
        product.price < selectedPrice
    );
     renderProducts(filtered);
   
}

// Event listeners
// searchInput.addEventListener("input", filterProducts);
// categoryFilter.addEventListener("change", filterProducts);
// priceFilter.addEventListener("change", filterProducts);





// Init display

 renderProducts(PRODUCTS);












export function getProductById(id){
return PRODUCTS.find(p => p.id === id);

}

