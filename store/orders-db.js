// نظام إدارة الطلبات
class OrdersDB {
    constructor() {
        this.orders = this.loadOrders();
    }
    
    // تحميل الطلبات من التخزين المحلي
    loadOrders() {
        const savedOrders = localStorage.getItem('orders');
        return savedOrders ? JSON.parse(savedOrders) : [];
    }
    
    // حفظ الطلبات في التخزين المحلي
    saveOrders() {
        localStorage.setItem('orders', JSON.stringify(this.orders));
    }
    
    // إنشاء طلب جديد
    createOrder(orderData) {
        const orderId = this.generateOrderId();
        const now = new Date();
        
        const newOrder = {
            id: orderId,
            ...orderData,
            orderDate: now.toISOString(),
            status: 'pending', // pending, processing, shipped, delivered, cancelled
            trackingNumber: this.generateTrackingNumber(),
            estimatedDelivery: this.calculateDeliveryDate(),
            notes: []
        };
        
        this.orders.push(newOrder);
        this.saveOrders();
        return orderId;
    }
    
    // توليد رقم طلب فريد
    generateOrderId() {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);
        return `ASWQ-${timestamp}-${random}`;
    }
    
    // توليد رقم تتبع
    generateTrackingNumber() {
        return 'TRK-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    }
    
    // حساب تاريخ التوصيل المقدر
    calculateDeliveryDate() {
        const date = new Date();
        date.setDate(date.getDate() + 3); // 3 أيام
        return date.toISOString().split('T')[0];
    }
    
    // جلب جميع الطلبات
    getAllOrders() {
        return this.orders;
    }
    
    // جلب طلب بالرقم
    getOrderById(orderId) {
        return this.orders.find(order => order.id === orderId);
    }
    
    // تحديث حالة الطلب
    updateOrderStatus(orderId, newStatus) {
        const order = this.getOrderById(orderId);
        if (order) {
            order.status = newStatus;
            order.statusHistory = order.statusHistory || [];
            order.statusHistory.push({
                status: newStatus,
                date: new Date().toISOString()
            });
            this.saveOrders();
            return true;
        }
        return false;
    }
    
    // إضافة ملاحظة للطلب
    addOrderNote(orderId, note) {
        const order = this.getOrderById(orderId);
        if (order) {
            order.notes = order.notes || [];
            order.notes.push({
                note: note,
                date: new Date().toISOString(),
                author: 'admin'
            });
            this.saveOrders();
            return true;
        }
        return false;
    }
    
    // حذف طلب
    deleteOrder(orderId) {
        const index = this.orders.findIndex(order => order.id === orderId);
        if (index !== -1) {
            this.orders.splice(index, 1);
            this.saveOrders();
            return true;
        }
        return false;
    }
    
    // البحث في الطلبات
    searchOrders(query) {
        const searchTerm = query.toLowerCase();
        return this.orders.filter(order => 
            order.id.toLowerCase().includes(searchTerm) ||
            order.customer.phone.includes(searchTerm) ||
            (order.customer.firstName + ' ' + order.customer.lastName).toLowerCase().includes(searchTerm)
        );
    }
    
    // إحصائيات الطلبات
    getStatistics() {
        const totalOrders = this.orders.length;
        const pendingOrders = this.orders.filter(o => o.status === 'pending').length;
        const deliveredOrders = this.orders.filter(o => o.status === 'delivered').length;
        const totalRevenue = this.orders
            .filter(o => o.status === 'delivered')
            .reduce((sum, order) => sum + order.totals.total, 0);
        
        return {
            totalOrders,
            pendingOrders,
            deliveredOrders,
            totalRevenue
        };
    }
    
    // تصدير الطلبات كملف JSON
    exportOrders() {
        return JSON.stringify(this.orders, null, 2);
    }
    
    // استيراد الطلبات من ملف JSON
    importOrders(jsonData) {
        try {
            const importedOrders = JSON.parse(jsonData);
            this.orders = importedOrders;
            this.saveOrders();
            return true;
        } catch (error) {
            console.error('خطأ في استيراد الطلبات:', error);
            return false;
        }
    }
}

// إنشاء كائن قاعدة بيانات الطلبات
const ordersDB = new OrdersDB();