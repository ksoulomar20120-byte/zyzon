// نظام إدارة سلة المشتريات
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.updateCartCount();
    }

    // تحميل السلة من التخزين المحلي
    loadCart() {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    // حفظ السلة في التخزين المحلي
    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    // تحديث عداد السلة
    updateCartCount() {
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const cartCountElements = document.querySelectorAll('.cart-count');
        cartCountElements.forEach(element => {
            element.textContent = totalItems;
        });
        return totalItems;
    }

    // إضافة منتج للسلة
    addToCart(product, quantity = 1) {
        // التحقق من توفر المنتج
        const productData = productsDB.getProductById(product.id);
        
        if (!productData || !productData.available || productData.stock <= 0) {
            this.showNotification('هذا المنتج غير متوفر حالياً', 'error');
            return false;
        }

        // التحقق من الكمية المتاحة
        const existingItem = this.cart.find(item => item.id === product.id);
        const currentQuantity = existingItem ? existingItem.quantity : 0;
        
        if (currentQuantity + quantity > productData.stock) {
            this.showNotification(`لا يتوفر سوى ${productData.stock} قطعة من هذا المنتج`, 'error');
            return false;
        }

        // إضافة أو تحديث المنتج في السلة
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                quantity: quantity,
                delivery: product.delivery,
                deliveryCost: product.deliveryCost || 0
            });
        }

        this.saveCart();
        this.showNotification('تمت إضافة المنتج إلى السلة', 'success');
        this.updateCartDisplay();
        return true;
    }

    // إزالة منتج من السلة
    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.showNotification('تمت إزالة المنتج من السلة', 'info');
        this.updateCartDisplay();
    }

    // تحديث كمية منتج في السلة
    updateQuantity(productId, newQuantity) {
        const item = this.cart.find(item => item.id === productId);
        const productData = productsDB.getProductById(productId);
        
        if (!item || !productData) return false;
        
        if (newQuantity <= 0) {
            this.removeFromCart(productId);
            return true;
        }
        
        if (newQuantity > productData.stock) {
            this.showNotification(`لا يتوفر سوى ${productData.stock} قطعة من هذا المنتج`, 'error');
            return false;
        }
        
        item.quantity = newQuantity;
        this.saveCart();
        this.updateCartDisplay();
        return true;
    }

    // تفريغ السلة
    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartDisplay();
    }

    // حساب المجموع الكلي
    calculateTotal() {
        const subtotal = this.cart.reduce((sum, item) => 
            sum + (item.price * item.quantity), 0);
        
        const deliveryTotal = this.cart.reduce((sum, item) => 
            sum + (item.deliveryCost * item.quantity), 0);
        
        return {
            subtotal: subtotal,
            delivery: deliveryTotal,
            total: subtotal + deliveryTotal
        };
    }

    // عرض السلة في الواجهة
    updateCartDisplay() {
        const cartItemsElement = document.getElementById('cartItems');
        const cartTotalElement = document.querySelector('.total-price');
        
        if (!cartItemsElement) return;
        
        if (this.cart.length === 0) {
            cartItemsElement.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>سلة المشتريات فارغة</p>
                    <a href="#products" class="btn-outline">تصفح المنتجات</a>
                </div>
            `;
            if (cartTotalElement) cartTotalElement.textContent = '0 ج.م';
            return;
        }
        
        let itemsHTML = '';
        this.cart.forEach(item => {
            itemsHTML += `
                <div class="cart-item" data-id="${item.id}">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">${this.formatPrice(item.price)}</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn minus" onclick="cartManager.updateQuantity(${item.id}, ${item.quantity - 1})">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn plus" onclick="cartManager.updateQuantity(${item.id}, ${item.quantity + 1})">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                    <button class="remove-item" onclick="cartManager.removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        });
        
        cartItemsElement.innerHTML = itemsHTML;
        
        const totals = this.calculateTotal();
        if (cartTotalElement) {
            cartTotalElement.textContent = this.formatPrice(totals.total);
        }
    }

    // تنسيق السعر
    formatPrice(price) {
        return new Intl.NumberFormat('ar-EG').format(price) + ' ج.م';
    }

    // عرض الإشعارات
    showNotification(message, type = 'success') {
        const notification = document.getElementById('addToCartNotification');
        if (!notification) return;
        
        notification.className = `notification ${type}`;
        notification.querySelector('span').textContent = message;
        
        notification.classList.add('show');
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    // جلب بيانات السلة للطلب
    getCartForOrder() {
        return this.cart.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            total: item.price * item.quantity
        }));
    }

    // التحقق من توفر جميع منتجات السلة
    validateCartAvailability() {
        const unavailableItems = [];
        
        this.cart.forEach(item => {
            const product = productsDB.getProductById(item.id);
            if (!product || !product.available || product.stock < item.quantity) {
                unavailableItems.push({
                    product: item.name,
                    availableStock: product ? product.stock : 0
                });
            }
        });
        
        return {
            valid: unavailableItems.length === 0,
            unavailableItems: unavailableItems
        };
    }
}

// إنشاء كائن مدير السلة
const cartManager = new CartManager();