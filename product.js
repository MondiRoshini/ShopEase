function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function setCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.textContent = count;
}

function getProductIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get('id'));
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    const productId = getProductIdFromUrl();
    const product = products.find(p => p.id === productId);
    const details = document.getElementById('product-details');
    if (!product) {
        details.innerHTML = '<p>Product not found.</p>';
        return;
    }
    details.innerHTML = `
        <div class="product-card" style="width:100%;max-width:500px;margin:auto;align-items:flex-start;">
            <img src="${product.image}" alt="${product.name}" style="width:100%;height:220px;object-fit:contain;">
            <h3>${product.name}</h3>
            <div class="rating">${'★'.repeat(product.rating || 4)}${'☆'.repeat(5 - (product.rating || 4))}</div>
            <p style="font-size:1.2rem;font-weight:bold;">$${product.price.toFixed(2)}</p>
            <p style="margin-bottom:1rem;">${product.description}</p>
            <button class="add-cart-btn" id="addToCartBtn">Add to Cart</button>
        </div>
    `;
    document.getElementById('addToCartBtn').onclick = () => { 
        let cart = getCart();
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        setCart(cart);
        updateCartCount();
        alert('Added to cart!');
    };
}); 