// النظام الرئيسي للموقع
class MainSystem {
    constructor() {
        this.initializeSite();
        this.setupEventListeners();
        this.loadProducts();
    }
    
    // تهيئة الموقع
    initializeSite() {
        // تحديث عداد السلة
        if (typeof cartManager !== 'undefined') {
            cartManager.updateCartCount();
            cartManager.updateCartDisplay();
        }
        
        // إعداد القائمة المتنقلة
        this.setupMobileMenu();
        
        // إعداد السلة الجانبية
        this.setupCartSidebar();
    }
    
    // إعداد القائمة المتنقلة
    setupMobileMenu() {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        
        const navbar = document.querySelector('.navbar .container');
        if (navbar && window.innerWidth <= 768) {
            const navLinks = document.querySelector('.nav-links');
            if (navLinks) {
                menuToggle.addEventListener('click', () => {
                    navLinks.classList.toggle('show');
                });
                
                // إضافة زر القائمة
                navbar.appendChild(menuToggle);
            }
        }
    }
    
    // إعداد السلة الجانبية
    setupCartSidebar() {
        const cartIcon = document.querySelector('.cart-icon');
        const cartSidebar = document.getElementById('cartSidebar');
        const closeCart = document.querySelector('.close-cart');
        
        if (cartIcon && cartSidebar) {
            cartIcon.addEventListener('click', (e) => {
                e.preventDefault();
                cartSidebar.classList.add('show');
            });
            
            if (closeCart) {
                closeCart.addEventListener('click', () => {
                    cartSidebar.classList.remove('show');
                });
            }
            
            // إغلاق السلة بالنقر خارجها
            document.addEventListener('click', (e) => {
                if (!cartSidebar.contains(e.target) && !cartIcon.contains(e.target)) {
                    cartSidebar.classList.remove('show');
                }
            });
        }
    }
    
    // تحميل المنتجات في الصفحة الرئيسية
    loadProducts() {
        const productsContainer = document.getElementById('productsContainer');
        if (!productsContainer) return;
        
        const products = productsDB.getAvailableProducts();
        let productsHTML = '';
        
        products.forEach(product => {
            const discount = product.originalPrice ? 
                Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
            
            productsHTML += `
                <div class="product-card" data-category="${product.category}">
                    ${discount > 0 ? `<div class="discount-badge">${discount}%</div>` : ''}
                    
                    <div class="product-image">
                        <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
                    </div>
                    
                    <div class="product-info">
                        <span class="product-category">${this.getCategoryName(product.category)}</span>
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        
                        <div class="product-meta">
                            <span class="product-condition">
                                <i class="fas fa-star"></i> ${product.condition}
                            </span>
                            <span class="product-location">
                                <i class="fas fa-map-marker-alt"></i> ${product.location}
                            </span>
                        </div>
                        
                        <div class="product-footer">
                            <div class="product-price">
                                <span class="current-price">${this.formatPrice(product.price)}</span>
                                ${product.originalPrice ? 
                                    `<span class="original-price">${this.formatPrice(product.originalPrice)}</span>` : 
                                    ''}
                            </div>
                            
                            <button class="add-to-cart" onclick="mainSystem.addToCart(${product.id})">
                                <i class="fas fa-cart-plus"></i> أضف للسلة
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        productsContainer.innerHTML = productsHTML;
        
        // إعداد أزرار التصفية
        this.setupProductFilters();
    }
    
    // إعداد تصفية المنتجات
    setupProductFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // إزالة النشاط من جميع الأزرار
                filterBtns.forEach(b => b.classList.remove('active'));
                // إضافة النشاط للزر المحدد
                btn.classList.add('active');
                
                // تصفية المنتجات
                const filter = btn.dataset.filter;
                this.filterProducts(filter);
            });
        });
    }
    
    // تصفية المنتجات حسب التصنيف
    filterProducts(category) {
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    // إضافة منتج للسلة
    addToCart(productId) {
        const product = productsDB.getProductById(productId);
        if (product && cartManager) {
            cartManager.addToCart(product);
        }
    }
    
    // الحصول على اسم التصنيف
    getCategoryName(category) {
        const categories = {
            'electronics': 'إلكترونيات',
            'clothing': 'ملابس',
            'furniture': 'أثاث',
            'books': 'كتب',
            'appliances': 'أجهزة منزلية'
        };
        return categories[category] || category;
    }
    
    // تنسيق السعر
    formatPrice(price) {
        return new Intl.NumberFormat('ar-EG').format(price) + ' ج.م';
    }
    
    // إعداد جميع مستمعي الأحداث
    setupEventListeners() {
        // إغلاق السلة بالنقر على ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const cartSidebar = document.getElementById('cartSidebar');
                if (cartSidebar) {
                    cartSidebar.classList.remove('show');
                }
            }
        });
        
        // تحديث السلة عند تغيير حجم النافذة
        window.addEventListener('resize', () => {
            this.setupMobileMenu();
        });
        
        // منع إرسال النماذج الافتراضي
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                if (!form.checkValidity()) {
                    e.preventDefault();
                    this.showFormErrors(form);
                }
            });
        });
    }
    
    // عرض أخطاء النموذج
    showFormErrors(form) {
        const inputs = form.querySelectorAll('input, select, textarea');
        let hasErrors = false;
        
        inputs.forEach(input => {
            if (!input.checkValidity()) {
                input.classList.add('error');
                hasErrors = true;
            } else {
                input.classList.remove('error');
            }
        });
        
        if (hasErrors) {
            this.showNotification('يرجى ملء جميع الحقول المطلوبة بشكل صحيح', 'error');
        }
    }
    
    // عرض إشعار
    showNotification(message, type = 'success') {
        // إنشاء عنصر الإشعار
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        // إضافة الإشعار للصفحة
        document.body.appendChild(notification);
        
        // إظهار الإشعار
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // إخفاء الإشعار بعد 3 ثواني
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// إنشاء كائن النظام الرئيسي
const mainSystem = new MainSystem();