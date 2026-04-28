// SOLECRAFT - PDP Dynamic Logic

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    if (!productId || isNaN(productId)) {
        // Fallback or redirect if no product ID
        console.log('No valid product ID found, showing default.');
        return;
    }

    const product = PRODUCTS.find(p => p.id === productId);

    if (product) {
        // Update Page Content
        document.title = `SOLECRAFT | ${product.name}`;
        
        const nameEl = document.getElementById('product-name');
        const priceEl = document.getElementById('product-price');
        const descEl = document.getElementById('product-description');
        const imageEl = document.getElementById('product-image');
        const categoryEl = document.getElementById('product-category');
        const addToCartBtn = document.getElementById('pdp-add-to-cart');

        if (nameEl) nameEl.textContent = product.name;
        if (priceEl) priceEl.textContent = `₹${product.price.toLocaleString()}`;
        if (imageEl) {
            imageEl.src = product.image;
            imageEl.alt = product.name;
        }
        if (categoryEl) {
            categoryEl.textContent = product.category === 'shoes' ? 'Elite Performance Series' : 
                                   product.category === 'accessories' ? 'Performance Accessories' : 'Premium Care Kit';
        }
        
        // Update Description (Optional: could add descriptions to PRODUCTS array)
        if (descEl) {
            descEl.textContent = `Experience the ultimate in ${product.tech.toLowerCase()} technology. The ${product.name} is engineered for peak performance and style, featuring ${product.tech} for maximum comfort and durability.`;
        }

        // Update Add to Cart Button
        if (addToCartBtn) {
            addToCartBtn.setAttribute('data-name', product.name);
            addToCartBtn.setAttribute('data-price', `₹${product.price.toLocaleString()}`);
            addToCartBtn.setAttribute('data-image', product.image);
        }
    }
});
