/**
 * SOLECRAFT - Advanced Features & Interactive Logic
 * This file contains the "Unique Features" requested by the user.
 */

const Features = {
    // 🧬 1. Style DNA Generator
    styleDNA: {
        currentStep: 0,
        answers: {},
        questions: [
            {
                id: 'style',
                q: "What's your primary vibe?",
                options: [
                    { label: 'Casual / Street', value: 'casual', icon: 'mood' },
                    { label: 'Sport / Performance', value: 'sport', icon: 'running_with_errors' },
                    { label: 'Luxury / Premium', value: 'luxury', icon: 'diamond' }
                ]
            },
            {
                id: 'color',
                q: "Your color preference?",
                options: [
                    { label: 'Monochrome', value: 'mono', icon: 'contrast' },
                    { label: 'Vibrant / Bold', value: 'vibrant', icon: 'palette' },
                    { label: 'Earth Tones', value: 'earth', icon: 'park' }
                ]
            },
            {
                id: 'budget',
                q: "Target budget range?",
                options: [
                    { label: 'Under ₹10k', value: 'low', icon: 'payments' },
                    { label: '₹10k - ₹15k', value: 'mid', icon: 'savings' },
                    { label: 'Unlimited', value: 'high', icon: 'account_balance_wallet' }
                ]
            }
        ],

        init() {
            const btn = document.createElement('div');
            btn.innerHTML = `
                <button id="dna-trigger" class="fixed bottom-40 right-8 z-40 bg-black text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 group overflow-hidden">
                    <span class="material-symbols-outlined block group-hover:rotate-12 transition-transform">dna</span>
                    <span class="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full animate-ping"></span>
                </button>
            `;
            document.body.appendChild(btn);
            
            document.getElementById('dna-trigger').addEventListener('click', () => this.openModal());
        },

        openModal() {
            this.currentStep = 0;
            this.answers = {};
            
            const modal = document.createElement('div');
            modal.id = 'dna-modal';
            modal.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md opacity-0 transition-opacity duration-300';
            modal.innerHTML = `
                <div class="bg-white w-full max-w-lg overflow-hidden relative shadow-2xl scale-95 transition-transform duration-300" id="dna-content">
                    <div class="absolute top-0 left-0 w-full h-1 bg-zinc-100">
                        <div id="dna-progress" class="h-full bg-primary transition-all duration-500 w-0"></div>
                    </div>
                    <button class="absolute top-4 right-4 text-zinc-400 hover:text-black" onclick="document.getElementById('dna-modal').remove()">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                    <div class="p-10" id="dna-step-container">
                        ${this.renderStep()}
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                document.getElementById('dna-content').classList.remove('scale-95');
            }, 10);
        },

        renderStep() {
            if (this.currentStep >= this.questions.length) {
                return this.renderResult();
            }

            const q = this.questions[this.currentStep];
            const progress = ((this.currentStep) / this.questions.length) * 100;
            const progressEl = document.getElementById('dna-progress');
            if (progressEl) progressEl.style.width = `${progress}%`;

            return `
                <div class="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <span class="font-label-caps text-primary mb-2 block">STEP ${this.currentStep + 1} OF ${this.questions.length}</span>
                    <h2 class="font-h2 text-black mb-8">${q.q}</h2>
                    <div class="grid gap-4">
                        ${q.options.map(opt => `
                            <button onclick="Features.styleDNA.handleAnswer('${q.id}', '${opt.value}')" 
                                class="flex items-center gap-4 p-6 border border-zinc-100 hover:border-primary hover:bg-primary/5 transition-all text-left group">
                                <span class="material-symbols-outlined text-zinc-400 group-hover:text-primary transition-colors">${opt.icon}</span>
                                <span class="font-display font-bold text-black uppercase tracking-wider">${opt.label}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
        },

        handleAnswer(key, value) {
            this.answers[key] = value;
            this.currentStep++;
            document.getElementById('dna-step-container').innerHTML = this.renderStep();
        },

        renderResult() {
            const progressEl = document.getElementById('dna-progress');
            if (progressEl) progressEl.style.width = `100%`;

            // Logic to find matches
            const matches = window.PRODUCTS.filter(p => {
                if (this.answers.budget === 'low' && p.price > 10000) return false;
                if (this.answers.budget === 'mid' && (p.price < 10000 || p.price > 15000)) return false;
                if (this.answers.style === 'sport' && p.tech !== 'Nitrogen Foam' && p.tech !== 'Carbon Plate') return false;
                return p.category === 'shoes';
            }).slice(0, 2);

            return `
                <div class="animate-in fade-in zoom-in-95 duration-700 text-center">
                    <div class="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span class="material-symbols-outlined text-4xl text-primary animate-pulse">verified_user</span>
                    </div>
                    <h2 class="font-h2 text-black mb-2">DNA Profile Generated</h2>
                    <p class="text-zinc-500 mb-8">Based on your vibe, we've engineered these matches for you.</p>
                    
                    <div class="grid grid-cols-2 gap-4 mb-8">
                        ${matches.map(m => `
                            <div class="border border-zinc-100 p-4 group cursor-pointer" onclick="location.href='pdp.html?id=${m.id}'">
                                <img src="${m.image}" class="w-full aspect-square object-cover mb-4 group-hover:scale-105 transition-transform">
                                <h4 class="font-label-caps text-black truncate">${m.name}</h4>
                                <p class="text-primary font-bold text-xs">₹${m.price.toLocaleString()}</p>
                            </div>
                        `).join('')}
                    </div>

                    <button onclick="document.getElementById('dna-modal').remove()" 
                        class="w-full bg-black text-white py-4 font-display font-bold uppercase tracking-widest hover:bg-primary transition-colors">
                        View Personalized Catalog
                    </button>
                </div>
            `;
        }
    },

    // 🌗 11. Dynamic Theme Switch
    theme: {
        init() {
            const btn = document.createElement('button');
            btn.id = 'theme-toggle';
            btn.className = 'text-zinc-500 hover:text-black active:scale-95 transition-transform';
            btn.innerHTML = `<span class="material-symbols-outlined">dark_mode</span>`;
            
            const navRight = document.querySelector('header .flex.items-center.gap-6');
            if (navRight) navRight.insertBefore(btn, navRight.firstChild);

            // Check preference
            if (localStorage.getItem('solecraft_theme') === 'dark' || 
                (!localStorage.getItem('solecraft_theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                this.setTheme('dark');
            }

            btn.addEventListener('click', () => {
                const isDark = document.documentElement.classList.contains('dark');
                this.setTheme(isDark ? 'light' : 'dark');
            });
        },

        setTheme(theme) {
            if (theme === 'dark') {
                document.documentElement.classList.add('dark');
                document.getElementById('theme-toggle').innerHTML = `<span class="material-symbols-outlined">light_mode</span>`;
                localStorage.setItem('solecraft_theme', 'dark');
            } else {
                document.documentElement.classList.remove('dark');
                document.getElementById('theme-toggle').innerHTML = `<span class="material-symbols-outlined">dark_mode</span>`;
                localStorage.setItem('solecraft_theme', 'light');
            }
        }
    },

    // 🛒 9. Floating Smart Cart
    floatingCart: {
        init() {
            const cart = document.createElement('div');
            cart.id = 'floating-cart';
            cart.className = 'fixed bottom-8 right-8 z-50 pointer-events-none';
            cart.innerHTML = `
                <div id="cart-bubble" class="bg-primary text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl cursor-pointer pointer-events-auto hover:scale-110 transition-transform active:scale-95 relative group">
                    <span class="material-symbols-outlined">shopping_bag</span>
                    <span class="cart-count hidden absolute -top-1 -right-1 bg-black text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-primary">0</span>
                    
                    <!-- Preview Panel (Expands on Hover) -->
                    <div id="cart-preview" class="absolute bottom-full right-0 mb-4 w-72 bg-white border border-zinc-100 shadow-2xl p-6 opacity-0 translate-y-4 scale-95 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-300 origin-bottom-right">
                        <h4 class="font-h3 text-black text-sm mb-4">SMART CART</h4>
                        <div id="preview-items" class="space-y-4 max-h-60 overflow-y-auto mb-4 custom-scrollbar">
                            <!-- Items will be injected here -->
                        </div>
                        <div class="pt-4 border-t border-zinc-100">
                            <div class="flex justify-between mb-4">
                                <span class="font-label-caps text-zinc-400">TOTAL</span>
                                <span id="preview-total" class="font-bold text-black">₹0</span>
                            </div>
                            <button onclick="location.href='cart.html'" class="w-full bg-black text-white py-3 font-label-caps hover:bg-primary transition-colors">CHECKOUT</button>
                            
                            <!-- 🎮 Gamified Progress -->
                            <div class="mt-6 pt-4 border-t border-zinc-100">
                                <div class="flex justify-between text-[10px] font-bold mb-2">
                                    <span class="text-primary">XP PROGRESS</span>
                                    <span id="gamify-percent" class="text-zinc-400">0%</span>
                                </div>
                                <div class="h-1 bg-zinc-100 w-full overflow-hidden">
                                    <div id="gamify-bar" class="h-full bg-primary transition-all duration-1000" style="width: 0%"></div>
                                </div>
                                <p id="gamify-msg" class="text-[9px] text-zinc-400 mt-2 uppercase tracking-tighter">Add 1 more item to unlock 5% discount</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(cart);
            this.update();
            
            // Re-bind global Cart update to also update this
            const originalUpdate = window.Cart.updateUI;
            window.Cart.updateUI = () => {
                originalUpdate.call(window.Cart);
                this.update();
            };
        },

        update() {
            const items = window.Cart.items;
            const container = document.getElementById('preview-items');
            const totalEl = document.getElementById('preview-total');
            const countEls = document.querySelectorAll('.cart-count');
            
            if (!container) return;

            if (items.length === 0) {
                container.innerHTML = `<p class="text-xs text-zinc-400 text-center py-4">Your bag is empty</p>`;
                totalEl.textContent = '₹0';
            } else {
                container.innerHTML = items.map(item => `
                    <div class="flex gap-4">
                        <img src="${item.image}" class="w-12 h-12 object-cover bg-zinc-50">
                        <div class="flex-1 min-w-0">
                            <h5 class="text-[10px] font-bold text-black truncate uppercase">${item.name}</h5>
                            <p class="text-[10px] text-zinc-400">${item.quantity} x ${item.price}</p>
                        </div>
                    </div>
                `).join('');
                
                const total = items.reduce((sum, item) => {
                    const price = parseInt(item.price.replace(/[^\d]/g, ''));
                    return sum + (price * item.quantity);
                }, 0);
                totalEl.textContent = `₹${total.toLocaleString()}`;
            }

            // Update Gamification
            const progress = Math.min(100, (items.length / 5) * 100);
            const bar = document.getElementById('gamify-bar');
            const percent = document.getElementById('gamify-percent');
            const msg = document.getElementById('gamify-msg');
            
            if (bar) {
                bar.style.width = `${progress}%`;
                percent.textContent = `${Math.round(progress)}%`;
                if (progress >= 100) {
                    msg.textContent = "🚀 MAX LEVEL: 15% DISCOUNT UNLOCKED!";
                    msg.classList.add('text-primary');
                } else if (progress >= 60) {
                    msg.textContent = "Almost there! 2 more for bonus";
                } else {
                    msg.textContent = `Add ${5 - items.length} more to unlock discount`;
                }
            }
        }
    },

    // 🧊 5. 3D Hover + Depth UI
    depthCards: {
        init() {
            document.addEventListener('mousemove', (e) => {
                const cards = document.querySelectorAll('.product-card, .catalog-card, .group.border');
                cards.forEach(card => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
                        const centerX = rect.width / 2;
                        const centerY = rect.height / 2;
                        const rotateX = (y - centerY) / 10;
                        const rotateY = (centerX - x) / 10;
                        
                        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                        
                        // Move shadow
                        const shadowX = (x - centerX) / 5;
                        const shadowY = (y - centerY) / 5;
                        card.style.boxShadow = `${-shadowX}px ${-shadowY}px 30px rgba(0,0,0,0.1)`;
                    } else {
                        card.style.transform = '';
                        card.style.boxShadow = '';
                    }
                });
            });
        }
    },

    // ⚡ 6. Quick View Overlay
    quickView: {
        init() {
            // Find all product cards and add a quick view button on hover
            const cards = document.querySelectorAll('.group.border, .catalog-card');
            cards.forEach(card => {
                const imgContainer = card.querySelector('.aspect-square, .card-image');
                if (imgContainer && !card.querySelector('.quick-view-btn')) {
                    const btn = document.createElement('button');
                    btn.className = 'quick-view-btn absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-2 font-label-caps text-[10px] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 z-20 shadow-xl border border-zinc-100';
                    btn.textContent = 'QUICK VIEW';
                    imgContainer.appendChild(btn);
                    
                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        const id = card.getAttribute('onclick')?.match(/id=(\d+)/)?.[1] || 1;
                        this.open(id);
                    });
                }
            });
        },

        open(id) {
            const product = window.PRODUCTS.find(p => p.id == id);
            if (!product) return;

            const modal = document.createElement('div');
            modal.id = 'quick-view-modal';
            modal.className = 'fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300';
            modal.innerHTML = `
                <div class="bg-white w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-500">
                    <button class="absolute top-4 right-4 z-10 text-zinc-400 hover:text-black" onclick="document.getElementById('quick-view-modal').remove()">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                    
                    <div class="bg-zinc-50 flex items-center justify-center p-12">
                        <img src="${product.image}" class="w-full h-auto drop-shadow-2xl hover:scale-110 transition-transform duration-700">
                    </div>
                    
                    <div class="p-12 flex flex-col justify-center">
                        <span class="font-label-caps text-primary mb-2 block uppercase">${product.tech}</span>
                        <h2 class="font-h1 text-black mb-4">${product.name}</h2>
                        <p class="font-h3 text-primary mb-8">₹${product.price.toLocaleString()}</p>
                        
                        <div class="mb-8">
                            <p class="font-label-caps text-zinc-400 mb-4">SELECT SIZE</p>
                            <div class="flex flex-wrap gap-2">
                                ${[7, 8, 9, 10, 11].map(s => `<button class="w-12 h-12 border border-zinc-200 hover:border-black font-bold text-xs transition-colors">${s}</button>`).join('')}
                            </div>
                        </div>

                        <div class="flex gap-4">
                            <button onclick="window.Cart.add({name: '${product.name}', price: '₹${product.price.toLocaleString()}', image: '${product.image}'}); document.getElementById('quick-view-modal').remove()" 
                                class="flex-1 bg-primary-container text-white py-4 font-display font-bold uppercase tracking-wider active:scale-95 transition-transform">
                                ADD TO BAG
                            </button>
                            <button onclick="Features.oneClickBuy.simulate()" class="flex-1 bg-black text-white py-4 font-display font-bold uppercase tracking-wider active:scale-95 transition-transform">
                                1-CLICK BUY
                            </button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }
    },

    // 🎯 10. One-Click Buy Simulation
    oneClickBuy: {
        simulate() {
            if (window.Auth && !window.Auth.isLoggedIn()) {
                return window.Auth.requireAuth('checkout.html?step=payment');
            }
            const modal = document.createElement('div');
            modal.className = 'fixed inset-0 z-[200] flex items-center justify-center bg-primary text-white overflow-hidden';
            modal.innerHTML = `
                <div class="text-center animate-in zoom-in-50 duration-500">
                    <div id="buy-loader" class="w-24 h-24 border-4 border-white/20 border-t-white rounded-full mx-auto mb-8 animate-spin"></div>
                    <div id="buy-success" class="hidden">
                        <span class="material-symbols-outlined text-8xl mb-8 animate-bounce">check_circle</span>
                        <h2 class="font-display text-4xl font-black italic mb-4">TRANSACTION COMPLETE</h2>
                        <p class="font-label-caps tracking-widest opacity-80">ORDER #SC-${Math.floor(Math.random()*900000 + 100000)}</p>
                    </div>
                    <p id="buy-text" class="font-label-caps tracking-widest">AUTHENTICATING SECURE PAYMENT...</p>
                </div>
            `;
            document.body.appendChild(modal);

            setTimeout(() => {
                document.getElementById('buy-text').textContent = 'REDIRECTING TO SECURE CHECKOUT...';
                
                setTimeout(() => {
                    location.href = 'checkout.html?step=payment';
                }, 1000);
            }, 1500);
        }
    },

    // 🎥 8. Scroll-Based Storytelling UI
    scrollAnims: {
        init() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in', 'fade-in', 'slide-in-from-bottom-12', 'duration-1000');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('section, .group.border, .glass-card').forEach(el => {
                el.classList.add('opacity-0');
                observer.observe(el);
            });
        }
    },

    // 🔍 12. Visual Search UI (Simulation)
    visualSearch: {
        init() {
            const btn = document.createElement('button');
            btn.className = 'text-zinc-500 hover:text-black active:scale-95 transition-transform';
            btn.innerHTML = `<span class="material-symbols-outlined">center_focus_weak</span>`;
            btn.title = "Visual Search";
            
            const navRight = document.querySelector('header .flex.items-center.gap-6');
            if (navRight) navRight.insertBefore(btn, navRight.children[1]);

            btn.addEventListener('click', () => this.open());
        },

        open() {
            const modal = document.createElement('div');
            modal.className = 'fixed inset-0 z-[120] flex items-center justify-center bg-black/90 backdrop-blur-xl animate-in fade-in duration-300';
            modal.innerHTML = `
                <div class="text-center w-full max-w-lg p-8">
                    <div class="relative w-64 h-64 mx-auto mb-12 border-2 border-white/20 rounded-2xl overflow-hidden">
                        <div class="absolute inset-0 bg-gradient-to-b from-primary/40 to-transparent animate-pulse"></div>
                        <div class="absolute top-0 left-0 w-full h-1 bg-primary shadow-[0_0_20px_#2e46ff] animate-[scan_2s_infinite]"></div>
                        <img src="/Nike ZoomX Running Shoes – Speed & Comfort ⚡.jpg" class="w-full h-full object-cover grayscale opacity-50">
                        <div class="absolute inset-0 flex items-center justify-center">
                            <span class="material-symbols-outlined text-white text-6xl opacity-50">linked_camera</span>
                        </div>
                    </div>
                    <h2 class="font-display text-2xl text-white mb-4">ENGINEERING ANALYSIS...</h2>
                    <p class="text-zinc-400 font-label-caps mb-12">DECONSTRUCTING STYLE DNA AND MATERIAL COMPOSITION</p>
                    <button class="bg-white text-black py-4 px-12 font-display font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all" onclick="this.parentElement.parentElement.remove()">CANCEL</button>
                </div>
                <style>
                    @keyframes scan {
                        0% { top: 0% }
                        50% { top: 100% }
                        100% { top: 0% }
                    }
                </style>
            `;
            document.body.appendChild(modal);

            setTimeout(() => {
                modal.innerHTML = `
                    <div class="text-center w-full max-w-4xl p-8 animate-in zoom-in-95 duration-500">
                        <h2 class="font-display text-4xl text-white mb-12 italic font-black">MATCHES FOUND</h2>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-8">
                            ${window.PRODUCTS.slice(0, 3).map(p => `
                                <div class="bg-white p-6 group cursor-pointer" onclick="location.href='pdp.html?id=${p.id}'">
                                    <img src="${p.image}" class="w-full aspect-square object-cover mb-4">
                                    <h4 class="text-black font-bold uppercase text-sm">${p.name}</h4>
                                    <p class="text-primary font-bold">98% MATCH</p>
                                </div>
                            `).join('')}
                        </div>
                        <button class="mt-12 text-white font-label-caps border-b border-white/20 pb-1 hover:border-white transition-all" onclick="this.parentElement.parentElement.remove()">CLOSE SEARCH</button>
                    </div>
                `;
            }, 3000);
        }
    },

    // 🎨 2. Live Shoe Customizer
    customizer: {
        init() {
            const container = document.getElementById('customizer-root');
            if (!container) return;

            container.innerHTML = `
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-surface-container-low p-12 rounded-2xl border border-black/5">
                    <div class="relative flex items-center justify-center p-12 bg-white rounded-xl shadow-inner min-h-[500px] overflow-hidden">
                        <!-- Dynamic Background Glow -->
                        <div id="custom-shoe-bg" class="absolute inset-0 opacity-5 transition-colors duration-1000" style="background-color: #ffffff"></div>
                        
                        <div class="relative w-full aspect-video flex items-center justify-center group">
                            <!-- High Quality Colored Shoe Image -->
                            <img id="custom-shoe-img" src="/shoe_customizer/white.png" 
                                class="w-full h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.2)] transition-all duration-700 animate-in fade-in zoom-in-95">
                        </div>
                        
                        <div class="absolute bottom-8 left-8 flex gap-2">
                             <div class="h-12 w-1 border-l-2 border-primary"></div>
                             <div>
                                <p class="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Selected Specs</p>
                                <p id="custom-spec-name" class="text-xs font-bold text-black uppercase">APEX-01 CUSTOM</p>
                             </div>
                        </div>
                    </div>
                    
                    <div class="space-y-12">
                        <div>
                            <span class="font-label-caps text-primary mb-2 block">SOLECRAFT BESPOKE</span>
                            <h2 class="font-h1 text-black">CRAFT YOUR DNA</h2>
                        </div>
                        
                        <!-- 🎨 Color Swatches -->
                        <div>
                            <p class="font-label-caps text-zinc-500 mb-6">PRIMARY COLORWAY</p>
                            <div class="flex flex-wrap gap-4">
                                ${[
                                    { color: '#ffffff', name: 'white.png' },
                                    { color: '#808080', name: 'grey.png' },
                                    { color: '#ff0000', name: 'bloody_red.png' },
                                    { color: '#00ccff', name: 'neon_blue.png' },
                                    { color: '#ff8800', name: 'neon_orange.png' },
                                    { color: '#cc00ff', name: 'neon_voilet.png' },
                                    { color: '#556b2f', name: 'olive.png' }
                                ].map(c => `
                                    <button onclick="Features.customizer.updateColor('${c.color}', '${c.name}')" 
                                        class="w-12 h-12 rounded-full border-4 border-white shadow-lg transition-transform hover:scale-110 active:scale-95" 
                                        style="background-color: ${c.color}"></button>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Laces -->
                        <div>
                            <p class="font-label-caps text-zinc-500 mb-6">LACE TYPE</p>
                            <div class="grid grid-cols-2 gap-4">
                                <button onclick="Features.customizer.updatePart('laces', 'Reflective Para')" class="p-4 border border-zinc-200 text-left hover:border-black transition-all">
                                    <p class="text-xs font-bold text-black uppercase">REFLECTIVE PARA</p>
                                    <p class="text-[10px] text-zinc-400">High-Vis Tech</p>
                                </button>
                                <button onclick="Features.customizer.updatePart('laces', 'Classic Flat')" class="p-4 border border-black bg-black text-white text-left transition-all">
                                    <p class="text-xs font-bold uppercase">CLASSIC FLAT</p>
                                    <p class="text-[10px] opacity-60">Standard Issue</p>
                                </button>
                            </div>
                        </div>

                        <!-- Sole -->
                        <div>
                            <p class="font-label-caps text-zinc-500 mb-6">TRACTION ENGINE</p>
                            <select onchange="Features.customizer.updatePart('sole', this.value)" class="w-full p-4 bg-transparent border border-zinc-200 font-label-caps text-xs focus:border-primary outline-none">
                                <option>VIBRAM MEGA-GRIP</option>
                                <option>CARBON PLATE X1</option>
                                <option>NITROGEN CLOUD</option>
                            </select>
                        </div>

                        <button onclick="Features.oneClickBuy.simulate()" class="w-full bg-black text-white py-6 font-display font-bold uppercase tracking-widest hover:bg-primary transition-all">
                            BUILD & ORDER CUSTOM
                        </button>
                    </div>
                </div>
            `;
        },

        updateColor(color, filename) {
            const img = document.getElementById('custom-shoe-img');
            const bg = document.getElementById('custom-shoe-bg');
            const specName = document.getElementById('custom-spec-name');
            
            if (img) {
                img.style.opacity = '0.5';
                img.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    img.src = `/shoe_customizer/${encodeURIComponent(filename)}`;
                    img.style.opacity = '1';
                    img.style.transform = 'scale(1)';
                    img.style.filter = `drop-shadow(0 0 30px ${color}44)`;
                }, 200);
            }
            if (bg) bg.style.backgroundColor = color;
            if (specName) specName.textContent = `APEX-01 ${filename.split('.')[0].toUpperCase()}`;
        },

        updatePart(part, value) {
            // Visual feedback only
            const buttons = event.currentTarget.parentElement.querySelectorAll('button');
            buttons.forEach(b => b.classList.remove('bg-black', 'text-white', 'border-black'));
            event.currentTarget.classList.add('bg-black', 'text-white', 'border-black');
            
            // Notification
            const toast = document.createElement('div');
            toast.className = 'fixed top-24 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-3 rounded-full font-label-caps text-[10px] z-[150] animate-in slide-in-from-top-4 duration-300 shadow-2xl';
            toast.innerHTML = `UPDATED ${part.toUpperCase()}: ${value.toUpperCase()}`;
            document.body.appendChild(toast);
            setTimeout(() => {
                toast.classList.add('animate-out', 'fade-out', 'duration-500');
                setTimeout(() => toast.remove(), 500);
            }, 2000);
        }
    },

    // 🧠 3. Smart Recommendation Cards
    smartRecommendations: {
        init() {
            const tags = ["🔥 TRENDING", "⚡ BEST SELLER", "💎 PREMIUM", "📈 POPULAR"];
            document.querySelectorAll('.group.border, .catalog-card').forEach(card => {
                const badge = card.querySelector('span.absolute');
                if (!badge) {
                    const tag = tags[Math.floor(Math.random() * tags.length)];
                    const newBadge = document.createElement('span');
                    newBadge.className = 'absolute top-4 left-4 bg-black text-white font-label-caps px-2 py-1 text-[9px] z-10';
                    newBadge.textContent = tag;
                    const container = card.querySelector('.aspect-square, .card-image');
                    if (container) container.appendChild(newBadge);
                }
            });
        }
    },

    // 🧭 7. Mood-Based Shopping
    moodShopping: {
        init() {
            const container = document.getElementById('mood-container');
            if (!container) return;

            container.innerHTML = `
                <div class="mb-12">
                    <p class="font-label-caps text-zinc-500 mb-4">SHOP BY MOOD</p>
                    <div class="flex gap-4">
                        ${[
                            { id: 'chill', label: '😎 CHILL MODE', color: 'bg-blue-500' },
                            { id: 'active', label: '🏃 ACTIVE MODE', color: 'bg-orange-500' },
                            { id: 'luxury', label: '👑 LUXURY MODE', color: 'bg-purple-500' }
                        ].map(mood => `
                            <button onclick="Features.moodShopping.applyMood('${mood.id}')" 
                                class="mood-btn flex-1 py-4 border border-zinc-100 hover:border-black transition-all font-display font-bold text-[10px] tracking-widest relative overflow-hidden group">
                                <span class="relative z-10">${mood.label}</span>
                                <div class="absolute inset-0 ${mood.color} translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-10"></div>
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
        },

        applyMood(mood) {
            // Simulated filtering
            const cards = document.querySelectorAll('.catalog-card, .group.border');
            cards.forEach(card => {
                card.classList.add('animate-out', 'fade-out', 'scale-95', 'duration-300');
                setTimeout(() => {
                    card.classList.remove('animate-out', 'fade-out', 'scale-95');
                    card.classList.add('animate-in', 'fade-in', 'scale-100');
                }, 300);
            });
            
            // Visual feedback
            document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('border-black', 'bg-black/5'));
            event.currentTarget.classList.add('border-black', 'bg-black/5');
        }
    },

    // ❤️ 13. Wishlist with Emotion Tags
    wishlist: {
        items: JSON.parse(localStorage.getItem('solecraft_wishlist')) || [],
        emotions: [
            { label: "🔥 Want Now", color: "bg-red-500" },
            { label: "💭 Maybe Later", color: "bg-zinc-400" },
            { label: "💸 Waiting for Sale", color: "bg-green-500" }
        ],

        init() {
            // Hijack wishlist buttons
            document.querySelectorAll('button, a').forEach(btn => {
                if (btn.textContent.toLowerCase().includes('wishlist') || btn.classList.contains('wishlist-btn')) {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        this.showEmotionSelector(btn);
                    });
                }
            });
        },

        showEmotionSelector(btn) {
            const selector = document.createElement('div');
            selector.className = 'fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-300';
            selector.innerHTML = `
                <div class="bg-white p-8 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-500">
                    <h3 class="font-h3 text-black mb-6 uppercase text-center">Set Your Vibe</h3>
                    <div class="space-y-3">
                        ${this.emotions.map(emo => `
                            <button onclick="Features.wishlist.add('${emo.label}', '${emo.color}')" 
                                class="w-full flex items-center justify-between p-4 border border-zinc-100 hover:border-black transition-all group">
                                <span class="font-label-caps text-[10px] font-bold">${emo.label}</span>
                                <div class="w-2 h-2 rounded-full ${emo.color}"></div>
                            </button>
                        `).join('')}
                    </div>
                    <button onclick="this.parentElement.parentElement.remove()" class="w-full mt-6 text-zinc-400 font-label-caps text-[9px] uppercase tracking-widest hover:text-black">Cancel</button>
                </div>
            `;
            document.body.appendChild(selector);
        },

        add(tag, color) {
            const toast = document.createElement('div');
            toast.className = `fixed bottom-12 left-12 ${color} text-white px-6 py-4 shadow-2xl z-[250] animate-in slide-in-from-left-4 duration-500 flex items-center gap-4`;
            toast.innerHTML = `
                <span class="material-symbols-outlined">favorite</span>
                <div>
                    <p class="font-bold text-[10px] uppercase">SAVED TO WISHLIST</p>
                    <p class="text-[9px] opacity-80">${tag}</p>
                </div>
            `;
            document.body.appendChild(toast);
            
            document.querySelectorAll('.animate-in.fade-in.duration-300').forEach(el => el.remove());

            setTimeout(() => {
                toast.classList.add('animate-out', 'fade-out', 'slide-out-to-left-12', 'duration-500');
                setTimeout(() => toast.remove(), 500);
            }, 3000);
        }
    }
};

// Global Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Wait for Cart to be ready
    if (window.Cart) {
        Features.theme.init();
        Features.styleDNA.init();
        Features.floatingCart.init();
        Features.depthCards.init();
        Features.quickView.init();
        Features.scrollAnims.init();
        Features.visualSearch.init();
        Features.customizer.init();
        Features.smartRecommendations.init();
        Features.moodShopping.init();
        Features.wishlist.init();
    } else {
        setTimeout(() => document.dispatchEvent(new Event('DOMContentLoaded')), 100);
    }
});

window.Features = Features;
