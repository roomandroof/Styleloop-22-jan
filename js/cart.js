// Cart Management
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.updateCartBadge();
    }

    loadCart() {
        const savedCart = localStorage.getItem('styleLoopCart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    saveCart() {
        localStorage.setItem('styleLoopCart', JSON.stringify(this.cart));
        this.updateCartBadge();
    }

    addToCart(product, size = 'M', quantity = 1) {
        const existingItem = this.cart.find(item => 
            item.id === product.id && item.size === size
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                size: size,
                quantity: quantity,
                category: product.category
            });
        }

        this.saveCart();
        this.showSuccessMessage('Product added to cart!');
        return true;
    }

    removeFromCart(productId, size) {
        this.cart = this.cart.filter(item => 
            !(item.id === productId && item.size === size)
        );
        this.saveCart();
    }

    updateQuantity(productId, size, quantity) {
        const item = this.cart.find(item => 
            item.id === productId && item.size === size
        );
        
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
        }
    }

    getCart() {
        return this.cart;
    }

    getCartCount() {
        return this.cart.reduce((total, item) => total + item.quantity, 0);
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => 
            total + (item.price * item.quantity), 0
        );
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
    }

    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        if (badge) {
            badge.textContent = this.getCartCount();
        }
    }

    showSuccessMessage(message) {
        // Create or get success message element
        let successMsg = document.querySelector('.success-message');
        if (!successMsg) {
            successMsg = document.createElement('div');
            successMsg.className = 'success-message';
            document.body.appendChild(successMsg);
        }

        successMsg.textContent = message;
        successMsg.classList.add('show');

        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 3000);
    }
}

// Initialize cart manager
const cartManager = new CartManager();
