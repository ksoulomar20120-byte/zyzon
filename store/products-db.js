// نظام قاعدة بيانات المنتجات مع دعم الصور
class ProductsDB {
    constructor() {
        this.storageKey = 'alsowq_products';
        this.products = this.loadFromStorage();
        this.initializeDefaultProducts();
    }

    // تحميل المنتجات من التخزين المحلي
    loadFromStorage() {
        try {
            const saved = localStorage.getItem(this.storageKey);
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('خطأ في تحميل المنتجات:', error);
            return [];
        }
    }

    // حفظ المنتجات في التخزين المحلي
    saveToStorage() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.products));
            return true;
        } catch (error) {
            console.error('خطأ في حفظ المنتجات:', error);
            return false;
        }
    }

    // تهيئة منتجات افتراضية إذا لم توجد
    initializeDefaultProducts() {
        if (this.products.length === 0) {
            this.products = [
                {
                    id: 1,
                    name: "لابتوب ديل كور i7",
                    description: "لابتوب ديل بحالة ممتازة، معالج كور i7، رام 16 جيجا، هارد 512 SSD، شاشة 15.6 بوصة",
                    price: 8500,
                    originalPrice: 12000,
                    category: "electronics",
                    condition: "ممتازة",
                    conditionRating: 5,
                    images: [
                        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iIzJlY2M3MSIvPjx0ZXh0IHg9IjI1MCIgeT0iMjUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDgiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Yp9mE2YHYqjwvdGV4dD48L3N2Zz4="
                    ],
                    location: "أسيوط - حي غرب",
                    seller: "محمود أحمد",
                    phone: "01012345678",
                    date: "2024-03-15",
                    stock: 1,
                    available: true,
                    rating: 4.8,
                    delivery: true,
                    deliveryCost: 0,
                    tags: ["جديد", "عالي الجودة"],
                    views: 152,
                    sales: 3
                },
                {
                    id: 2,
                    name: "آيفون 12 برو ماكس",
                    description: "آيفون 12 برو ماكس 256 جيجا، الشاشة سليمة، البطارية 87%، مع علبته الأصلية",
                    price: 14500,
                    originalPrice: 20000,
                    category: "electronics",
                    condition: "جيدة جداً",
                    conditionRating: 4,
                    images: [
                        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iIzM0OThkYiIvPjx0ZXh0IHg9IjI1MCIgeT0iMjUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDgiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Yp9mE2YHYqjwvdGV4dD48L3N2Zz4="
                    ],
                    location: "أسيوط - وسط البلد",
                    seller: "أحمد سعيد",
                    phone: "01087654321",
                    date: "2024-03-14",
                    stock: 1,
                    available: true,
                    rating: 4.5,
                    delivery: true,
                    deliveryCost: 0,
                    tags: ["صفقة"],
                    views: 98,
                    sales: 1
                },
                {
                    id: 3,
                    name: "جاكيت جلد طبيعي رجالي",
                    description: "جاكيت جلد طبيعي مقاس L، لون أسود، استخدم مرتين فقط، بدون أي عيوب",
                    price: 750,
                    originalPrice: 1500,
                    category: "clothing",
                    condition: "جديدة",
                    conditionRating: 5,
                    images: [
                        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iI2YzOWMxMiIvPjx0ZXh0IHg9IjI1MCIgeT0iMjUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDgiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Yp9mE2YHYqjwvdGV4dD48L3N2Zz4="
                    ],
                    location: "أسيوط - المنشية",
                    seller: "كريم محمد",
                    phone: "01055556666",
                    date: "2024-03-15",
                    stock: 1,
                    available: true,
                    rating: 4.7,
                    delivery: true,
                    deliveryCost: 0,
                    tags: ["جديد"],
                    views: 76,
                    sales: 0
                },
                {
                    id: 4,
                    name: "طقم أثاث غرفة نوم",
                    description: "طقم غرفة نوم كامل (سرير، دولاب، كومودينو) خشب زان، بحالة جيدة، يحتاج لتنظيف بسيط",
                    price: 4500,
                    originalPrice: 7000,
                    category: "furniture",
                    condition: "جيدة",
                    conditionRating: 3,
                    images: [
                        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iIzlhNTliNiIvPjx0ZXh0IHg9IjI1MCIgeT0iMjUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDgiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Yp9mE2YHYqjwvdGV4dD48L3N2Zz4="
                    ],
                    location: "أسيوط - حي السلام",
                    seller: "عائلة محمد",
                    phone: "01277778888",
                    date: "2024-03-12",
                    stock: 1,
                    available: true,
                    rating: 4.0,
                    delivery: false,
                    deliveryCost: 0,
                    tags: ["صفقة"],
                    views: 45,
                    sales: 0
                },
                {
                    id: 5,
                    name: "غسالة أتوماتيك توشيبا",
                    description: "غسالة أتوماتيك 8 كيلو، تعمل بكفاءة، تحتاج لصيانة بسيطة، سعر مناسب جداً",
                    price: 2500,
                    originalPrice: 4000,
                    category: "appliances",
                    condition: "مقبولة",
                    conditionRating: 2,
                    images: [
                        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iI2U3NGMzYyIvPjx0ZXh0IHg9IjI1MCIgeT0iMjUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDgiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Yp9mE2YHYqjwvdGV4dD48L3N2Zz4="
                    ],
                    location: "أسيوط - حي غرب",
                    seller: "أم أحمد",
                    phone: "01099990000",
                    date: "2024-03-11",
                    stock: 1,
                    available: true,
                    rating: 3.5,
                    delivery: true,
                    deliveryCost: 100,
                    tags: ["خصم"],
                    views: 89,
                    sales: 1
                }
            ];
            this.saveToStorage();
        }
    }

    // جلب جميع المنتجات
    getAllProducts() {
        return this.products;
    }

    // جلب المنتجات المتاحة فقط
    getAvailableProducts() {
        return this.products.filter(product => product.available && product.stock > 0);
    }

    // جلب منتج بواسطة ID
    getProductById(id) {
        return this.products.find(product => product.id === id);
    }

    // جلب المنتجات حسب التصنيف
    getProductsByCategory(category) {
        return this.products.filter(product => 
            product.category === category && product.available && product.stock > 0
        );
    }

    // جلب المنتجات حسب حالة المنتج
    getProductsByCondition(condition) {
        return this.products.filter(product => 
            product.condition === condition && product.available && product.stock > 0
        );
    }

    // البحث في المنتجات
    searchProducts(query) {
        const searchTerm = query.toLowerCase();
        return this.products.filter(product => 
            product.available && 
            product.stock > 0 && 
            (
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm) ||
                product.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
                product.category.toLowerCase().includes(searchTerm)
            )
        );
    }

    // جلب المنتجات الأكثر مشاهدة
    getMostViewedProducts(limit = 10) {
        return [...this.products]
            .sort((a, b) => (b.views || 0) - (a.views || 0))
            .slice(0, limit)
            .filter(p => p.available && p.stock > 0);
    }

    // جلب المنتجات الأكثر مبيعاً
    getBestSellingProducts(limit = 10) {
        return [...this.products]
            .sort((a, b) => (b.sales || 0) - (a.sales || 0))
            .slice(0, limit)
            .filter(p => p.available && p.stock > 0);
    }

    // جلب المنتجات الجديدة
    getNewProducts(limit = 10) {
        return [...this.products]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, limit)
            .filter(p => p.available && p.stock > 0);
    }

    // جلب المنتجات ذات الخصم
    getDiscountedProducts() {
        return this.products.filter(product => 
            product.available && 
            product.stock > 0 && 
            product.originalPrice && 
            product.originalPrice > product.price
        );
    }

    // إضافة منتج جديد
    addProduct(productData) {
        // التحقق من البيانات المطلوبة
        const requiredFields = ['name', 'price', 'category', 'description', 'condition', 'location', 'seller'];
        for (const field of requiredFields) {
            if (!productData[field]) {
                throw new Error(`حقل ${field} مطلوب`);
            }
        }

        // توليد ID جديد
        const newId = this.products.length > 0 
            ? Math.max(...this.products.map(p => p.id)) + 1 
            : 1;

        // التحقق من وجود صور
        if (!productData.images || productData.images.length === 0) {
            // استخدام صورة افتراضية إذا لم توجد صور
            const defaultImages = [
                "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNTAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iIzJlY2M3MSIvPjx0ZXh0IHg9IjI1MCIgeT0iMjUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDgiIGZpbGw9IiNmZmYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Yp9mE2YHYqjwvdGV4dD48L3N2Zz4="
            ];
            productData.images = defaultImages;
        }

        // إنشاء المنتج الجديد
        const newProduct = {
            id: newId,
            name: productData.name,
            description: productData.description,
            price: parseInt(productData.price) || 0,
            originalPrice: parseInt(productData.originalPrice) || null,
            category: productData.category,
            condition: productData.condition,
            conditionRating: this.getConditionRating(productData.condition),
            images: productData.images, // حفظ الصور كـ Base64
            location: productData.location,
            seller: productData.seller,
            phone: productData.phone || '',
            date: new Date().toISOString().split('T')[0],
            stock: parseInt(productData.stock) || 1,
            available: true,
            rating: 4.0,
            delivery: productData.delivery !== false,
            deliveryCost: parseInt(productData.deliveryCost) || 0,
            tags: Array.isArray(productData.tags) ? productData.tags : 
                  (productData.tags ? productData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : []),
            views: 0,
            sales: 0
        };

        // إضافة المنتج للمصفوفة
        this.products.push(newProduct);
        
        // حفظ في التخزين المحلي
        this.saveToStorage();
        
        return newProduct;
    }

    // تحديث منتج موجود
    updateProduct(id, updatedData) {
        const index = this.products.findIndex(product => product.id === id);
        
        if (index === -1) {
            return false;
        }

        // حفظ البيانات القديمة
        const oldProduct = this.products[index];
        
        // تحديث البيانات مع الحفاظ على القيم القديمة إذا لم يتم توفير قيم جديدة
        const updatedProduct = {
            ...oldProduct,
            ...updatedData,
            id: oldProduct.id, // الحفاظ على الـ ID الأصلي
            date: oldProduct.date, // الحفاظ على تاريخ الإضافة الأصلي
            rating: oldProduct.rating, // الحفاظ على التقييم
            views: oldProduct.views, // الحفاظ على عدد المشاهدات
            sales: oldProduct.sales, // الحفاظ على عدد المبيعات
            conditionRating: this.getConditionRating(updatedData.condition || oldProduct.condition)
        };

        // تحديث الصور إذا تم توفير صور جديدة
        if (updatedData.images && updatedData.images.length > 0) {
            updatedProduct.images = updatedData.images;
        }

        // تحديث التصنيف إذا تم توفيره
        if (updatedData.category) {
            updatedProduct.category = updatedData.category;
        }

        // تحديث حالة المنتج
        if (updatedData.stock !== undefined) {
            updatedProduct.stock = parseInt(updatedData.stock) || 0;
            updatedProduct.available = updatedProduct.stock > 0;
        }

        // تحديث السعر
        if (updatedData.price !== undefined) {
            updatedProduct.price = parseInt(updatedData.price) || 0;
        }

        if (updatedData.originalPrice !== undefined) {
            updatedProduct.originalPrice = parseInt(updatedData.originalPrice) || null;
        }

        // تحديث البائع وبيانات الاتصال
        if (updatedData.seller) {
            updatedProduct.seller = updatedData.seller;
        }

        if (updatedData.phone !== undefined) {
            updatedProduct.phone = updatedData.phone;
        }

        if (updatedData.location) {
            updatedProduct.location = updatedData.location;
        }

        // تحديث التوصيل
        if (updatedData.delivery !== undefined) {
            updatedProduct.delivery = updatedData.delivery;
        }

        if (updatedData.deliveryCost !== undefined) {
            updatedProduct.deliveryCost = parseInt(updatedData.deliveryCost) || 0;
        }

        // تحديث الكلمات الدلالية
        if (updatedData.tags !== undefined) {
            if (Array.isArray(updatedData.tags)) {
                updatedProduct.tags = updatedData.tags;
            } else if (typeof updatedData.tags === 'string') {
                updatedProduct.tags = updatedData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
            }
        }

        // استبدال المنتج القديم بالمنتج المحدث
        this.products[index] = updatedProduct;
        
        // حفظ التغييرات
        this.saveToStorage();
        
        return true;
    }

    // حذف منتج
    deleteProduct(id) {
        const initialLength = this.products.length;
        this.products = this.products.filter(product => product.id !== id);
        
        if (this.products.length < initialLength) {
            this.saveToStorage();
            return true;
        }
        
        return false;
    }

    // تحديث المخزون بعد عملية بيع
    updateStock(productId, quantity) {
        const product = this.getProductById(productId);
        
        if (!product) {
            return false;
        }

        if (product.stock < quantity) {
            return false;
        }

        product.stock -= quantity;
        product.sales = (product.sales || 0) + quantity;
        
        if (product.stock <= 0) {
            product.available = false;
        }

        this.saveToStorage();
        return true;
    }

    // زيادة عدد المشاهدات للمنتج
    incrementViews(productId) {
        const product = this.getProductById(productId);
        
        if (product) {
            product.views = (product.views || 0) + 1;
            this.saveToStorage();
        }
    }

    // تحديث تقييم المنتج
    updateRating(productId, newRating) {
        const product = this.getProductById(productId);
        
        if (product) {
            // حساب التقييم المتوسط
            const currentRating = product.rating || 4.0;
            const totalRatings = product.totalRatings || 1;
            const newAverage = ((currentRating * totalRatings) + newRating) / (totalRatings + 1);
            
            product.rating = parseFloat(newAverage.toFixed(1));
            product.totalRatings = (product.totalRatings || 1) + 1;
            
            this.saveToStorage();
            return product.rating;
        }
        
        return null;
    }

    // الحصول على تقييم الحالة
    getConditionRating(condition) {
        const ratings = {
            'جديدة': 5,
            'ممتازة': 5,
            'جيدة جداً': 4,
            'جيدة': 3,
            'مقبولة': 2,
            'ضعيفة': 1
        };
        
        return ratings[condition] || 3;
    }

    // الحصول على فئات المنتجات
    getCategories() {
        const categories = [
            { id: 'electronics', name: 'إلكترونيات', icon: 'fas fa-laptop', count: 0 },
            { id: 'clothing', name: 'ملابس', icon: 'fas fa-tshirt', count: 0 },
            { id: 'furniture', name: 'أثاث', icon: 'fas fa-couch', count: 0 },
            { id: 'books', name: 'كتب', icon: 'fas fa-book', count: 0 },
            { id: 'appliances', name: 'أجهزة منزلية', icon: 'fas fa-blender', count: 0 },
            { id: 'sports', name: 'رياضة', icon: 'fas fa-basketball-ball', count: 0 },
            { id: 'toys', name: 'ألعاب', icon: 'fas fa-gamepad', count: 0 },
            { id: 'cars', name: 'سيارات ودراجات', icon: 'fas fa-car', count: 0 }
        ];

        // حساب عدد المنتجات في كل فئة
        categories.forEach(category => {
            category.count = this.products.filter(p => 
                p.category === category.id && p.available && p.stock > 0
            ).length;
        });

        return categories;
    }

    // الحصول على إحصائيات المنتجات
    getStatistics() {
        const totalProducts = this.products.length;
        const availableProducts = this.products.filter(p => p.available && p.stock > 0).length;
        const lowStockProducts = this.products.filter(p => p.stock > 0 && p.stock < 5).length;
        const outOfStockProducts = this.products.filter(p => p.stock <= 0).length;
        const totalViews = this.products.reduce((sum, p) => sum + (p.views || 0), 0);
        const totalSales = this.products.reduce((sum, p) => sum + (p.sales || 0), 0);
        
        // حساب القيمة الإجمالية للمخزون
        const totalInventoryValue = this.products.reduce((sum, p) => 
            sum + (p.price * p.stock), 0
        );

        return {
            totalProducts,
            availableProducts,
            lowStockProducts,
            outOfStockProducts,
            totalViews,
            totalSales,
            totalInventoryValue
        };
    }

    // تصدير المنتجات كملف JSON
    exportProducts() {
        return JSON.stringify(this.products, null, 2);
    }

    // استيراد المنتجات من ملف JSON
    importProducts(jsonData) {
        try {
            const importedProducts = JSON.parse(jsonData);
            
            // التحقق من صحة البيانات
            if (!Array.isArray(importedProducts)) {
                throw new Error('بيانات غير صالحة');
            }

            // استبدال المنتجات الحالية
            this.products = importedProducts;
            this.saveToStorage();
            
            return true;
        } catch (error) {
            console.error('خطأ في استيراد المنتجات:', error);
            return false;
        }
    }

    // إنشاء نسخة احتياطية
    createBackup() {
        const backup = {
            products: this.products,
            backupDate: new Date().toISOString(),
            version: '1.0'
        };
        
        return JSON.stringify(backup, null, 2);
    }

    // استعادة نسخة احتياطية
    restoreBackup(backupData) {
        try {
            const backup = JSON.parse(backupData);
            
            if (backup.products && Array.isArray(backup.products)) {
                this.products = backup.products;
                this.saveToStorage();
                return true;
            }
            
            return false;
        } catch (error) {
            console.error('خطأ في استعادة النسخة الاحتياطية:', error);
            return false;
        }
    }

    // الحصول على المنتجات المميزة
    getFeaturedProducts(limit = 8) {
        const featured = [];
        
        // المنتجات الجديدة
        const newProducts = this.getNewProducts(Math.ceil(limit / 3));
        featured.push(...newProducts);

        // المنتجات الأكثر مبيعاً
        const bestSelling = this.getBestSellingProducts(Math.ceil(limit / 3));
        featured.push(...bestSelling.filter(p => !featured.some(fp => fp.id === p.id)));

        // المنتجات المخفضة
        const discounted = this.getDiscountedProducts();
        const remainingSlots = limit - featured.length;
        if (remainingSlots > 0) {
            featured.push(...discounted.slice(0, remainingSlots).filter(p => !featured.some(fp => fp.id === p.id)));
        }

        // إرجاع المنتجات المميزة مع تقييد العدد
        return featured.slice(0, limit);
    }

    // التحقق من توفر المنتج
    checkProductAvailability(productId, quantity = 1) {
        const product = this.getProductById(productId);
        
        if (!product) {
            return { available: false, message: 'المنتج غير موجود' };
        }

        if (!product.available) {
            return { available: false, message: 'المنتج غير متوفر' };
        }

        if (product.stock < quantity) {
            return { 
                available: false, 
                message: `لا يتوفر سوى ${product.stock} قطعة من هذا المنتج` 
            };
        }

        return { available: true, product };
    }

    // دالة مساعدة لتحويل الصورة إلى Base64
    static convertImageToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    // دالة مساعدة لضغط الصورة
    static compressImage(base64Image, maxWidth = 800, quality = 0.8) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                // حساب الأبعاد الجديدة
                if (width > maxWidth) {
                    height = (height * maxWidth) / width;
                    width = maxWidth;
                }

                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // تحويل إلى JPG بجودة محددة
                const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
                resolve(compressedBase64);
            };
            img.src = base64Image;
        });
    }
}

