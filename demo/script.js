// منو汉堡导航
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

// افزودن به سبد خرید
const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const product = button.closest('.product-card');
        const productName = product.querySelector('h3').textContent;
        
        alert(`"${productName}" به سبد خرید اضافه شد!`);
        
        // می‌توانید اینجا منطق افزودن به سبد خرید واقعی را پیاده‌سازی کنید
    });
});

// اسلایدر محصولات (نمایش نمونه)
const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });
});

// فرم خبرنامه
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        
        if (emailInput.value) {
            alert(`ایمیل "${emailInput.value}" با موفقیت ثبت شد!`);
            emailInput.value = '';
        } else {
            alert('لطفا ایمیل خود را وارد کنید.');
        }
    });
}

// انیمیشن اسکرول
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.category-card, .product-card');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
});

// مقداردهی اولیه برای انیمیشن اسکرول
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.category-card, .product-card');
    
    elements.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // فراخوانی اسکرول برای عناصری که در viewport هستند
    window.dispatchEvent(new Event('scroll'));
});