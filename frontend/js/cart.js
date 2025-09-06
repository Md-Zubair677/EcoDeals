// Cart functionality

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCartCount();
    alert('Added to cart!');
}

function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.length;
}

function displayCart() {
    const cartDiv = document.getElementById('cartItems');
    cartDiv.innerHTML = '';
    
    if (cart.length === 0) {
        cartDiv.innerHTML = '<p>Your cart is empty</p>';
        return;
    }
    
    cart.forEach((product, index) => {
        const item = `
            <div class="card mb-2">
                <div class="card-body d-flex justify-content-between">
                    <div>
                        <h6>${product.title}</h6>
                        <p class="text-success">$${product.price}</p>
                    </div>
                    <button class="btn btn-danger btn-sm" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
        `;
        cartDiv.innerHTML += item;
    });
    
    const total = cart.reduce((sum, product) => sum + product.price, 0);
    cartDiv.innerHTML += `<div class="mt-3"><strong>Total: $${total}</strong></div>`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    displayCart();
}

function checkout() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }
    purchases.push(...cart);
    cart = [];
    updateCartCount();
    alert('Purchase successful!');
    showPage('home');
}