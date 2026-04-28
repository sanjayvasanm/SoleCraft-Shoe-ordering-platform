// SOLECRAFT - Main JS Logic
// 🔐 Auth Management
const Auth = {
    isLoggedIn() {
        return !!localStorage.getItem('solecraft_user');
    },
    getUser() {
        return JSON.parse(localStorage.getItem('solecraft_user'));
    },
    logout() {
        localStorage.removeItem('solecraft_user');
        location.reload();
    },
    requireAuth(redirectUrl) {
        if (!this.isLoggedIn()) {
            const currentUrl = redirectUrl || (location.pathname + location.search);
            location.href = `login.html?redirect=${encodeURIComponent(currentUrl)}`;
            return false;
        }
        return true;
    }
};
window.Auth = Auth;

// Simple Cart State
const Cart = {
    items: JSON.parse(localStorage.getItem('solecraft_cart')) || [],
    
    add(product) {
        // Check if item already exists
        const existingItem = this.items.find(item => item.name === product.name);
        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            this.items.push({ ...product, quantity: 1 });
        }
        this.save();
        this.updateUI();
    },
    
    remove(index) {
        this.items.splice(index, 1);
        this.save();
        this.updateUI();
        this.renderCartPage();
    },

    updateQuantity(index, delta) {
        if (this.items[index]) {
            this.items[index].quantity = Math.max(1, (this.items[index].quantity || 1) + delta);
            this.save();
            this.updateUI();
            this.renderCartPage();
        }
    },
    
    save() {
        localStorage.setItem('solecraft_cart', JSON.stringify(this.items));
    },
    
    updateUI() {
        const cartCounts = document.querySelectorAll('.cart-count');
        const totalItems = this.items.reduce((sum, item) => sum + (item.quantity || 1), 0);
        cartCounts.forEach(el => {
            el.textContent = totalItems;
            if (totalItems > 0) {
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
            }
        });
    },

    renderCartPage() {
        const cartContainer = document.getElementById('cart-items-container');
        if (!cartContainer) return;

        if (this.items.length === 0) {
            cartContainer.innerHTML = `
                <div class="py-20 text-center border border-dashed border-black/10 bg-surface-container-low col-span-12">
                    <span class="material-symbols-outlined text-6xl text-on-surface-variant mb-4 opacity-20">shopping_cart_off</span>
                    <h3 class="font-h3 text-black">Your cart is empty</h3>
                    <p class="text-on-surface-variant mt-2 mb-8">Looks like you haven't added any performance gear yet.</p>
                    <a href="catalog.html" class="inline-block bg-primary-container text-white px-8 py-4 font-label-caps uppercase tracking-widest font-bold">Start Shopping</a>
                </div>
            `;
            this.updateSummary(0);
            return;
        }

        cartContainer.innerHTML = this.items.map((item, index) => `
            <div class="group bg-surface-container-low border border-black/5 p-6 flex flex-col md:flex-row gap-6 hover:border-primary-container/30 transition-colors duration-300">
                <div class="w-full md:w-48 h-48 overflow-hidden bg-surface-container">
                    <img alt="${item.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="${item.image || '/NIKE/air_jordan.jpg'}"/>
                </div>
                <div class="flex-1 flex flex-col justify-between">
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="font-h3 text-h3 text-black">${item.name}</h3>
                            <p class="font-label-caps text-label-caps text-on-surface-variant uppercase mt-1">${item.category || 'Performance Gear'}</p>
                            <p class="font-body-md text-on-surface-variant mt-4">Size: ${item.size || 'Standard'}</p>
                        </div>
                        <p class="font-h3 text-h3 text-black">${item.price}</p>
                    </div>
                    <div class="flex justify-between items-center mt-6">
                        <div class="flex items-center border border-black/10">
                            <button onclick="Cart.updateQuantity(${index}, -1)" class="px-3 py-1 hover:bg-surface-container-high transition-colors text-black"><span class="material-symbols-outlined text-sm">remove</span></button>
                            <span class="px-4 font-label-caps text-black">${item.quantity || 1}</span>
                            <button onclick="Cart.updateQuantity(${index}, 1)" class="px-3 py-1 hover:bg-surface-container-high transition-colors text-black"><span class="material-symbols-outlined text-sm">add</span></button>
                        </div>
                        <button onclick="Cart.remove(${index})" class="text-on-surface-variant hover:text-red-500 transition-colors flex items-center gap-2">
                            <span class="material-symbols-outlined" data-icon="delete">delete</span>
                            <span class="font-label-caps">REMOVE</span>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        const subtotal = this.items.reduce((sum, item) => {
            const price = parseInt(item.price.replace(/[^\d]/g, ''));
            return sum + (price * (item.quantity || 1));
        }, 0);

        this.updateSummary(subtotal);
    },

    updateSummary(subtotal) {
        const subtotalEl = document.getElementById('cart-subtotal');
        const taxEl = document.getElementById('cart-tax');
        const totalEl = document.getElementById('cart-total');
        
        if (!subtotalEl) return;

        const tax = Math.round(subtotal * 0.18);
        const total = subtotal + tax;

        subtotalEl.textContent = `₹${subtotal.toLocaleString()}`;
        taxEl.textContent = `₹${tax.toLocaleString()}`;
        totalEl.textContent = `₹${total.toLocaleString()}`;
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    Cart.updateUI();
    Cart.renderCartPage();

    // Check if we are on a page that requires auth (like checkout)
    if (location.pathname.includes('checkout.html')) {
        if (!Auth.isLoggedIn()) {
            Auth.requireAuth();
        }
    }

    // Handle Auth UI in navbar
    const authLink = document.querySelector('a[href="checkout.html"] .material-symbols-outlined[data-icon="person"]');
    if (authLink && Auth.isLoggedIn()) {
        const user = Auth.getUser();
        const parent = authLink.parentElement;
        parent.innerHTML = `<span class="font-label-caps text-[10px] hidden md:block">HI, ${user.name.split(' ')[0]}</span><span class="material-symbols-outlined text-primary">account_circle</span>`;
        parent.title = "Logout";
        parent.onclick = (e) => {
            if (confirm('Logout from SoleCraft?')) Auth.logout();
            return false;
        };
    }
    
    // Guard Checkout Buttons
    const checkoutBtns = document.querySelectorAll('a[href="checkout.html"], .checkout-btn');
    checkoutBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (!Auth.isLoggedIn()) {
                e.preventDefault();
                Auth.requireAuth('checkout.html');
            }
        });
    });
    
    // Add event listeners to "Add to Cart" buttons
    const addButtons = document.querySelectorAll('.add-to-cart-btn');
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const name = btn.getAttribute('data-name');
            const price = btn.getAttribute('data-price');
            const image = btn.getAttribute('data-image') || btn.closest('.group')?.querySelector('img')?.getAttribute('src') || '/NIKE/air_jordan.jpg'; 
            Cart.add({ name, price, image });
            
            // Visual feedback
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span class="material-symbols-outlined">check_circle</span>';
            btn.classList.add('text-green-600', 'animate-bounce');
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.classList.remove('text-green-600', 'animate-bounce');
            }, 1000);
        });
    });
});

// Export for use in HTML
window.Cart = Cart;

