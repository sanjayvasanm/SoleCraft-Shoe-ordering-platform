// SOLECRAFT - Catalog Data and Logic
let filteredProducts = [...PRODUCTS];
let currentPage = 1;
const itemsPerPage = 12;

function renderProducts() {
    const grid = document.getElementById('product-grid');
    const countDisplay = document.getElementById('product-count');
    if (!grid) return;
    
    if (countDisplay) {
        countDisplay.textContent = `Showing ${filteredProducts.length} items`;
    }
    
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginated = filteredProducts.slice(start, end);
    
    if (filteredProducts.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-20 text-center border border-dashed border-black/10">
                <p class="text-on-surface-variant uppercase font-label-caps tracking-widest">No products match your filters</p>
                <button onclick="resetFilters()" class="mt-4 text-primary-container font-label-caps underline">Reset All Filters</button>
            </div>
        `;
    } else {
        grid.innerHTML = paginated.map(product => `
            <div class="group flex flex-col cursor-pointer" onclick="location.href='pdp.html?id=${product.id}'">
                <div class="relative aspect-square mb-6 overflow-hidden bg-surface-container-low border border-black/5">
                    <img alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="${product.image}"/>
                    ${product.isNew ? `
                        <div class="absolute top-4 left-4 bg-primary-container text-white px-3 py-1 font-label-caps text-[10px] uppercase tracking-tighter">
                            New Arrival
                        </div>
                    ` : ''}
                </div>
                <div class="space-y-1">
                    <div class="flex justify-between items-start">
                        <h3 class="font-h3 text-h3 text-black uppercase leading-tight">${product.name}</h3>
                        <span class="font-body-lg text-body-lg text-primary-container">₹${product.price.toLocaleString()}</span>
                    </div>
                    <p class="font-label-caps text-[11px] text-on-surface-variant uppercase tracking-widest">${product.tech}</p>
                </div>
                <button class="add-to-cart-btn mt-6 w-full py-4 bg-primary-container text-white font-label-caps text-sm uppercase font-bold hover:bg-indigo-400 transition-colors active:scale-[0.98]" 
                    data-name="${product.name}" data-price="₹${product.price.toLocaleString()}" data-image="${product.image}">
                    Add to Cart
                </button>
            </div>
        `).join('');
    }
    
    // Update pagination UI
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
    document.getElementById('page-info').textContent = `${currentPage} / ${totalPages}`;
    
    // Re-bind cart buttons
    if (window.Cart) window.Cart.updateUI();
    bindAddToCartButtons();
}

function bindAddToCartButtons() {
    const addButtons = document.querySelectorAll('.add-to-cart-btn');
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const name = btn.getAttribute('data-name');
            const price = btn.getAttribute('data-price');
            const image = btn.closest('.group')?.querySelector('img')?.getAttribute('src');
            if (window.Cart) window.Cart.add({ name, price, image });
            
            const originalText = btn.textContent;
            btn.textContent = 'ADDED!';
            btn.classList.add('bg-green-600');
            setTimeout(() => {
                btn.textContent = originalText;
                btn.classList.remove('bg-green-600');
            }, 1000);
        });
    });
}

function applyFilters() {
    const categories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
    const brands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(cb => cb.value);
    const techs = Array.from(document.querySelectorAll('.tech-filter.active')).map(btn => btn.getAttribute('data-tech'));
    const maxPrice = parseInt(document.getElementById('price-range').value);
    
    filteredProducts = PRODUCTS.filter(p => {
        const catMatch = categories.length === 0 || categories.includes(p.category);
        const brandMatch = brands.length === 0 || brands.includes(p.brand);
        const techMatch = techs.length === 0 || techs.includes(p.tech);
        const priceMatch = p.price <= maxPrice;
        return catMatch && brandMatch && techMatch && priceMatch;
    });
    
    currentPage = 1;
    renderProducts();
}

function resetFilters() {
    document.querySelectorAll('input[name="category"]').forEach(cb => cb.checked = false);
    document.querySelectorAll('input[name="brand"]').forEach(cb => cb.checked = false);
    document.querySelectorAll('.tech-filter').forEach(btn => btn.classList.remove('active', 'bg-white', 'text-black'));
    const priceRange = document.getElementById('price-range');
    priceRange.value = 25000;
    document.getElementById('price-display').textContent = '₹25,000+';
    applyFilters();
}

function applySorting(sortType) {
    switch(sortType) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.isNew - a.isNew);
            break;
    }
    renderProducts();
}

document.addEventListener('DOMContentLoaded', () => {
    // Checkboxes
    document.querySelectorAll('input[name="category"]').forEach(cb => {
        cb.addEventListener('change', applyFilters);
    });

    // Brand Checkboxes
    document.querySelectorAll('input[name="brand"]').forEach(cb => {
        cb.addEventListener('change', applyFilters);
    });
    
    // Tech Filters
    document.querySelectorAll('.tech-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            // Toggle active styles if needed
            applyFilters();
        });
    });
    
    // Price Range
    const priceRange = document.getElementById('price-range');
    const priceDisplay = document.getElementById('price-display');
    priceRange.addEventListener('input', () => {
        priceDisplay.textContent = `₹${parseInt(priceRange.value).toLocaleString()}${priceRange.value == 25000 ? '+' : ''}`;
        applyFilters();
    });
    
    // Pagination
    document.getElementById('prev-page').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderProducts();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    document.getElementById('next-page').addEventListener('click', () => {
        const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderProducts();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    // Sort Menu
    const sortBtn = document.getElementById('sort-btn');
    const sortMenu = document.getElementById('sort-menu');
    if (sortBtn) {
        sortBtn.addEventListener('click', () => sortMenu.classList.toggle('hidden'));
    }
    
    document.querySelectorAll('.sort-option').forEach(opt => {
        opt.addEventListener('click', () => {
            const sortType = opt.getAttribute('data-sort');
            document.getElementById('current-sort').textContent = `Sort By: ${opt.textContent}`;
            applySorting(sortType);
            sortMenu.classList.add('hidden');
        });
    });

    renderProducts();
});

window.resetFilters = resetFilters;
