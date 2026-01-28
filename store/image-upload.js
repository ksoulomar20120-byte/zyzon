// ملف image-upload.js
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من وجود عناصر رفع الصور
    if (document.getElementById('uploadArea')) {
        initializeImageUpload();
    }
});

function initializeImageUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('imageUpload');
    const preview = document.getElementById('imagePreview');
    
    let uploadedImages = [];
    const maxFiles = 5;
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    
    // حدث النقر على منطقة الرفع
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    // حدث سحب وإفلات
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
        handleFiles(files);
    });
    
    // حدث اختيار الملفات
    fileInput.addEventListener('change', (e) => {
        const files = e.target.files;
        handleFiles(files);
    });
    
    function handleFiles(files) {
        for (let file of files) {
            if (uploadedImages.length >= maxFiles) {
                showMessage('تم الوصول للحد الأقصى للصور (5 صور)', 'error');
                break;
            }
            
            if (!allowedTypes.includes(file.type)) {
                showMessage(`نوع الملف ${file.name} غير مدعوم`, 'error');
                continue;
            }
            
            if (file.size > maxSize) {
                showMessage(`حجم الملف ${file.name} أكبر من 5MB`, 'error');
                continue;
            }
            
            convertToBase64(file);
        }
        
        fileInput.value = '';
    }
    
    function convertToBase64(file) {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            const imageData = e.target.result;
            addImageToPreview(file.name, imageData);
            uploadedImages.push({
                name: file.name,
                data: imageData,
                size: file.size,
                type: file.type
            });
            
            // حفظ الصور في حقل مخفي للنموذج
            updateHiddenImagesField();
        };
        
        reader.onerror = () => {
            showMessage('خطأ في قراءة الملف', 'error');
        };
        
        reader.readAsDataURL(file);
    }
    
    function addImageToPreview(filename, imageData) {
        const imageItem = document.createElement('div');
        imageItem.className = 'preview-item';
        imageItem.innerHTML = `
            <img src="${imageData}" alt="${filename}">
            <div class="preview-actions">
                <span class="filename">${filename}</span>
                <button class="remove-image" onclick="removeUploadedImage(this)">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        preview.appendChild(imageItem);
        preview.style.display = 'grid';
    }
    
    window.removeUploadedImage = function(button) {
        const imageItem = button.closest('.preview-item');
        const img = imageItem.querySelector('img');
        const src = img.src;
        
        uploadedImages = uploadedImages.filter(img => img.data !== src);
        imageItem.remove();
        
        if (preview.children.length === 0) {
            preview.style.display = 'none';
        }
        
        updateHiddenImagesField();
    }
    
    function updateHiddenImagesField() {
        // إنشاء حقل مخفي يحوي جميع الصور
        let hiddenField = document.getElementById('productImagesData');
        if (!hiddenField) {
            hiddenField = document.createElement('input');
            hiddenField.type = 'hidden';
            hiddenField.id = 'productImagesData';
            hiddenField.name = 'productImages';
            document.getElementById('productForm').appendChild(hiddenField);
        }
        
        hiddenField.value = JSON.stringify(uploadedImages.map(img => img.data));
    }
    
    function showMessage(message, type = 'info') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `upload-message ${type}`;
        messageDiv.innerHTML = `
            <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        uploadArea.parentNode.insertBefore(messageDiv, uploadArea.nextSibling);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
    
    // دالة لمسح جميع الصور
    window.clearAllImages = function() {
        uploadedImages = [];
        preview.innerHTML = '';
        preview.style.display = 'none';
        
        const hiddenField = document.getElementById('productImagesData');
        if (hiddenField) {
            hiddenField.value = '';
        }
    };
    
    // دالة للحصول على الصور المرفوعة
    window.getUploadedImages = function() {
        return uploadedImages.map(img => img.data);
    };
}