// Main Application Logic
document.addEventListener('DOMContentLoaded', () => {
    initializePage();
    initializeMobileMenu();
});

function initializePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        loadHomePage();
    } else if (currentPage === 'cart.html') {
        loadCartPage();
    } else if (currentPage === 'checkout.html') {
        loadCheckoutPage();
    } else if (currentPage === 'product-detail.html') {
        loadProductDetailPage();
    }
}

function initializeMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const nav = document.getElementById('mainNav');
    
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }
}

// Home Page
function loadHomePage() {
    loadLatestProducts();
    loadWomenProducts();
    loadMenProducts();
    loadBlogs();
}

function createProductCard(product) {
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart('${product.id}')">Add to Cart</button>
                    <a href="product-detail.html?id=${product.id}" class="btn btn-secondary">View Details</a>
                </div>
            </div>
        </div>
    `;
}

function loadLatestProducts() {
    const container = document.getElementById('latestProducts');
    if (!container) return;
    
    const latestProducts = products.slice(0, 4);
    container.innerHTML = latestProducts.map(createProductCard).join('');
}

function loadWomenProducts() {
    const container = document.getElementById('womenProducts');
    if (!container) return;
    
    const womenProducts = products.filter(p => p.category === 'women');
    container.innerHTML = womenProducts.map(createProductCard).join('');
}

function loadMenProducts() {
    const container = document.getElementById('menProducts');
    if (!container) return;
    
    const menProducts = products.filter(p => p.category === 'men');
    container.innerHTML = menProducts.map(createProductCard).join('');
}

function loadBlogs() {
    const container = document.getElementById('blogGrid');
    if (!container) return;
    
    container.innerHTML = blogs.map(blog => `
        <div class="blog-card">
            <img src="${blog.image}" alt="${blog.title}" class="blog-image">
            <div class="blog-content">
                <div class="blog-date">${blog.date}</div>
                <h3 class="blog-title">${blog.title}</h3>
                <p class="blog-excerpt">${blog.excerpt}</p>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cartManager.addToCart(product);
    }
}

// Cart Page
function loadCartPage() {
    renderCart();
}

function renderCart() {
    const cartItems = cartManager.getCart();
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSummaryContainer = document.getElementById('cartSummary');
    const emptyCartMessage = document.getElementById('emptyCart');

    if (cartItems.length === 0) {
        if (emptyCartMessage) emptyCartMessage.style.display = 'block';
        if (cartItemsContainer) cartItemsContainer.style.display = 'none';
        if (cartSummaryContainer) cartSummaryContainer.style.display = 'none';
        return;
    }

    if (emptyCartMessage) emptyCartMessage.style.display = 'none';
    if (cartItemsContainer) cartItemsContainer.style.display = 'flex';
    if (cartSummaryContainer) cartSummaryContainer.style.display = 'block';

    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = cartItems.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div>Size: ${item.size}</div>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', '${item.size}', ${item.quantity - 1})">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', '${item.size}', ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart('${item.id}', '${item.size}')">Remove</button>
                </div>
            </div>
        `).join('');
    }

    updateCartSummary();
}

function updateCartQuantity(productId, size, newQuantity) {
    if (newQuantity < 1) return;
    cartManager.updateQuantity(productId, size, newQuantity);
    renderCart();
}

function removeFromCart(productId, size) {
    cartManager.removeFromCart(productId, size);
    renderCart();
}

function updateCartSummary() {
    const subtotal = cartManager.getCartTotal();
    const shipping = subtotal > 50 ? 0 : 5.99;
    const total = subtotal + shipping;

    const summaryHTML = `
        <h3>Order Summary</h3>
        <div class="summary-row">
            <span>Subtotal:</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Shipping:</span>
            <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
        </div>
        <div class="summary-row summary-total">
            <span>Total:</span>
            <span>$${total.toFixed(2)}</span>
        </div>
        <a href="checkout.html" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Proceed to Checkout</a>
    `;

    const container = document.getElementById('cartSummary');
    if (container) {
        container.innerHTML = summaryHTML;
    }
}

// Checkout Page
function loadCheckoutPage() {
    const cartItems = cartManager.getCart();
    
    if (cartItems.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    renderOrderSummary();
    initializeCheckoutForm();
}

function renderOrderSummary() {
    const cartItems = cartManager.getCart();
    const subtotal = cartManager.getCartTotal();
    const shipping = subtotal > 50 ? 0 : 5.99;
    const total = subtotal + shipping;

    const orderItemsHTML = cartItems.map(item => `
        <div class="order-item">
            <span>${item.name} (${item.size}) x ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    const summaryHTML = `
        <h3>Order Summary</h3>
        <div class="order-items">
            ${orderItemsHTML}
        </div>
        <div class="summary-row">
            <span>Subtotal:</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Shipping:</span>
            <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
        </div>
        <div class="summary-row summary-total">
            <span>Total:</span>
            <span>$${total.toFixed(2)}</span>
        </div>
        <div style="margin-top: 1rem; padding: 1rem; background: #fef3c7; border-radius: 0.5rem; color: #92400e;">
            <strong>Payment Method:</strong> Cash on Delivery (COD)
        </div>
    `;

    const container = document.getElementById('orderSummary');
    if (container) {
        container.innerHTML = summaryHTML;
    }
}

function initializeCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        handleCheckout(new FormData(form));
    });
}

function handleCheckout(formData) {
    const orderData = {
        customer: {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone')
        },
        address: {
            street: formData.get('address'),
            city: formData.get('city'),
            state: formData.get('state'),
            zip: formData.get('zip')
        },
        items: cartManager.getCart(),
        total: cartManager.getCartTotal(),
        paymentMethod: 'Cash on Delivery',
        orderDate: new Date().toISOString()
    };

    // Save order to localStorage for demo
    const orders = JSON.parse(localStorage.getItem('styleLoopOrders') || '[]');
    orders.push(orderData);
    localStorage.setItem('styleLoopOrders', JSON.stringify(orders));

    // Clear cart
    cartManager.clearCart();

    // Show success and redirect
    alert('Order placed successfully! You will pay cash on delivery. We will contact you shortly to confirm your order.');
    window.location.href = 'index.html';
}

// Product Detail Page
function loadProductDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        window.location.href = 'index.html';
        return;
    }

    const product = products.find(p => p.id === productId);
    if (!product) {
        window.location.href = 'index.html';
        return;
    }

    renderProductDetail(product);
    initializeProductPage(product);
}

function renderProductDetail(product) {
    const container = document.getElementById('productDetail');
    if (!container) return;

    const sizesHTML = product.sizes.map((size, index) => `
        <button class="size-btn ${index === 0 ? 'active' : ''}" data-size="${size}">${size}</button>
    `).join('');

    container.innerHTML = `
        <div class="product-detail-grid">
            <div>
                <img src="${product.image}" alt="${product.name}" class="product-detail-image">
            </div>
            <div class="product-detail-info">
                <h1>${product.name}</h1>
                <div class="product-detail-price">$${product.price.toFixed(2)}</div>
                <p class="product-detail-description">${product.description}</p>
                
                <div class="size-selector">
                    <h3>Select Size</h3>
                    <div class="size-options">
                        ${sizesHTML}
                    </div>
                </div>
                
                <button class="btn btn-primary" id="addToCartBtn" style="width: 100%; padding: 1rem; font-size: 1.125rem;">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

function initializeProductPage(product) {
    let selectedSize = product.sizes[0];

    // Size selection
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            selectedSize = e.target.dataset.size;
        });
    });

    // Add to cart
    const addToCartBtn = document.getElementById('addToCartBtn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            cartManager.addToCart(product, selectedSize);
        });
    }
}
