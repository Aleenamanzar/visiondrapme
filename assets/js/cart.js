
const CART_KEY = 'drape-cart';

function getCart(){ try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch(e){ return []; } }
function saveCart(items){ localStorage.setItem(CART_KEY, JSON.stringify(items)); updateCartBadge(); }
function updateCartBadge(){
  const count = getCart().reduce((sum, it) => sum + it.qty, 0);
  document.querySelectorAll('.cart-count-badge').forEach(el => el.textContent = count);
}
function addToCart(item){
  const cart = getCart();
  const found = cart.find(x => x.id === item.id);
  if(found){ found.qty += 1; } else { cart.push({...item, qty: 1}); }
  saveCart(cart);
}

// Hook add-to-cart buttons
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const el = e.currentTarget;
    const item = {
      id: el.dataset.id,
      name: el.dataset.name,
      price: parseInt(el.dataset.price),
      image: el.dataset.image
    };
    addToCart(item);
  });
});

// Render cart table if present
function renderCartTable(){
  const tbody = document.getElementById('cartTableBody');
  if(!tbody) { updateCartBadge(); return; }
  const items = getCart();
  tbody.innerHTML = '';
  let total = 0;
  items.forEach((it, idx) => {
    const sub = it.price * it.qty;
    total += sub;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><img src="${it.image}" alt=""></td>
      <td>${it.name}</td>
      <td>PKR ${it.price}</td>
      <td>
        <div class="input-group input-group-sm" style="max-width:120px;">
          <button class="btn btn-outline-primary btn-sm qty-dec" data-id="${it.id}">-</button>
          <input type="text" class="form-control text-center" value="${it.qty}" readonly>
          <button class="btn btn-outline-primary btn-sm qty-inc" data-id="${it.id}">+</button>
        </div>
      </td>
      <td>PKR ${sub}</td>
      <td><button class="btn btn-outline-danger btn-sm remove-item" data-id="${it.id}"><i class="bi bi-x"></i></button></td>
    `;
    tbody.appendChild(tr);
  });
  document.getElementById('cartTotal').textContent = 'PKR ' + total;

  // Bind qty buttons
  tbody.querySelectorAll('.qty-inc').forEach(b => b.addEventListener('click', () => changeQty(b.dataset.id, 1)));
  tbody.querySelectorAll('.qty-dec').forEach(b => b.addEventListener('click', () => changeQty(b.dataset.id, -1)));
  tbody.querySelectorAll('.remove-item').forEach(b => b.addEventListener('click', () => removeItem(b.dataset.id)));
}

function changeQty(id, delta){
  const cart = getCart();
  const item = cart.find(x => x.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){ cart.splice(cart.indexOf(item),1); }
  saveCart(cart);
  renderCartTable();
}
function removeItem(id){
  let cart = getCart().filter(x => x.id !== id);
  saveCart(cart);
  renderCartTable();
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderCartTable();
  const placeBtn = document.getElementById('placeOrder');
  if(placeBtn){
    placeBtn.addEventListener('click', () => {
      if(getCart().length === 0){ alert('Your cart is empty'); return; }
      saveCart([]);
      renderCartTable();
      document.getElementById('orderMessage').classList.remove('d-none');
    });
  }
});