// إنشاء كائن قاعدة بيانات المنتجات
const productsDB = new ProductsDB();

// دالات مساعدة للاستخدام العام
function getAllProducts() {
    return productsDB.getAllProducts();
}

function getAvailableProducts() {
    return productsDB.getAvailableProducts();
}

function getProductById(id) {
    return productsDB.getProductById(id);
}

function getProductsByCategory(category) {
    return productsDB.getProductsByCategory(category);
}

function searchProducts(query) {
    return productsDB.searchProducts(query);
}

function addProduct(productData) {
    return productsDB.addProduct(productData);
}

function updateProduct(id, updatedData) {
    return productsDB.updateProduct(id, updatedData);
}

function deleteProduct(id) {
    return productsDB.deleteProduct(id);
}

function updateStock(productId, quantity) {
    return productsDB.updateStock(productId, quantity);
}

function getCategories() {
    return productsDB.getCategories();
}

function getFeaturedProducts(limit = 8) {
    return productsDB.getFeaturedProducts(limit);
}

// تصدير الكائن والدوال للاستخدام في الملفات الأخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        productsDB,
        getAllProducts,
        getAvailableProducts,
        getProductById,
        getProductsByCategory,
        searchProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        updateStock,
        getCategories,
        getFeaturedProducts
    };
}