// Typing Animation
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing animation when page loads
document.addEventListener('DOMContentLoaded', function() {
    const nameElement = document.getElementById('typing-name');
    if (nameElement) {
        const fullName = 'محمد علی نجفی';
        
        // Start typing animation after a short delay
        setTimeout(() => {
            typeWriter(nameElement, fullName, 150);
        }, 500);
    }
});

// Smooth scroll for CTA button
function initSmoothScroll() {
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}

// Scroll Animation
function handleScrollAnimation() {
    const elements = document.querySelectorAll('.fade-in');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate');
        }
    });
}

// Theme Toggle
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        const themeIcon = themeBtn.querySelector('.theme-icon');
        
        // Load saved theme
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(themeIcon, savedTheme);
        
        themeBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(themeIcon, newTheme);
        });
    }
}

function updateThemeIcon(icon, theme) {
    icon.textContent = theme === 'dark' ? '🌙' : '☀️';
}

// Project Navigation - اصلاح شده برای باز کردن صفحه جدید
function initProjectNavigation() {
    const projectCards = document.querySelectorAll('.project-card');
    
    const projectPages = {
        'dr-jam': 'dr-jam.html',
        'web-optima': 'web-optima.html',
        'skill-city': 'skill-city.html'
    };
    
    projectCards.forEach(card => {
        const viewBtn = card.querySelector('.view-project-btn');
        if (viewBtn) {
            viewBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const projectId = card.getAttribute('data-project');
                const projectPage = projectPages[projectId];
                
                if (projectPage) {
                    // باز کردن صفحه جدید
                    window.open(projectPage, '_blank');
                }
            });
        }
    });
}

// Gallery Modal
function initGalleryModal() {
    const modal = document.getElementById('gallery-modal');
    if (modal) {
        const modalImage = document.getElementById('modal-image');
        const modalCaption = document.getElementById('modal-caption');
        const closeBtn = modal.querySelector('.close');
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                const caption = item.querySelector('h4');
                
                modalImage.src = img.src;
                modalImage.alt = img.alt;
                modalCaption.textContent = caption.textContent;
                
                modal.style.display = 'block';
            });
        });
        
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
}

// View All Gallery Button
function initViewAllGallery() {
    const viewAllBtn = document.getElementById('view-all-gallery');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', () => {
            // اینجا می‌توانید به صفحه گالری کامل یا modal بزرگتر ارجاع دهید
            alert('این قابلیت در نسخه بعدی اضافه خواهد شد!');
        });
    }
}

// Contact Form
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            if (!data.name || !data.email || !data.subject || !data.message) {
                alert('لطفاً تمام فیلدها را پر کنید.');
                return;
            }
            
            // Simulate form submission
            const submitBtn = form.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'در حال ارسال...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('پیام شما با موفقیت ارسال شد!');
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
}

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    initSmoothScroll();
    initThemeToggle();
    initProjectNavigation();
    initGalleryModal();
    initViewAllGallery();
    initContactForm();
    
    // Initial scroll animation check
    handleScrollAnimation();
    
    // Add scroll listener
    window.addEventListener('scroll', handleScrollAnimation);
    
    // Progress bar animations
    const progressBars = document.querySelectorAll('.progress-fill');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 200);
            }
        });
    });
    
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
});