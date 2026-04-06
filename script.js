// ---- Cart State ----
var cartItems = [];
var cartCount = 0;

// ---- Open / Close Cart ----
function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  renderCart();
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

// ---- Add to Cart ----
function addToCart(name, price) {
  cartItems.push({ name: name, price: price });
  cartCount++;
  document.getElementById('cartCount').textContent = cartCount;
  showToast();
}

// ---- Remove Item ----
function removeFromCart(index) {
  cartItems.splice(index, 1);
  cartCount--;
  document.getElementById('cartCount').textContent = cartCount;
  renderCart();
}

// ---- Render Cart ----
function renderCart() {
  var list   = document.getElementById('cartItems');
  var footer = document.getElementById('cartFooter');
  var total  = document.getElementById('cartTotalAmt');

  if (cartItems.length === 0) {
    list.innerHTML = '<p class="empty-msg">Your bag is empty.</p>';
    footer.style.display = 'none';
    return;
  }

  var html = '';
  var sum  = 0;

  for (var i = 0; i < cartItems.length; i++) {
    sum += cartItems[i].price;
    html += '<div class="cart-item">'
          +   '<span class="item-name">' + cartItems[i].name + '</span>'
          +   '<span class="item-price">₹' + cartItems[i].price + '</span>'
          +   '<button class="remove-btn" onclick="removeFromCart(' + i + ')">✕</button>'
          + '</div>';
  }

  list.innerHTML = html;
  total.textContent = '₹' + sum;
  footer.style.display = 'block';
}

// ---- Checkout ----
function checkout() {
  if (cartItems.length === 0) { alert('Your bag is empty!'); return; }
  alert('Order placed! Thank you for shopping with StyleHub 🎉');
  cartItems = [];
  cartCount = 0;
  document.getElementById('cartCount').textContent = 0;
  closeCart();
}

// ---- Filter Products ----
function filterProducts(type, clickedBtn) {
  if (clickedBtn) {
    var btns = document.querySelectorAll('.filter-bar button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.remove('active');
    }
    clickedBtn.classList.add('active');
  }

  var cards = document.querySelectorAll('.product-card');
  for (var i = 0; i < cards.length; i++) {
    var cat  = cards[i].getAttribute('data-cat');
    var kind = cards[i].getAttribute('data-type');
    if (type === 'all' || cat === type || kind === type) {
      cards[i].style.display = 'block';
    } else {
      cards[i].style.display = 'none';
    }
  }

  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// ---- Smooth Scroll helper ----
function scrollTo(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// ---- Newsletter ----
function subscribe() {
  var email = document.getElementById('emailInput').value.trim();
  var msg   = document.getElementById('nl-message');

  if (!email) {
    msg.style.color = '#C0392B';
    msg.textContent = 'Please enter your email address.';
    return;
  }
  if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
    msg.style.color = '#C0392B';
    msg.textContent = 'Please enter a valid email address.';
    return;
  }
  msg.style.color = '#B5895A';
  msg.textContent = 'You\'re in! Welcome to the inner circle.';
  document.getElementById('emailInput').value = '';
  setTimeout(function() { msg.textContent = ''; }, 5000);
}

// ---- Toast ----
function showToast() {
  var t = document.getElementById('toast');
  t.style.display = 'block';
  setTimeout(function() { t.style.display = 'none'; }, 2500);
}
