// Navigation and routing functions

// Page navigation with history support
function showPage(page, addToHistory = true) {
    const pages = ['loginPage', 'signupPage', 'homePage', 'addProductPage', 'myListingsPage', 'cartPage', 'dashboardPage', 'adminPage'];
    pages.forEach(p => document.getElementById(p).style.display = 'none');
    document.getElementById(page + 'Page').style.display = 'block';
    
    // Add to browser history
    if (addToHistory) {
        history.pushState({ page: page }, '', `#${page}`);
    }
    
    if (page === 'home') {
        displayProducts(products);
        updateCategoryCounters();
    } else if (page === 'myListings') {
        displayMyListings();
    } else if (page === 'cart') {
        displayCart();
    } else if (page === 'dashboard') {
        displayDashboard();
        loadUserProfile();
    } else if (page === 'admin') {
        displayEnrolledUsers();
    }
}

// Handle browser back/forward buttons
window.addEventListener('popstate', function(event) {
    if (event.state && event.state.page) {
        showPage(event.state.page, false);
    } else {
        showPage('home', false);
    }
});

// Initialize page from URL hash
function initializePageFromURL() {
    const hash = window.location.hash.substring(1);
    const validPages = ['login', 'signup', 'home', 'addProduct', 'myListings', 'cart', 'dashboard', 'admin'];
    
    if (hash && validPages.includes(hash)) {
        showPage(hash, false);
    } else {
        showPage('login', false);
    }
}