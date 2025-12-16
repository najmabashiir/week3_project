import { renderProducts, getProductById, getProducts, getProductsByCategory } from './products.js';
import { Cart } from './cart.js';

// ==================== Existing Cart Logic ====================
const cart = new Cart();

const cartBtn = document.getElementById('cartToggle');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('miniCart');
const cartItemsEl = document.getElementById('cartItems');
const totalEl = document.getElementById('cartTotal');
const closeCartBtn = document.getElementById('closeCart');

function format(n){ return n.toFixed(2); }
function openCart(){ cartSidebar.classList.add('active'); }
function closeCart(){ cartSidebar.classList.remove('active'); }

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);

// Add to Cart
document.body.addEventListener('click', e => {
  if(e.target.matches('.add-to-cart')){
    const id = e.target.dataset.id;
    const product = getProductById(Number(id));
    cart.addItem(product, 1);
  }
});

// Update Cart UI
function updateCartUI(){
  cartCount.textContent = cart.count();
  cartCount.classList.toggle("active", cart.count() > 0);

  totalEl.textContent = format(cart.total());
  cartItemsEl.innerHTML = '';

  cart.items.forEach(item => {
    cartItemsEl.innerHTML += `
      <ul class="cartItems">
        <li class="name">${item.name}</li>
        <li class="qty">${item.qty}</li>
        <li class="plus" data-id="${item.id}">+</li>
        <li class="minus" data-id="${item.id}">-</li>
        <li class="price">$${format(item.price)}</li>
        <li class="total">$${format(item.price * item.qty)}</li>
      </ul>`;
  });
}

window.addEventListener('cartUpdated', updateCartUI);
updateCartUI();

// Plus/Minus Buttons
document.body.addEventListener('click', e => {
  if(e.target.matches('.plus')){
    const id = Number(e.target.dataset.id);
    cart.updateQty(id, 1); // increase by 1
  }
  if(e.target.matches('.minus')){
    const id = Number(e.target.dataset.id);
    cart.removeItem(id);
  }
  updateCartCount();
});

const updateCartCount = () => {
  cartCount.classList.toggle("active", cart.count() > 0);
};
updateCartCount();

// ==================== NEW LOGIC: Search & Category ====================

// DOM elements for filtering
const categoryButtons = document.querySelectorAll('.category-btn');
const searchInput = document.getElementById('searchInput');

// Helper: reset active button
function setActiveButton(btn) {
  categoryButtons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// Category filtering
categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.category;
    setActiveButton(button);

    if(category === 'all'){
      renderProducts(getProducts());
    } else {
      renderProducts(getProductsByCategory(category));
    }
  });
});

// Search filtering
searchInput.addEventListener('input', e => {
  const term = e.target.value.toLowerCase().trim();
  const allProducts = getProducts();

  if(term.length === 0){
    renderProducts(allProducts);
    return;
  }

  const filtered = allProducts.filter(p => p.name.toLowerCase().includes(term));
  renderProducts(filtered);
});
