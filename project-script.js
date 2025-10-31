// Project Page Scripts
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for back button
    const backLink = document.querySelector('.back-link');
    if (backLink) {
        backLink.addEventListener('click', (e) => {
            e.preventDefault();
            window.close();
        });
    }
    
    // Floating button animation
    const floatingBtn = document.querySelector('.floating-visit-btn');
    if (floatingBtn) {
        // Add floating animation
        setInterval(() => {
            floatingBtn.style.transform = 'translateY(-5px)';
            setTimeout(() => {
                floatingBtn.style.transform = 'translateY(0)';
            }, 1000);
        }, 3000);
    }
    
    // Screenshot hover effects and zoom functionality
    const screenshots = document.querySelectorAll('.screenshot-item');
    screenshots.forEach(screenshot => {
        const img = screenshot.querySelector('img');
        
        // Hover effects
        screenshot.addEventListener('mouseenter', () => {
            screenshot.style.transform = 'translateY(-10px)';
        });
        
        screenshot.addEventListener('mouseleave', () => {
            screenshot.style.transform = 'translateY(0)';
        });
        
        // Click to zoom functionality
        img.addEventListener('click', () => {
            // ایجاد modal برای زوم عکس
            createImageModal(img.src, img.alt);
        });
    });
    
    // Feature items animation
    const featureItems = document.querySelectorAll('.feature-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    featureItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
});

// تابع ایجاد modal برای زوم عکس‌ها
function createImageModal(src, alt) {
    // حذف modal قبلی اگر وجود دارد
    const existingModal = document.getElementById('image-zoom-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // ایجاد modal جدید
    const modal = document.createElement('div');
    modal.id = 'image-zoom-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        backdrop-filter: blur(10px);
    `;
    
    // ایجاد عکس بزرگ
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.style.cssText = `
        max-width: 95%;
        max-height: 95%;
        object-fit: contain;
        border-radius: 15px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        transition: transform 0.3s ease;
    `;
    
    // ایجاد دکمه بستن
    const closeBtn = document.createElement('div');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        color: white;
        font-size: 30px;
        cursor: pointer;
        background: rgba(0, 0, 0, 0.5);
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
    `;
    
    // اضافه کردن رویدادها
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target === closeBtn) {
            modal.remove();
        }
    });
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.background = 'rgba(255, 255, 255, 0.2)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.background = 'rgba(0, 0, 0, 0.5)';
    });
    
    // اضافه کردن عناصر به modal
    modal.appendChild(img);
    modal.appendChild(closeBtn);
    document.body.appendChild(modal);
    
    // انیمیشن ورود
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.style.transition = 'opacity 0.3s ease';
    }, 10);
    
    // اضافه کردن کلید ESC برای بستن
    const handleKeyPress = (e) => {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', handleKeyPress);
        }
    };
    
    document.addEventListener('keydown', handleKeyPress);
}