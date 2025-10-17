/**
 * Landing Page Interactive Components
 * Pure vanilla JavaScript - no dependencies
 */

// ========================================
// Utility: Add Accessibility & Keyboard Support
// ========================================
const addA11ySupport = (element, handler, label) => {
    element.setAttribute('role', 'button');
    element.setAttribute('tabindex', '0');
    if (label) element.setAttribute('aria-label', label);
    
    element.addEventListener('click', handler);
    element.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handler();
        }
    });
};

// ========================================
// Pricing Toggle Functionality
// ========================================
class PricingToggle {
    constructor() {
        this.prices = {
            monthly: ['$19', '$29'],
            yearly: ['$190', '$290']
        };
        this.init();
    }

    init() {
        const buttons = document.querySelectorAll('.toggle-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => this.updatePrices(btn, buttons));
        });
    }

    updatePrices(activeBtn, allBtns) {
        const plan = activeBtn.dataset.plan;
        
        allBtns.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
        
        document.querySelectorAll('.plan-price').forEach((priceEl, i) => {
            const span = priceEl.querySelector('span');
            const spanText = span.textContent;
            priceEl.textContent = this.prices[plan][i];
            span.textContent = spanText;
            priceEl.appendChild(span);
        });
    }
}

// ========================================
// Gallery Functionality
// ========================================
const initGallery = () => {
    document.querySelectorAll('.gallery-item').forEach((item, i) => {
        addA11ySupport(item, () => console.log(`Gallery item ${i + 1} clicked`));
    });
};

// ========================================
// Video Player Functionality
// ========================================
const initVideoPlayer = () => {
    const player = document.getElementById('videoPlayer');
    if (player) {
        addA11ySupport(player, () => alert('Video player clicked! Add your video URL here.'), 'Play video');
    }
};

// ========================================
// FAQ Accordion Functionality
// ========================================
const initFAQ = () => {
    const questions = document.querySelectorAll('.faq-question');
    
    questions.forEach((q, i) => {
        q.setAttribute('role', 'button');
        q.setAttribute('aria-expanded', 'false');
        q.setAttribute('aria-controls', `faq-${i}`);
        
        const answer = q.nextElementSibling;
        answer.id = `faq-${i}`;
        answer.setAttribute('role', 'region');

        const toggleFAQ = () => {
            const item = q.parentElement;
            const isActive = item.classList.contains('active');

            // Close all
            document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
            questions.forEach(el => el.setAttribute('aria-expanded', 'false'));

            // Open if was closed
            if (!isActive) {
                item.classList.add('active');
                q.setAttribute('aria-expanded', 'true');
            }
        };

        addA11ySupport(q, toggleFAQ);
    });
};

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#' || href === '#!') return;

            const target = document.getElementById(href.substring(1));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
};

// ========================================
// Initialize Everything
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    new PricingToggle();
    initGallery();
    initVideoPlayer();
    initFAQ();
    initSmoothScroll();
    console.log('✅ Page initialized');
});