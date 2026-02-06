function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function clearCart() {
    localStorage.removeItem('cart');
}

document.addEventListener('DOMContentLoaded', () => {
    const orderSummary = document.getElementById('order-summary');
    const cart = getCart();
    if (orderSummary) {
        if (cart.length === 0) {
            orderSummary.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            let total = 0;
            orderSummary.innerHTML = '<h2>Order Summary</h2>';
            cart.forEach(item => {
                total += item.price * item.quantity;
                orderSummary.innerHTML += `<p>${item.name} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</p>`; 
            });
            orderSummary.innerHTML += `<h3>Total: $${total.toFixed(2)}</h3>`;
        }
    }
    const form = document.getElementById('checkout-form');
    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const order = {
                name: formData.get('name'),
                address: formData.get('address'),
                email: formData.get('email'),
                items: cart,
                date: new Date().toISOString()
            };
            localStorage.setItem('lastOrder', JSON.stringify(order));
            clearCart();
            window.location.href = 'confirmation.html';
        };
    }
}); 