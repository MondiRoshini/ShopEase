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

document.addEventListener('DOMContentLoaded', () => {
    const productList = document.getElementById('product-list');
    const searchBar = document.getElementById('searchBar');
    const filterCategory = document.getElementById('filter-category');
    const filterMinPrice = document.getElementById('filter-min-price');
    const filterMaxPrice = document.getElementById('filter-max-price');
    const filterRating = document.getElementById('filter-rating');
    const filterClear = document.getElementById('filter-clear');

    function renderProducts(filter = "") {
        let filtered = products.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()));
        // Category filter
        if (filterCategory && filterCategory.value) {
            filtered = filtered.filter(p => p.category === filterCategory.value);
        }
        // Price filter
        const minPrice = filterMinPrice && filterMinPrice.value ? parseFloat(filterMinPrice.value) : null;
        const maxPrice = filterMaxPrice && filterMaxPrice.value ? parseFloat(filterMaxPrice.value) : null;
        if (minPrice !== null) {
            filtered = filtered.filter(p => p.price >= minPrice);
        }
        if (maxPrice !== null) {
            filtered = filtered.filter(p => p.price <= maxPrice);
        }
        // Rating filter
        if (filterRating && filterRating.value) {
            const minRating = parseInt(filterRating.value);
            filtered = filtered.filter(p => p.rating >= minRating);
        }
        productList.innerHTML = '';
        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <h3>${product.name}</h3>
                <div class="rating">${'★'.repeat(product.rating || 4)}${'☆'.repeat(5 - (product.rating || 4))}</div>
                <p>$${product.price.toFixed(2)}</p>
                <button class="add-cart-btn" data-id="${product.id}">Add to Cart</button>
                <button class="view-details-btn" onclick="window.location.href='product.html?id=${product.id}'">View Details</button>
            `;
            productList.appendChild(card);
        });
        document.querySelectorAll('.add-cart-btn').forEach(btn => {
            btn.onclick = (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                const prod = products.find(p => p.id === id);
                let cart = getCart();
                const existing = cart.find(item => item.id === id);
                if (existing) {
                    existing.quantity += 1;
                } else {
                    cart.push({ ...prod, quantity: 1 });
                }
                setCart(cart);
                updateCartCount();
            };
        });
    }

    if (productList) {
        renderProducts();
        if (searchBar) {
            searchBar.addEventListener('input', (e) => {
                renderProducts(e.target.value);
            });
        }
        if (filterCategory) filterCategory.addEventListener('change', () => renderProducts(searchBar.value));
        if (filterMinPrice) filterMinPrice.addEventListener('input', () => renderProducts(searchBar.value));
        if (filterMaxPrice) filterMaxPrice.addEventListener('input', () => renderProducts(searchBar.value));
        if (filterRating) filterRating.addEventListener('change', () => renderProducts(searchBar.value));
        if (filterClear) filterClear.addEventListener('click', () => {
            if (filterCategory) filterCategory.value = '';
            if (filterMinPrice) filterMinPrice.value = '';
            if (filterMaxPrice) filterMaxPrice.value = '';
            if (filterRating) filterRating.value = '';
            renderProducts(searchBar.value);
        });
    }
    updateCartCount();
}); 