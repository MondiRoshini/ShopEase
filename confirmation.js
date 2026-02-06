document.addEventListener('DOMContentLoaded', () => {
    const details = document.getElementById('confirmation-details');
    const order = JSON.parse(localStorage.getItem('lastOrder'));
    if (!order) {
        details.innerHTML = '<p>No recent order found.</p>';
        return;
    }
    details.innerHTML = `<h2>Thank you, ${order.name}!</h2>
        <p>Your order has been placed.</p>
        <h3>Order Details:</h3>`; 
    order.items.forEach(item => {
        details.innerHTML += `<p>${item.name} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</p>`;
    });
    details.innerHTML += `<p><strong>Shipping to:</strong> ${order.address}</p>
        <p><strong>Email:</strong> ${order.email}</p>
        <p><strong>Date:</strong> ${new Date(order.date).toLocaleString()}</p>`;
}); 