function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function setCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cart = getCart();
    cartItems.innerHTML = '';
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>Price: $${item.price.toFixed(2)}</p>
            <p>Quantity: <input type='number' min='1' value='${item.quantity}' data-id='${item.id}' class='qty-input'></p>
            <button class='remove-btn' data-id='${item.id}'>Remove</button>
        `;
        cartItems.appendChild(div);
    });
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.onclick = (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            setCart(cart.filter(item => item.id !== id));
            renderCart();
        };
    });
    document.querySelectorAll('.qty-input').forEach(input => {
        input.onchange = (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            const qty = parseInt(e.target.value);
            const cart = getCart();
            const item = cart.find(i => i.id === id);
            if (item && qty > 0) {
                item.quantity = qty;
                setCart(cart);
                renderCart();
            }
        };
    });
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('cart-items')) {
        renderCart();
    }
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.onclick = () => {
            window.location.href = 'checkout.html';
        };
    }
}); 