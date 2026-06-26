/**
 * MarTechAdda Landing Page - JavaScript
 * Handles interactivity, animations, and form submissions
 */

// ====================================
// DOM Elements
// ====================================

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const ctaForm = document.getElementById('ctaForm');
const emailInput = document.getElementById('emailInput');
const companyInput = document.getElementById('companyInput');

// ====================================
// NAVIGATION & MENU FUNCTIONALITY
// ====================================

/**
 * Toggle mobile menu on button click
 */
menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

/**
 * Close menu when a nav link is clicked
 */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

/**
 * Close menu when clicking outside of it
 */
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ====================================
// FORM HANDLING
// ====================================

/**
 * Handle CTA form submission
 */
ctaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const company = companyInput.value.trim();
    
    // Validate inputs
    if (!email || !company) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Validate email format
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    const button = ctaForm.querySelector('button');
    const originalText = button.textContent;
    button.textContent = 'Processing...';
    button.disabled = true;
    
    setTimeout(() => {
        showNotification(
            `Welcome ${company}! Check your email at ${email} for next steps.`,
            'success'
        );
        ctaForm.reset();
        button.textContent = originalText;
        button.disabled = false;
    }, 1500);
});

/**
 * Validate email format
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show notification/toast message
 */
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotif = document.querySelector('.notification');
    if (existingNotif) {
        existingNotif.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">✕</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// ====================================
// SCROLL ANIMATIONS
// ====================================

/**
 * Intersection Observer for fade-in animations on scroll
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe feature cards and stat cards
document.querySelectorAll('.feature-card, .stat-card, .about-content').forEach(el => {
    el.classList.add('fade-in-observer');
    observer.observe(el);
});

/**
 * Navbar scroll effect - add shadow when scrolled
 */
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        navbar.style.boxShadow = 'var(--shadow)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ====================================
// SMOOTH SCROLL FOR NAVIGATION
// ====================================

/**
 * Enhanced smooth scrolling for internal links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just '#'
        if (href === '#') return;
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ====================================
// PARALLAX EFFECT (OPTIONAL)
// ====================================

/**
 * Subtle parallax effect for hero section
 */
const heroSection = document.querySelector('.hero');

if (heroSection) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset < window.innerHeight) {
            const offset = window.pageYOffset * 0.5;
            heroSection.style.backgroundPosition = `center ${offset}px`;
        }
    });
}

// ====================================
// ANIMATED COUNTERS (Optional Enhancement)
// ====================================

/**
 * Animate stat numbers when they come into view
 */
function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        const isPercentage = stat.textContent.includes('%');
        
        let current = 0;
        const increment = target / 30;
        
        const updateCount = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.floor(current) + (isPercentage ? '%' : '+');
                setTimeout(updateCount, 50);
            } else {
                stat.textContent = target + (isPercentage ? '%' : '+');
            }
        };
        
        // Only animate when in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(stat);
    });
}

// Start counter animation
window.addEventListener('load', animateCounters);

// ====================================
// KEYBOARD NAVIGATION
// ====================================

/**
 * Handle keyboard events for accessibility
 */
document.addEventListener('keydown', (e) => {
    // Close menu on Escape key
    if (e.key === 'Escape') {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ====================================
// DYNAMIC YEAR IN FOOTER
// ====================================

/**
 * Update footer year automatically
 */
document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();
    const footerText = document.querySelector('.footer-bottom p');
    
    if (footerText && !footerText.textContent.includes('2024')) {
        footerText.innerHTML = footerText.innerHTML.replace(/\d{4}/, currentYear);
    }
});

// ====================================
// PERFORMANCE OPTIMIZATION
// ====================================

/**
 * Debounce function for scroll events
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ====================================
// FEATURE DETECTION & FALLBACKS
// ====================================

/**
 * Check for CSS Grid support and apply fallbacks if needed
 */
if (!CSS.supports('display', 'grid')) {
    console.warn('CSS Grid not supported - using fallback layout');
    document.body.classList.add('no-grid-support');
}

// ====================================
// ANALYTICS TRACKING (Optional)
// ====================================

/**
 * Track key user interactions
 */
function trackEvent(eventName, eventData = {}) {
    // This is a placeholder for analytics integration
    // Can be integrated with Google Analytics, Mixpanel, etc.
    console.log(`Event: ${eventName}`, eventData);
}

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('button_click', {
            buttonText: btn.textContent,
            section: btn.closest('section')?.id || 'unknown'
        });
    });
});

// Track form submission
ctaForm.addEventListener('submit', () => {
    trackEvent('cta_form_submitted');
});

// ====================================
// LOADING STATE MANAGEMENT
// ====================================

/**
 * Indicate page is fully loaded
 */
window.addEventListener('load', () => {
    document.body.classList.add('page-loaded');
});

// ====================================
// RESPONSIVE IMAGE LOADING (Future Enhancement)
// ====================================

/**
 * Lazy load images if needed in future
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ====================================
// PRINT STYLES SUPPORT
// ====================================

/**
 * Handle print functionality if added to UI
 */
function printPage() {
    window.print();
}

console.log('MarTechAdda Landing Page - JavaScript Loaded Successfully ✓');
