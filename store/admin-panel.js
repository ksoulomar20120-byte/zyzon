// نظام رفع الصور للمنتجات
class ImageUploadSystem {
    constructor() {
        this.maxFiles = 5;
        this.maxSize = 5 * 1024 * 1024; // 5MB لكل صورة
        this.allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        this.uploadedImages = [];
    }
    
    // تهيئة نظام رفع الصور
    initialize() {
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('imageUpload');
        
        if (!uploadArea || !fileInput) return;
        
        // حدث النقر على منطقة الرفع
        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });
        
        // حدث سحب وإفلات الملفات
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            
            const files = e.dataTransfer.files;
            this.handleFiles(files);
        });
        
        // حدث اختيار الملفات
        fileInput.addEventListener('change', (e) => {
            const files = e.target.files;
            this.handleFiles(files);
        });
    }
    
    // معالجة الملفات المرفوعة
    handleFiles(files) {
        for (let file of files) {
            // التحقق من عدد الملفات
            if (this.uploadedImages.length >= this.maxFiles) {
                this.showMessage('تم الوصول للحد الأقصى للصور (5 صور)', 'error');
                break;
            }
            
            // التحقق من نوع الملف
            if (!this.allowedTypes.includes(file.type)) {
                this.showMessage(`نوع الملف ${file.name} غير مدعوم`, 'error');
                continue;
            }
            
            // التحقق من حجم الملف
            if (file.size > this.maxSize) {
                this.showMessage(`حجم الملف ${file.name} أكبر من 5MB`, 'error');
                continue;
            }
            
            // تحويل الصورة إلى Base64
            this.convertToBase64(file);
        }
        
        // إعادة تعيين حقل الاختيار
        document.getElementById('imageUpload').value = '';
    }
    
    // تحويل الصورة إلى Base64
    convertToBase64(file) {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            const imageData = e.target.result;
            this.addImageToPreview(file.name, imageData);
            this.uploadedImages.push({
                name: file.name,
                data: imageData,
                size: file.size,
                type: file.type
            });
        };
        
        reader.onerror = () => {
            this.showMessage('خطأ في قراءة الملف', 'error');
        };
        
        reader.readAsDataURL(file);
    }
    
    // إضافة الصورة للمعاينة
    addImageToPreview(filename, imageData) {
        const preview = document.getElementById('imagePreview');
        
        const imageItem = document.createElement('div');
        imageItem.className = 'preview-item';
        imageItem.innerHTML = `
            <img src="${imageData}" alt="${filename}" onerror="this.src='https://via.placeholder.com/150'">
            <div class="preview-actions">
                <span class="filename">${filename}</span>
                <button class="remove-image" onclick="imageUploadSystem.removeImage(this)">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        preview.appendChild(imageItem);
        
        // إظهار المعاينة إذا كانت مخفية
        preview.style.display = 'grid';
    }
    
    // حذف صورة من المعاينة
    removeImage(button) {
        const imageItem = button.closest('.preview-item');
        const img = imageItem.querySelector('img');
        const src = img.src;
        
        // إزالة الصورة من المصفوفة
        this.uploadedImages = this.uploadedImages.filter(img => img.data !== src);
        
        // حذف العنصر من المعاينة
        imageItem.remove();
        
        // إخفاء منطقة المعاينة إذا لم توجد صور
        const preview = document.getElementById('imagePreview');
        if (preview.children.length === 0) {
            preview.style.display = 'none';
        }
    }
    
    // الحصول على الصور المرفوعة
    getUploadedImages() {
        return this.uploadedImages.map(img => img.data);
    }
    
    // مسح جميع الصور
    clearAllImages() {
        this.uploadedImages = [];
        const preview = document.getElementById('imagePreview');
        preview.innerHTML = '';
        preview.style.display = 'none';
    }
    
    // تحميل صورة من رابط
    loadImageFromURL(url) {
        return new Promise((resolve, reject) => {
            // إذا كان الرابط يحتوي على بيانات base64
            if (url.startsWith('data:image')) {
                this.addImageToPreview('image.jpg', url);
                this.uploadedImages.push({
                    name: 'image.jpg',
                    data: url,
                    size: 0,
                    type: 'image/jpeg'
                });
                resolve(url);
                return;
            }
            
            // إذا كان رابط HTTP
            const img = new Image();
            img.crossOrigin = 'Anonymous';
            
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                
                const imageData = canvas.toDataURL('image/jpeg', 0.8);
                this.addImageToPreview('image.jpg', imageData);
                this.uploadedImages.push({
                    name: 'image.jpg',
                    data: imageData,
                    size: 0,
                    type: 'image/jpeg'
                });
                
                resolve(imageData);
            };
            
            img.onerror = () => {
                reject('فشل تحميل الصورة من الرابط');
            };
            
            img.src = url;
        });
    }
    
    // عرض رسائل للمستخدم
    showMessage(message, type = 'info') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `upload-message ${type}`;
        messageDiv.innerHTML = `
            <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        const uploadArea = document.getElementById('uploadArea');
        uploadArea.parentNode.insertBefore(messageDiv, uploadArea.nextSibling);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// إنشاء كائن نظام رفع الصور
const imageUploadSystem = new ImageUploadSystem();

// تهيئة لوحة التحكم
document.addEventListener('DOMContentLoaded', function() {
    loadDashboard();
    loadOrders();
    loadProducts();
    loadCustomers();
    
    // إعداد البحث
    if (document.getElementById('searchOrders')) {
        document.getElementById('searchOrders').addEventListener('input', searchOrders);
    }
    
    if (document.getElementById('searchProducts')) {
        document.getElementById('searchProducts').addEventListener('input', searchProducts);
    }
    
    if (document.getElementById('searchCustomers')) {
        document.getElementById('searchCustomers').addEventListener('input', searchCustomers);
    }
    
    // إعداد نموذج المنتج
    if (document.getElementById('productForm')) {
        document.getElementById('productForm').addEventListener('submit', saveProduct);
    }
    
    // تهيئة نظام رفع الصور
    imageUploadSystem.initialize();
    
    // إعداد أحداث النماذج
    setupFormEvents();
});

// تهيئة أحداث النماذج
function setupFormEvents() {
    // عند فتح نموذج المنتج
    document.getElementById('productFormModal').addEventListener('click', function(e) {
        if (e.target === this || e.target.classList.contains('close-modal')) {
            imageUploadSystem.clearAllImages();
        }
    });
}

function showTab(tabName) {
    // إخفاء جميع المحتويات
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // إظهار المحتوى المطلوب
    document.getElementById(tabName + 'Tab').classList.add('active');
    
    // تحديث العنوان
    const titles = {
        'dashboard': 'لوحة التحكم',
        'orders': 'إدارة الطلبات',
        'products': 'إدارة المنتجات',
        'customers': 'إدارة العملاء',
        'reports': 'التقارير والإحصائيات'
    };
    
    const subtitles = {
        'dashboard': 'نظرة عامة على المتجر',
        'orders': 'إدارة طلبات العملاء',
        'products': 'إدارة منتجات المتجر',
        'customers': 'إدارة قاعدة عملاء المتجر',
        'reports': 'تقارير المبيعات والإحصائيات'
    };
    
    document.getElementById('pageTitle').textContent = titles[tabName];
    document.getElementById('pageSubtitle').textContent = subtitles[tabName];
    
    // تحديث القائمة الجانبية
    document.querySelectorAll('.admin-menu a').forEach(link => {
        link.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
}

function loadDashboard() {
    // إحصائيات
    const stats = ordersDB.getStatistics();
    const products = productsDB.getAllProducts();
    const availableProducts = products.filter(p => p.available).length;
    const lowStockProducts = products.filter(p => p.stock < 3).length;
    
    document.getElementById('statsCards').innerHTML = `
        <div class="stat-card">
            <div class="stat-icon" style="color: #3498db;">
                <i class="fas fa-shopping-cart"></i>
            </div>
            <div class="stat-number">${stats.totalOrders}</div>
            <div class="stat-label">إجمالي الطلبات</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon" style="color: #2ecc71;">
                <i class="fas fa-money-bill-wave"></i>
            </div>
            <div class="stat-number">${formatPrice(stats.totalRevenue)}</div>
            <div class="stat-label">إجمالي المبيعات</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon" style="color: #9b59b6;">
                <i class="fas fa-box"></i>
            </div>
            <div class="stat-number">${products.length}</div>
            <div class="stat-label">إجمالي المنتجات</div>
        </div>
        <div class="stat-card">
            <div class="stat-icon" style="color: #e74c3c;">
                <i class="fas fa-exclamation-triangle"></i>
            </div>
            <div class="stat-number">${lowStockProducts}</div>
            <div class="stat-label">منتجات قليلة المخزون</div>
        </div>
    `;
    
    // آخر الطلبات
    const recentOrders = ordersDB.getAllOrders().slice(-5).reverse();
    let ordersHTML = '';
    recentOrders.forEach(order => {
        ordersHTML += `
            <tr>
                <td>${order.id}</td>
                <td>${order.customer.firstName} ${order.customer.lastName}</td>
                <td>${formatPrice(order.totals.total)}</td>
                <td><span class="status-badge status-${order.status}">${getOrderStatusText(order.status)}</span></td>
                <td>${new Date(order.orderDate).toLocaleDateString('ar-EG')}</td>
                <td>
                    <button class="btn-admin btn-view" onclick="viewOrder('${order.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    document.getElementById('recentOrdersTable').querySelector('tbody').innerHTML = ordersHTML;
    
    // المنتجات الأكثر مبيعاً
    const topProducts = products.slice(0, 5);
    let productsHTML = '';
    topProducts.forEach(product => {
        productsHTML += `
            <tr>
                <td>${product.name}</td>
                <td>${formatPrice(product.price)}</td>
                <td>${product.stock}</td>
                <td>${Math.floor(Math.random() * 50)}</td>
                <td>${product.available ? '<span style="color: #2ecc71;">متوفر</span>' : '<span style="color: #e74c3c;">غير متوفر</span>'}</td>
                <td>
                    <button class="btn-admin btn-edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    document.getElementById('topProductsTable').querySelector('tbody').innerHTML = productsHTML;
}

function loadOrders() {
    const orders = ordersDB.getAllOrders();
    let ordersHTML = '';
    
    orders.forEach(order => {
        ordersHTML += `
            <tr data-status="${order.status}">
                <td>${order.id}</td>
                <td>${order.customer.firstName} ${order.customer.lastName}</td>
                <td>${order.customer.phone}</td>
                <td>${formatPrice(order.totals.total)}</td>
                <td>${getPaymentMethodText(order.paymentMethod)}</td>
                <td><span class="status-badge status-${order.status}">${getOrderStatusText(order.status)}</span></td>
                <td>${new Date(order.orderDate).toLocaleDateString('ar-EG')}</td>
                <td>
                    <button class="btn-admin btn-view" onclick="viewOrder('${order.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-admin btn-edit" onclick="editOrderStatus('${order.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    
    document.getElementById('ordersTable').querySelector('tbody').innerHTML = ordersHTML;
}

function loadProducts() {
    const products = productsDB.getAllProducts();
    let productsHTML = '';
    
    products.forEach(product => {
        productsHTML += `
            <tr>
                <td>
                    <img src="${product.images && product.images.length > 0 ? product.images[0] : 'https://via.placeholder.com/50'}" 
                         alt="${product.name}" 
                         style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;"
                         onerror="this.src='https://via.placeholder.com/50'">
                </td>
                <td>${product.name}</td>
                <td>${getCategoryText(product.category)}</td>
                <td>${formatPrice(product.price)}</td>
                <td>${product.stock}</td>
                <td>${product.available ? '<span style="color: #2ecc71;">متوفر</span>' : '<span style="color: #e74c3c;">غير متوفر</span>'}</td>
                <td>${product.date}</td>
                <td>
                    <button class="btn-admin btn-edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-admin btn-delete" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    
    document.getElementById('productsTable').querySelector('tbody').innerHTML = productsHTML;
}

function loadCustomers() {
    const orders = ordersDB.getAllOrders();
    const customersMap = new Map();
    
    orders.forEach(order => {
        const customerKey = order.customer.phone;
        if (!customersMap.has(customerKey)) {
            customersMap.set(customerKey, {
                name: `${order.customer.firstName} ${order.customer.lastName}`,
                phone: order.customer.phone,
                email: order.customer.email,
                orders: [],
                totalSpent: 0,
                lastOrder: order.orderDate
            });
        }
        
        const customer = customersMap.get(customerKey);
        customer.orders.push(order.id);
        customer.totalSpent += order.totals.total;
        if (new Date(order.orderDate) > new Date(customer.lastOrder)) {
            customer.lastOrder = order.orderDate;
        }
    });
    
    let customersHTML = '';
    customersMap.forEach(customer => {
        customersHTML += `
            <tr>
                <td>${customer.name}</td>
                <td>${customer.phone}</td>
                <td>${customer.email || 'غير متوفر'}</td>
                <td>${customer.orders.length}</td>
                <td>${formatPrice(customer.totalSpent)}</td>
                <td>${new Date(customer.lastOrder).toLocaleDateString('ar-EG')}</td>
                <td>
                    <button class="btn-admin btn-view" onclick="viewCustomerDetails('${customer.phone}')">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    
    document.getElementById('customersTable').querySelector('tbody').innerHTML = customersHTML;
}

function filterOrders(status) {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    const rows = document.querySelectorAll('#ordersTable tbody tr');
    rows.forEach(row => {
        if (status === 'all' || row.dataset.status === status) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function searchOrders() {
    const searchTerm = this.value.toLowerCase();
    const rows = document.querySelectorAll('#ordersTable tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

function searchProducts() {
    const searchTerm = this.value.toLowerCase();
    const rows = document.querySelectorAll('#productsTable tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

function searchCustomers() {
    const searchTerm = this.value.toLowerCase();
    const rows = document.querySelectorAll('#customersTable tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

// إظهار نموذج إضافة منتج
function showAddProductForm() {
    document.getElementById('modalTitle').textContent = 'إضافة منتج جديد';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    imageUploadSystem.clearAllImages();
    document.getElementById('productFormModal').classList.add('active');
}

// تحرير منتج موجود
function editProduct(productId) {
    const product = productsDB.getProductById(productId);
    if (!product) return;
    
    // مسح الصور السابقة
    imageUploadSystem.clearAllImages();
    
    // تحميل صور المنتج إن وجدت
    if (product.images && product.images.length > 0) {
        product.images.forEach((imgUrl, index) => {
            imageUploadSystem.loadImageFromURL(imgUrl)
                .catch(error => {
                    console.error('فشل تحميل الصورة:', error);
                });
        });
    }
    
    document.getElementById('modalTitle').textContent = 'تعديل المنتج';
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productStock').value = product.stock;
    document.getElementById('productDescription').value = product.description;
    document.getElementById('productCondition').value = product.condition;
    document.getElementById('productLocation').value = product.location;
    document.getElementById('sellerName').value = product.seller;
    document.getElementById('sellerPhone').value = product.phone || '';
    document.getElementById('productTags').value = product.tags ? product.tags.join(', ') : '';
    document.getElementById('productDelivery').checked = product.delivery !== false;
    
    document.getElementById('productFormModal').classList.add('active');
}

// حفظ المنتج (إضافة أو تعديل)
function saveProduct(e) {
    e.preventDefault();
    
    // الحصول على الصور المرفوعة
    const uploadedImages = imageUploadSystem.getUploadedImages();
    
    if (uploadedImages.length === 0) {
        alert('يرجى رفع صورة واحدة على الأقل للمنتج');
        return;
    }
    
    const productData = {
        name: document.getElementById('productName').value,
        price: parseInt(document.getElementById('productPrice').value),
        category: document.getElementById('productCategory').value,
        stock: parseInt(document.getElementById('productStock').value),
        description: document.getElementById('productDescription').value,
        condition: document.getElementById('productCondition').value,
        location: document.getElementById('productLocation').value,
        seller: document.getElementById('sellerName').value,
        phone: document.getElementById('sellerPhone').value,
        tags: document.getElementById('productTags').value.split(',').map(tag => tag.trim()).filter(tag => tag),
        delivery: document.getElementById('productDelivery').checked,
        images: uploadedImages, // استخدام الصور المرفوعة
        rating: 4.0,
        available: true,
        date: new Date().toISOString().split('T')[0]
    };
    
    const productId = document.getElementById('productId').value;
    
    if (productId) {
        // تحديث منتج موجود
        const success = productsDB.updateProduct(parseInt(productId), productData);
        if (success) {
            showNotification('تم تحديث المنتج بنجاح', 'success');
        } else {
            showNotification('فشل تحديث المنتج', 'error');
        }
    } else {
        // إضافة منتج جديد
        const newProduct = productsDB.addProduct(productData);
        showNotification(`تم إضافة المنتج "${newProduct.name}" بنجاح`, 'success');
    }
    
    closeProductForm();
    loadProducts();
    if (document.getElementById('productsTab').classList.contains('active')) {
        loadDashboard();
    }
}

function closeProductForm() {
    document.getElementById('productFormModal').classList.remove('active');
    imageUploadSystem.clearAllImages();
}

function deleteProduct(productId) {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
        const success = productsDB.deleteProduct(productId);
        if (success) {
            showNotification('تم حذف المنتج بنجاح', 'success');
            loadProducts();
            if (document.getElementById('productsTab').classList.contains('active')) {
                loadDashboard();
            }
        } else {
            showNotification('فشل حذف المنتج', 'error');
        }
    }
}

function viewOrder(orderId) {
    const order = ordersDB.getOrderById(orderId);
    if (!order) return;
    
    let itemsHTML = '';
    order.cart.forEach(item => {
        itemsHTML += `
            <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee;">
                <div>${item.name}</div>
                <div>${item.quantity} × ${formatPrice(item.price)} = ${formatPrice(item.total)}</div>
            </div>
        `;
    });
    
    document.getElementById('orderDetailsContent').innerHTML = `
        <div style="margin-bottom: 20px;">
            <h4>معلومات الطلب</h4>
            <p><strong>رقم الطلب:</strong> ${order.id}</p>
            <p><strong>التاريخ:</strong> ${new Date(order.orderDate).toLocaleDateString('ar-EG')}</p>
            <p><strong>الحالة:</strong> <span class="status-badge status-${order.status}">${getOrderStatusText(order.status)}</span></p>
        </div>
        
        <div style="margin-bottom: 20px;">
            <h4>معلومات العميل</h4>
            <p><strong>الاسم:</strong> ${order.customer.firstName} ${order.customer.lastName}</p>
            <p><strong>الهاتف:</strong> ${order.customer.phone}</p>
            <p><strong>البريد الإلكتروني:</strong> ${order.customer.email || 'غير متوفر'}</p>
            <p><strong>العنوان:</strong> ${order.customer.address}</p>
            <p><strong>ملاحظات:</strong> ${order.customer.notes || 'لا توجد'}</p>
        </div>
        
        <div style="margin-bottom: 20px;">
            <h4>تفاصيل المنتجات</h4>
            ${itemsHTML}
        </div>
        
        <div style="margin-bottom: 20px;">
            <h4>المبلغ الإجمالي</h4>
            <p><strong>مجموع المنتجات:</strong> ${formatPrice(order.totals.subtotal)}</p>
            <p><strong>التوصيل:</strong> ${formatPrice(order.totals.delivery)}</p>
            <p><strong>الإجمالي:</strong> <strong style="color: #2ecc71; font-size: 18px;">${formatPrice(order.totals.total)}</strong></p>
            <p><strong>طريقة الدفع:</strong> ${getPaymentMethodText(order.paymentMethod)}</p>
        </div>
        
        <div style="margin-top: 30px;">
            <h4>تغيير حالة الطلب</h4>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                <button class="btn-admin" onclick="updateOrder('${order.id}', 'processing')" ${order.status === 'processing' ? 'disabled' : ''}>
                    قيد التنفيذ
                </button>
                <button class="btn-admin" onclick="updateOrder('${order.id}', 'shipped')" ${order.status === 'shipped' ? 'disabled' : ''}>
                    تم الشحن
                </button>
                <button class="btn-admin" style="background: #2ecc71; color: white;" onclick="updateOrder('${order.id}', 'delivered')" ${order.status === 'delivered' ? 'disabled' : ''}>
                    تم التسليم
                </button>
                <button class="btn-admin" style="background: #e74c3c; color: white;" onclick="updateOrder('${order.id}', 'cancelled')" ${order.status === 'cancelled' ? 'disabled' : ''}>
                    إلغاء الطلب
                </button>
            </div>
        </div>
    `;
    
    document.getElementById('orderDetailsModal').classList.add('active');
}

function closeOrderDetails() {
    document.getElementById('orderDetailsModal').classList.remove('active');
}

function editOrderStatus(orderId) {
    viewOrder(orderId);
}

function updateOrder(orderId, newStatus) {
    if (confirm('هل أنت متأكد من تغيير حالة الطلب؟')) {
        ordersDB.updateOrderStatus(orderId, newStatus);
        closeOrderDetails();
        loadOrders();
        if (document.getElementById('dashboardTab').classList.contains('active')) {
            loadDashboard();
        }
    }
}

function viewCustomerDetails(phone) {
    alert('عرض تفاصيل العميل: ' + phone);
}

function generateReport() {
    const stats = ordersDB.getStatistics();
    const products = productsDB.getAllProducts();
    
    const report = `
        <h3>تقرير الأداء</h3>
        <div style="margin: 20px 0;">
            <p><strong>الفترة:</strong> ${new Date().toLocaleDateString('ar-EG')}</p>
            <p><strong>إجمالي الطلبات:</strong> ${stats.totalOrders}</p>
            <p><strong>إجمالي المبيعات:</strong> ${formatPrice(stats.totalRevenue)}</p>
            <p><strong>عدد المنتجات:</strong> ${products.length}</p>
            <p><strong>المنتجات المتاحة:</strong> ${products.filter(p => p.available).length}</p>
        </div>
        
        <button class="btn-admin btn-add" onclick="printReport()">
            <i class="fas fa-print"></i> طباعة التقرير
        </button>
    `;
    
    document.getElementById('reportsContent').innerHTML = report;
}

function printReport() {
    window.print();
}

function exportData() {
    const ordersData = ordersDB.exportOrders();
    const productsData = JSON.stringify(productsDB.getAllProducts(), null, 2);
    
    const data = {
        orders: JSON.parse(ordersData),
        products: JSON.parse(productsData),
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'alsowq-export-' + new Date().toISOString().split('T')[0] + '.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

function logout() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        window.location.href = 'index.html';
    }
}

// دوال مساعدة
function formatPrice(price) {
    return new Intl.NumberFormat('ar-EG').format(price) + ' ج.م';
}

function getOrderStatusText(status) {
    const statuses = {
        'pending': 'قيد الانتظار',
        'processing': 'قيد التنفيذ',
        'shipped': 'تم الشحن',
        'delivered': 'تم التسليم',
        'cancelled': 'ملغى'
    };
    return statuses[status] || status;
}

function getPaymentMethodText(method) {
    const methods = {
        'cash': 'نقداً عند الاستلام',
        'vodafone': 'فودافون كاش',
        'bank': 'تحويل بنكي'
    };
    return methods[method] || method;
}

function getCategoryText(category) {
    const categories = {
        'electronics': 'إلكترونيات',
        'clothing': 'ملابس',
        'furniture': 'أثاث',
        'books': 'كتب',
        'appliances': 'أجهزة منزلية'
    };
    return categories[category] || category;
}

// عرض إشعارات للمستخدم
function showNotification(message, type = 'success') {
    // إزالة أي إشعارات سابقة
    const existingNotification = document.querySelector('.admin-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // إنشاء إشعار جديد
    const notification = document.createElement('div');
    notification.className = `admin-notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // إضافة الإشعار للصفحة
    document.querySelector('.admin-content').appendChild(notification);
    
    // إظهار الإشعار
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // إخفاء الإشعار بعد 3 ثواني
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// إضافة CSS للإشعارات
const notificationCSS = `
.admin-notification {
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%) translateY(-100px);
    background: white;
    padding: 15px 25px;
    border-radius: 8px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    display: flex;
    align-items: center;
    gap: 15px;
    z-index: 9999;
    transition: transform 0.3s;
    min-width: 300px;
    max-width: 500px;
}

.admin-notification.show {
    transform: translateX(-50%) translateY(0);
}

.admin-notification i {
    font-size: 24px;
}

.notification-success {
    border-right: 4px solid #2ecc71;
    color: #27ae60;
}

.notification-success i {
    color: #2ecc71;
}

.notification-error {
    border-right: 4px solid #e74c3c;
    color: #c0392b;
}

.notification-error i {
    color: #e74c3c;
}

.notification-warning {
    border-right: 4px solid #f39c12;
    color: #d68910;
}

.notification-warning i {
    color: #f39c12;
}
`;

// إضافة CSS للإشعارات
const style = document.createElement('style');
style.textContent = notificationCSS;
document.head.appendChild(style);