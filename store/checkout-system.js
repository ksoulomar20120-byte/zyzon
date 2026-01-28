// نظام إتمام عملية الشراء
class CheckoutSystem {
    constructor() {
        this.currentStep = 1;
        this.orderData = {};
    }
    
    // التحقق من صحة بيانات العميل
    validateCustomerInfo(data) {
        const errors = [];
        
        if (!data.firstName || data.firstName.trim().length < 2) {
            errors.push('الاسم الأول يجب أن يكون على الأقل حرفين');
        }
        
        if (!data.lastName || data.lastName.trim().length < 2) {
            errors.push('اسم العائلة يجب أن يكون على الأقل حرفين');
        }
        
        if (!data.phone || !this.isValidEgyptianPhone(data.phone)) {
            errors.push('رقم الهاتف غير صحيح. يجب أن يكون رقم هاتف مصري');
        }
        
        if (data.email && !this.isValidEmail(data.email)) {
            errors.push('البريد الإلكتروني غير صحيح');
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    }
    
    // التحقق من صحة عنوان التوصيل
    validateShippingInfo(data) {
        const errors = [];
        
        if (!data.address || data.address.trim().length < 10) {
            errors.push('يجب كتابة العنوان التفصيلي بشكل واضح');
        }
        
        if (!data.governorate) {
            errors.push('يجب اختيار المحافظة');
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    }
    
    // التحقق من رقم هاتف مصري
    isValidEgyptianPhone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        return cleaned.length === 11 && cleaned.startsWith('01');
    }
    
    // التحقق من صحة البريد الإلكتروني
    isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // إنشاء فاتورة الطلب
    generateInvoice(order) {
        const invoice = {
            invoiceNumber: order.id,
            date: new Date().toLocaleDateString('ar-EG'),
            customer: order.customer,
            items: order.cart,
            subtotal: order.totals.subtotal,
            delivery: order.totals.delivery,
            total: order.totals.total,
            paymentMethod: this.getPaymentMethodName(order.paymentMethod),
            status: 'غير مدفوع',
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('ar-EG')
        };
        
        return invoice;
    }
    
    // الحصول على اسم طريقة الدفع
    getPaymentMethodName(method) {
        const methods = {
            'cash': 'الدفع نقداً عند الاستلام',
            'vodafone': 'فودافون كاش',
            'bank': 'تحويل بنكي'
        };
        return methods[method] || method;
    }
    
    // طباعة الفاتورة
    printInvoice(invoice) {
        const printWindow = window.open('', '_blank');
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html dir="rtl" lang="ar">
            <head>
                <meta charset="UTF-8">
                <title>فاتورة طلب ${invoice.invoiceNumber}</title>
                <style>
                    body {
                        font-family: 'Arial', sans-serif;
                        line-height: 1.6;
                        color: #333;
                        max-width: 800px;
                        margin: 0 auto;
                        padding: 20px;
                    }
                    .header {
                        text-align: center;
                        margin-bottom: 30px;
                        border-bottom: 2px solid #2ecc71;
                        padding-bottom: 20px;
                    }
                    .header h1 {
                        color: #2c3e50;
                        margin: 0;
                    }
                    .invoice-details {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 20px;
                        margin-bottom: 30px;
                    }
                    .invoice-details div {
                        background: #f8f9fa;
                        padding: 15px;
                        border-radius: 5px;
                    }
                    .items-table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-bottom: 30px;
                    }
                    .items-table th,
                    .items-table td {
                        border: 1px solid #ddd;
                        padding: 10px;
                        text-align: center;
                    }
                    .items-table th {
                        background: #2c3e50;
                        color: white;
                    }
                    .totals {
                        text-align: left;
                        margin-left: auto;
                        width: 300px;
                        border: 1px solid #ddd;
                        padding: 20px;
                        border-radius: 5px;
                    }
                    .total-row {
                        display: flex;
                        justify-content: space-between;
                        margin-bottom: 10px;
                    }
                    .grand-total {
                        font-size: 18px;
                        font-weight: bold;
                        border-top: 2px solid #2c3e50;
                        padding-top: 10px;
                        margin-top: 10px;
                    }
                    .footer {
                        margin-top: 50px;
                        text-align: center;
                        color: #666;
                        font-size: 14px;
                    }
                    @media print {
                        .no-print {
                            display: none;
                        }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>فاتورة شراء</h1>
                    <p>متجر الأسوّق للأشياء المستعملة</p>
                    <p>أسيوط - مصر | هاتف: 01012345678</p>
                </div>
                
                <div class="invoice-details">
                    <div>
                        <h3>معلومات الفاتورة</h3>
                        <p><strong>رقم الفاتورة:</strong> ${invoice.invoiceNumber}</p>
                        <p><strong>التاريخ:</strong> ${invoice.date}</p>
                        <p><strong>تاريخ الاستحقاق:</strong> ${invoice.dueDate}</p>
                        <p><strong>الحالة:</strong> ${invoice.status}</p>
                    </div>
                    <div>
                        <h3>معلومات العميل</h3>
                        <p><strong>الاسم:</strong> ${invoice.customer.firstName} ${invoice.customer.lastName}</p>
                        <p><strong>الهاتف:</strong> ${invoice.customer.phone}</p>
                        <p><strong>البريد:</strong> ${invoice.customer.email || 'غير متوفر'}</p>
                        <p><strong>العنوان:</strong> ${invoice.customer.address}</p>
                    </div>
                </div>
                
                <table class="items-table">
                    <thead>
                        <tr>
                            <th>المنتج</th>
                            <th>الكمية</th>
                            <th>السعر</th>
                            <th>المجموع</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${invoice.items.map(item => `
                            <tr>
                                <td>${item.name}</td>
                                <td>${item.quantity}</td>
                                <td>${new Intl.NumberFormat('ar-EG').format(item.price)} ج.م</td>
                                <td>${new Intl.NumberFormat('ar-EG').format(item.total)} ج.م</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                
                <div class="totals">
                    <div class="total-row">
                        <span>مجموع المنتجات:</span>
                        <span>${new Intl.NumberFormat('ar-EG').format(invoice.subtotal)} ج.م</span>
                    </div>
                    <div class="total-row">
                        <span>تكلفة التوصيل:</span>
                        <span>${new Intl.NumberFormat('ar-EG').format(invoice.delivery)} ج.م</span>
                    </div>
                    <div class="total-row grand-total">
                        <span>الإجمالي:</span>
                        <span>${new Intl.NumberFormat('ar-EG').format(invoice.total)} ج.م</span>
                    </div>
                    <div class="total-row">
                        <span>طريقة الدفع:</span>
                        <span>${invoice.paymentMethod}</span>
                    </div>
                </div>
                
                <div class="footer">
                    <p>شكراً لشرائك من متجر الأسوّق</p>
                    <p>للاستفسارات: 01012345678 | خدمة العملاء متاحة يومياً من 9 صباحاً إلى 10 مساءً</p>
                    <p>جميع المنتجات مستعملة وبحالة جيدة - سياسة الإرجاع خلال 3 أيام</p>
                </div>
                
                <div class="no-print" style="margin-top: 30px; text-align: center;">
                    <button onclick="window.print()" style="background: #2ecc71; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">
                        طباعة الفاتورة
                    </button>
                    <button onclick="window.close()" style="background: #e74c3c; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-right: 10px;">
                        إغلاق النافذة
                    </button>
                </div>
            </body>
            </html>
        `);
        
        printWindow.document.close();
    }
    
    // إرسال تأكيد الطلب عبر WhatsApp
    sendWhatsAppConfirmation(order) {
        const phone = '201012345678'; // رقم الواتساب التجاري
        const message = `🎉 تم تأكيد طلب جديد من ${order.customer.firstName} ${order.customer.lastName}
        
        📦 رقم الطلب: ${order.id}
        💰 المبلغ: ${new Intl.NumberFormat('ar-EG').format(order.totals.total)} ج.م
        📞 الهاتف: ${order.customer.phone}
        📍 العنوان: ${order.customer.address}
        
        🚚 حالة الطلب: قيد المعالجة`;
        
        const encodedMessage = encodeURIComponent(message);
        const whatsappURL = `https://wa.me/${phone}?text=${encodedMessage}`;
        
        return whatsappURL;
    }
    
    // إرسال إشعار للبائع
    notifySeller(order, productId) {
        const product = productsDB.getProductById(productId);
        if (product && product.phone) {
            const message = `🔔 لديك طلب جديد على منتجك "${product.name}"
            
            المنتج: ${product.name}
            المشتري: ${order.customer.firstName} ${order.customer.lastName}
            الهاتف: ${order.customer.phone}
            الكمية: ${order.cart.find(item => item.id === productId)?.quantity || 1}
            
            يرجى التواصل مع المشتري لتحديد موعد التسليم.`;
            
            console.log('إشعار للبائع:', message);
            console.log('رقم البائع:', product.phone);
            
            // في التطبيق الحقيقي، يمكن إرسال رسالة SMS أو WhatsApp
            return true;
        }
        return false;
    }
}

// إنشاء كائن نظام إتمام الشراء
const checkoutSystem = new CheckoutSystem();