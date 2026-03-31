/**
 * Main JS - Shared Interactions
 * Premium Arabic Printing Prototype
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Loading Simulation (1 second pulse)
    initLoader();

    // 2. Sticky Header Logic
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header--sticky');
        } else {
            header.classList.remove('header--sticky');
        }
    });

    // 3. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mainNav = document.getElementById('main-nav');
    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mainNav.classList.toggle('nav--open');
            const icon = mobileToggle.querySelector('i');
            if (mainNav.classList.contains('nav--open')) {
                icon.classList.replace('fa-bars-staggered', 'fa-xmark');
            } else {
                icon.classList.replace('fa-xmark', 'fa-bars-staggered');
            }
        });
    }

    // 4. Scroll Reveal Observer
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal--visible');
                // Unobserve after showing (one-way animation)
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => revealObserver.observe(el));

    // 5. Shared Modal Closing Logic
    const quickView = document.getElementById('quick-view');
    const modalClose = document.getElementById('modal-close');
    const modalX = document.getElementById('modal-x');

    if (quickView && (modalClose || modalX)) {
        const closeTrigger = [modalClose, modalX];
        closeTrigger.forEach(btn => {
            if (btn) {
                btn.addEventListener('click', () => {
                    quickView.classList.remove('modal--open');
                    document.body.style.overflow = ''; // Resume scrolling
                });
            }
        });
    }
});

/**
 * Premium Loader Simulation
 */
function initLoader() {
    // Create loader if it doesn't exist (purely for demo)
    const loader = document.createElement('div');
    loader.className = 'loader-overlay';
    loader.innerHTML = `
        <div class="loader-content">
            <h2 style="font-family: 'Cairo'; color: var(--accent); font-weight: 900; letter-spacing: 2px;">LOGO</h2>
            <div style="width: 40px; height: 2px; background: var(--accent); margin: 10px auto; animation: pulse-width 1s infinite alternate;"></div>
        </div>
    `;
    
    // Inline styles for loader for zero-config demo
    Object.assign(loader.style, {
        position: 'fixed',
        inset: '0',
        background: '#0a0a0a',
        zIndex: '9999',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'opacity 0.6s ease-out'
    });

    document.body.appendChild(loader);

    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 600);
    }, 1000);
}

// Keyframes for loader animation
const style = document.createElement('style');
style.innerHTML = `
    @keyframes pulse-width {
        from { width: 0; opacity: 0.3; }
        to { width: 60px; opacity: 1; }
    }
`;
document.head.appendChild(style);
