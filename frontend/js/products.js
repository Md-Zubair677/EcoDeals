// Product management functions

function addProduct(event) {
    event.preventDefault();
    const form = event.target;
    const newProduct = {
        id: Date.now(),
        title: form[0].value,
        category: form[1].value,
        description: form[2].value,
        price: parseFloat(form[3].value),
        seller: currentUser
    };
    products.push(newProduct);
    form.reset();
    alert('Product added successfully!');
    showPage('home');
}

function displayProducts(productsToShow) {
    const grid = document.getElementById('productGrid');
    const resultsCount = document.getElementById('resultsCount');
    const noResultsMessage = document.getElementById('noResultsMessage');
    
    grid.innerHTML = '';
    resultsCount.textContent = `${productsToShow.length} product${productsToShow.length !== 1 ? 's' : ''} found`;
    
    if (productsToShow.length === 0) {
        noResultsMessage.style.display = 'block';
        return;
    } else {
        noResultsMessage.style.display = 'none';
    }
    
    productsToShow.forEach(product => {
        const card = `
            <div class="col-lg-3 col-md-4 col-sm-6 mb-3">
                <div class="card product-card h-100 shadow-sm">
                    <div class="product-img d-flex align-items-center justify-content-center">
                        <span class="text-muted">📷 Image Placeholder</span>
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h6 class="card-title">${product.title}</h6>
                        <p class="card-text text-muted small flex-grow-1">${product.description}</p>
                        <div class="mt-auto">
                            <p class="text-success fw-bold mb-2">$${product.price}</p>
                            <div class="d-grid gap-1">
                                <button class="btn btn-outline-primary btn-sm" onclick="viewProduct(${product.id})">View Details</button>
                                <button class="btn btn-success btn-sm" onclick="addToCart(${product.id})">Add to Cart</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
    
    updateCategoryCounters();
}

function displayMyListings() {
    const myProducts = products.filter(p => p.seller === currentUser);
    const grid = document.getElementById('myProductsGrid');
    grid.innerHTML = '';
    
    myProducts.forEach(product => {
        const card = `
            <div class="col-md-4 mb-3">
                <div class="card">
                    <div class="product-img d-flex align-items-center justify-content-center">
                        <span class="text-muted">Image Placeholder</span>
                    </div>
                    <div class="card-body">
                        <h5>${product.title}</h5>
                        <p>$${product.price}</p>
                        <button class="btn btn-warning btn-sm" onclick="editProduct(${product.id})">Edit</button>
                        <button class="btn btn-danger btn-sm" onclick="deleteProduct(${product.id})">Delete</button>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

function viewProduct(id) {
    const product = products.find(p => p.id === id);
    alert(`Product: ${product.title}\nPrice: $${product.price}\nDescription: ${product.description}\nCategory: ${product.category}`);
}

function editProduct(id) {
    const newTitle = prompt('Enter new title:');
    if (newTitle) {
        const product = products.find(p => p.id === id);
        product.title = newTitle;
        displayMyListings();
    }
}

function deleteProduct(id) {
    if (confirm('Delete this product?')) {
        products = products.filter(p => p.id !== id);
        displayMyListings();
    }
}

function searchProducts(query) {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const resultsHeader = document.getElementById('resultsHeader');
    
    let filtered = products;
    
    if (categoryFilter) {
        filtered = filtered.filter(p => p.category === categoryFilter);
    }
    
    if (query && query.trim()) {
        filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase())
        );
        resultsHeader.textContent = `Search results for "${query}"`;
    } else {
        resultsHeader.textContent = categoryFilter ? `${categoryFilter} Products` : 'All Products';
    }
    
    displayProducts(filtered);
}

function filterByCategory(category) {
    const searchInput = document.getElementById('searchInput');
    const resultsHeader = document.getElementById('resultsHeader');
    
    document.getElementById('categoryFilter').value = category;
    
    let filtered = products;
    
    if (category) {
        filtered = filtered.filter(p => p.category === category);
        resultsHeader.textContent = `${category} Products`;
    } else {
        resultsHeader.textContent = 'All Products';
    }
    
    const query = searchInput.value.trim();
    if (query) {
        filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase())
        );
        resultsHeader.textContent = `Search results in ${category || 'All Categories'} for "${query}"`;
    }
    
    displayProducts(filtered);
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('resultsHeader').textContent = 'All Products';
    displayProducts(products);
}

function updateCategoryCounters() {
    const categories = ['Electronics', 'Clothing', 'Books', 'Furniture'];
    
    categories.forEach(category => {
        const count = products.filter(p => p.category === category).length;
        const elementId = category.toLowerCase() + 'Count';
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = `${count} item${count !== 1 ? 's' : ''}`;
        }
    });
}