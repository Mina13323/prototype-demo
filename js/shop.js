/**
 * Shop JS - Filtering, Quick View & Calculation
 * Premium Arabic Printing Prototype
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Quick View Modal System
    const quickViewModal = document.getElementById('quick-view');
    const qvButtons = document.querySelectorAll('.btn-quick-view');
    const qvCloseBackdrop = document.getElementById('modal-backdrop');
    const qvCloseBtn = document.getElementById('modal-x');
    
    const qvTitle = document.getElementById('qv-title');
    const qvDesc = document.getElementById('qv-desc');
    const qvPrice = document.getElementById('qv-price');
    const qtyInput = document.getElementById('qty-input');

    // Open Modal
    qvButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const card = btn.closest('.card');
            if (card && quickViewModal) {
                const title = card.querySelector('h3').innerText;
                const desc = card.querySelector('p').innerText;
                const priceText = card.querySelector('.product-card__price').innerText;
                
                qvTitle.innerText = title;
                qvDesc.innerText = desc;
                qvPrice.innerText = priceText;
                
                if(qtyInput) qtyInput.value = 100;

                quickViewModal.classList.add('modal--open');
                document.body.style.overflow = 'hidden'; // Stop background scrolling
            }
        });
    });

    // Close Modal Functions
    const closeModal = () => {
        if (quickViewModal) {
            quickViewModal.classList.remove('modal--open');
            document.body.style.overflow = ''; // Restore scrolling
        }
    };

    if (qvCloseBackdrop) qvCloseBackdrop.addEventListener('click', closeModal);
    if (qvCloseBtn) qvCloseBtn.addEventListener('click', closeModal);

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // 2. Quantity Picker & Price Calculation
    const btnMinus = document.getElementById('qty-minus');
    const btnPlus = document.getElementById('qty-plus');

    if (btnMinus && btnPlus && qtyInput) {
        btnMinus.addEventListener('click', () => {
            let val = parseInt(qtyInput.value);
            if (val > 50) { // Min order 50
                qtyInput.value = val - 50;
                updateFakePrice();
            }
        });

        btnPlus.addEventListener('click', () => {
            let val = parseInt(qtyInput.value);
            qtyInput.value = val + 50;
            updateFakePrice();
        });
    }

    function updateFakePrice() {
        if (!qvPrice || !qtyInput) return;
        const basePrice = 2.5; // Simulated price per unit
        const total = (parseInt(qtyInput.value) * basePrice).toFixed(0);
        qvPrice.innerText = total + " ج.م";
        
        // Tactile highlight animation
        qvPrice.style.transition = '0.2s transform ease';
        qvPrice.style.transform = 'scale(1.1)';
        qvPrice.style.color = 'var(--primary)';
        setTimeout(() => {
            qvPrice.style.transform = 'scale(1)';
        }, 200);
    }

    // 3. Category Filtering (Shop Page Only)
    const filterButtons = document.querySelectorAll('.btn--outline[data-category]'); // Corrected selector
    const productGrid = document.getElementById('products-grid');
    const shopLoader = document.getElementById('shop-loader');

    if (filterButtons.length > 0 && productGrid) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // UI Toggle
                filterButtons.forEach(b => {
                    b.classList.remove('btn--primary');
                    b.classList.add('btn--outline');
                });
                btn.classList.remove('btn--outline');
                btn.classList.add('btn--primary');

                const filter = btn.innerText.trim();
                const productCards = document.querySelectorAll('.product-card');

                productGrid.style.opacity = '0.3';
                if(shopLoader) shopLoader.style.display = 'block';

                setTimeout(() => {
                    productCards.forEach(card => {
                        const cat = card.getAttribute('data-category');
                        const catMapped = mapCategory(filter);

                        if (catMapped === 'all' || cat === catMapped) {
                            card.style.display = 'flex';
                        } else {
                            card.style.display = 'none';
                        }
                    });

                    productGrid.style.opacity = '1';
                    if(shopLoader) shopLoader.style.display = 'none';
                }, 400);
            });
        });
    }

    function mapCategory(text) {
        switch(text) {
            case 'المطبوعات الورقية': return 'paper';
            case 'التغليف والعلب': return 'packaging';
            case 'الهدايا الدعائية': return 'gifts';
            case 'حلول الشحن': return 'shipping';
            default: return 'all';
        }
    }
});
