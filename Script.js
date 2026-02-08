// DOM Elements
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileNav = document.getElementById('mobileNav');
const mobileNavClose = document.getElementById('mobileNavClose');
const quickViewModal = document.getElementById('quickViewModal');
const discountModal = document.getElementById('discountModal');
const mysteryBadge = document.querySelector('.mystery-badge');
const modalClose = document.getElementById('modalClose');
const discountModalClose = document.getElementById('discountModalClose');
const copyDiscountCodeBtn = document.getElementById('copyDiscountCode');
const quickViewButtons = document.querySelectorAll('.quick-view-btn');
const wishlistButtons = document.querySelectorAll('.wishlist-btn');
const mobileDropdowns = document.querySelectorAll('.mobile-dropdown');

// Initialize Swiper
const heroSwiper = new Swiper('.hero-swiper', {
    loop: true,
    speed: 1000,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    effect: 'fade',
    fadeEffect: {
        crossFade: true
    },
});

// Mobile Menu Toggle
mobileMenuToggle.addEventListener('click', () => {
    mobileNav.classList.add('active');
    document.body.style.overflow = 'hidden';
});

mobileNavClose.addEventListener('click', () => {
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
});

// Mobile Dropdowns
mobileDropdowns.forEach(dropdown => {
    const link = dropdown.querySelector('a');
    link.addEventListener('click', (e) => {
        e.preventDefault();
        dropdown.classList.toggle('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileNav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Mystery Discount Badge
mysteryBadge.addEventListener('click', () => {
    discountModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Copy Discount Code
copyDiscountCodeBtn.addEventListener('click', () => {
    const code = 'ECLAT25';
    navigator.clipboard.writeText(code).then(() => {
        const originalText = copyDiscountCodeBtn.textContent;
        copyDiscountCodeBtn.textContent = 'Copied!';
        copyDiscountCodeBtn.style.backgroundColor = '#4CAF50';
        
        setTimeout(() => {
            copyDiscountCodeBtn.textContent = originalText;
            copyDiscountCodeBtn.style.backgroundColor = '';
        }, 2000);
    });
});

// Modal Close Functions
modalClose.addEventListener('click', () => {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = '';
});

discountModalClose.addEventListener('click', () => {
    discountModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === quickViewModal) {
        quickViewModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    if (e.target === discountModal) {
        discountModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Quick View Functionality
quickViewButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const productCard = button.closest('.product-card');
        const productImage = productCard.querySelector('.product-image img').src;
        const productTitle = productCard.querySelector('.product-title').textContent;
        const productBrand = productCard.querySelector('.product-brand').textContent;
        const productPrice = productCard.querySelector('.current-price').textContent;
        const originalPrice = productCard.querySelector('.original-price')?.textContent || '';
        
        const modalBody = quickViewModal.querySelector('.modal-body');
        modalBody.innerHTML = `
            <div class="quick-view-content">
                <div class="quick-view-image">
                    <img src="${productImage}" alt="${productTitle}">
                </div>
                <div class="quick-view-details">
                    <h2>${productTitle}</h2>
                    <p class="brand">${productBrand}</p>
                    <div class="price">
                        <span class="current">${productPrice}</span>
                        ${originalPrice ? `<span class="original">${originalPrice}</span>` : ''}
                    </div>
                    <p class="description">This premium piece features high-quality materials and exceptional craftsmanship. Perfect for both casual and formal occasions.</p>
                    <div class="size-selector">
                        <h3>Size</h3>
                        <div class="sizes">
                            <button class="size-btn">XS</button>
                            <button class="size-btn active">S</button>
                            <button class="size-btn">M</button>
                            <button class="size-btn">L</button>
                            <button class="size-btn">XL</button>
                        </div>
                    </div>
                    <div class="color-selector">
                        <h3>Color</h3>
                        <div class="colors">
                            <div class="color-option active" style="background-color: #f8c8dc;"></div>
                            <div class="color-option" style="background-color: #ffffff;"></div>
                            <div class="color-option" style="background-color: #87ceeb;"></div>
                        </div>
                    </div>
                    <div class="quantity-selector">
                        <h3>Quantity</h3>
                        <div class="quantity-control">
                            <button class="qty-btn minus">-</button>
                            <input type="number" class="qty-input" value="1" min="1" max="10">
                            <button class="qty-btn plus">+</button>
                        </div>
                    </div>
                    <div class="actions">
                        <button class="add-to-cart-btn">Add to Cart</button>
                        <button class="wishlist-btn-quick">
                            <i class="far fa-heart"></i> Add to Wishlist
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        quickViewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Add event listeners to the dynamically created elements
        addQuickViewListeners();
    });
});

// Add event listeners for quick view modal elements
function addQuickViewListeners() {
    // Size selection
    const sizeButtons = document.querySelectorAll('.size-btn');
    sizeButtons.forEach(button => {
        button.addEventListener('click', () => {
            sizeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
    
    // Color selection
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            colorOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
        });
    });
    
    // Quantity control
    const minusBtn = document.querySelector('.qty-btn.minus');
    const plusBtn = document.querySelector('.qty-btn.plus');
    const qtyInput = document.querySelector('.qty-input');
    
    minusBtn.addEventListener('click', () => {
        let value = parseInt(qtyInput.value);
        if (value > 1) {
            qtyInput.value = value - 1;
        }
    });
    
    plusBtn.addEventListener('click', () => {
        let value = parseInt(qtyInput.value);
        if (value < 10) {
            qtyInput.value = value + 1;
        }
    });
    
    qtyInput.addEventListener('change', () => {
        let value = parseInt(qtyInput.value);
        if (value < 1) qtyInput.value = 1;
        if (value > 10) qtyInput.value = 10;
    });
    
    // Wishlist button in quick view
    const wishlistBtnQuick = document.querySelector('.wishlist-btn-quick');
    wishlistBtnQuick.addEventListener('click', () => {
        const icon = wishlistBtnQuick.querySelector('i');
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            wishlistBtnQuick.innerHTML = '<i class="fas fa-heart"></i> Added to Wishlist';
            wishlistBtnQuick.style.color = '#e74c3c';
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            wishlistBtnQuick.innerHTML = '<i class="far fa-heart"></i> Add to Wishlist';
            wishlistBtnQuick.style.color = '';
        }
    });
}

// Wishlist Functionality
wishlistButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const icon = button.querySelector('i');
        const wishlistCount = document.querySelector('.wishlist-count');
        
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            button.classList.add('active');
            
            // Update wishlist count
            let count = parseInt(wishlistCount.textContent);
            wishlistCount.textContent = count + 1;
            
            // Show notification
            showNotification('Added to wishlist!');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            button.classList.remove('active');
            
            // Update wishlist count
            let count = parseInt(wishlistCount.textContent);
            if (count > 0) {
                wishlistCount.textContent = count - 1;
            }
            
            // Show notification
            showNotification('Removed from wishlist!');
        }
    });
});

// Show notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--dark-pink);
        color: white;
        padding: 15px 25px;
        border-radius: var(--radius-md);
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 4000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Sale Timer Countdown
function updateSaleTimer() {
    const timerNumbers = document.querySelectorAll('.timer-number');
    
    // Simulate countdown (in a real app, this would calculate actual time remaining)
    timerNumbers.forEach(number => {
        let current = parseInt(number.textContent);
        if (current > 0) {
            current--;
            number.textContent = current.toString().padStart(2, '0');
        } else {
            // Reset for demonstration
            number.textContent = '59';
        }
    });
}

// Update timer every second
setInterval(updateSaleTimer, 1000);

// Cart functionality
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart-btn')) {
        const cartCount = document.querySelector('.cart-count');
        const cartPrice = document.querySelector('.cart-price');
        
        // Update cart count
        let count = parseInt(cartCount.textContent);
        cartCount.textContent = count + 1;
        cartCount.style.display = 'flex';
        
        // Update cart price (simulated)
        let price = parseFloat(cartPrice.textContent.replace('$', ''));
        cartPrice.textContent = '$' + (price + 89.99).toFixed(2);
        
        // Show notification
        showNotification('Added to cart!');
        
        // Close modal if in quick view
        if (quickViewModal.classList.contains('active')) {
            quickViewModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// Search functionality
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

searchBtn.addEventListener('click', () => {
    if (searchInput.value.trim()) {
        showNotification(`Searching for: ${searchInput.value}`);
        // In a real app, this would redirect to search results page
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// Newsletter form
const newsletterForm = document.querySelector('.newsletter-form');
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('.newsletter-input');
    const consentCheckbox = newsletterForm.querySelector('#newsletterConsent');
    
    if (emailInput.value && consentCheckbox.checked) {
        showNotification('Thank you for subscribing!');
        emailInput.value = '';
    } else if (!consentCheckbox.checked) {
        showNotification('Please agree to receive marketing emails');
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Add some initial animation to hero elements
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .brands, .btn-primary');
    heroElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Set initial cart count to 0 if not already set
    const cartCount = document.querySelector('.cart-count');
    if (cartCount.textContent === '0') {
        cartCount.style.display = 'none';
    }
});

// Add some interactive hover effects for product cards
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.zIndex = '1';
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});