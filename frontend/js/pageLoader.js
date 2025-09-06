// Page loader utility to load HTML pages dynamically

async function loadPage(pageName) {
    try {
        const response = await fetch(`pages/${pageName}.html`);
        if (!response.ok) {
            throw new Error(`Failed to load ${pageName} page`);
        }
        const html = await response.text();
        return html;
    } catch (error) {
        console.error('Error loading page:', error);
        return `<div class="container mt-5"><div class="alert alert-danger">Error loading ${pageName} page</div></div>`;
    }
}

// Initialize all pages on app load
async function initializePages() {
    const pageContainer = document.getElementById('pageContainer');
    
    // Load all pages
    const pages = ['login', 'signup', 'home', 'cart', 'dashboard', 'admin'];
    
    for (const page of pages) {
        const pageHtml = await loadPage(page);
        pageContainer.innerHTML += pageHtml;
    }
    
    // Add missing pages that aren't separate files yet
    pageContainer.innerHTML += `
        <!-- Add Product Page -->
        <div id="addProductPage" class="container mt-4" style="display:none">
            <div class="row justify-content-center">
                <div class="col-md-8">
                    <div class="card">
                        <div class="card-body">
                            <h3>Add New Product</h3>
                            <form onsubmit="addProduct(event)">
                                <div class="mb-3">
                                    <input type="text" class="form-control" placeholder="Product Title" required>
                                </div>
                                <div class="mb-3">
                                    <select class="form-select" required>
                                        <option value="">Select Category</option>
                                        <option value="Electronics">Electronics</option>
                                        <option value="Clothing">Clothing</option>
                                        <option value="Books">Books</option>
                                        <option value="Furniture">Furniture</option>
                                    </select>
                                </div>
                                <div class="mb-3">
                                    <textarea class="form-control" rows="3" placeholder="Description" required></textarea>
                                </div>
                                <div class="mb-3">
                                    <input type="number" class="form-control" placeholder="Price" required>
                                </div>
                                <div class="mb-3">
                                    <button type="button" class="btn btn-outline-secondary">+ Add Image (Placeholder)</button>
                                </div>
                                <button type="submit" class="btn btn-success">Submit Listing</button>
                                <button type="button" class="btn btn-secondary ms-2" onclick="showPage('home')">Cancel</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- My Listings Page -->
        <div id="myListingsPage" class="container mt-4" style="display:none">
            <h3>My Listings</h3>
            <div id="myProductsGrid" class="row"></div>
        </div>
    `;
}