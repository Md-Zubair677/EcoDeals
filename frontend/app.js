// Global state
let currentUser = null;
let products = [];
let cart = [];
let purchases = [];
let users = []; // Store registered users
let wishlist = []; // Store wishlist items
let userSessions = {}; // Store user-specific data

// Simple hash function for password security (use bcrypt in production)
function simpleHash(password) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32-bit integer
    }
    return hash.toString();
}

// Validation functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    // At least 8 chars, 1 number, 1 special char
    const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;
    return passwordRegex.test(password);
}

function validateUsername(username) {
    return username.length >= 3 && username.length <= 20 && /^[a-zA-Z0-9_]+$/.test(username);
}

function showError(elementId, message) {
    const errorDiv = document.getElementById(elementId);
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}

function showSuccess(elementId, message) {
    const successDiv = document.getElementById(elementId);
    successDiv.textContent = message;
    successDiv.style.display = 'block';
    setTimeout(() => {
        successDiv.style.display = 'none';
    }, 3000);
}

// Sample data
const sampleProducts = [
    // Electronics (10 items)
    {id: 1, title: "iPhone 12", category: "Electronics", price: 500, description: "Good condition", seller: "user1", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=600&fit=crop&crop=center", images: ["https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=600&fit=crop&crop=center", "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=600&fit=crop&crop=center", "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&h=600&fit=crop&crop=center"]},
    {id: 2, title: "MacBook Pro", category: "Electronics", price: 1200, description: "M1 chip, excellent performance", seller: "user2", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop&crop=center", images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop&crop=center", "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop&crop=center", "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop&crop=center"]},
    {id: 3, title: "Samsung Galaxy S21", category: "Electronics", price: 400, description: "Unlocked, great camera", seller: "user3", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&h=600&fit=crop&crop=center", images: ["https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&h=600&fit=crop&crop=center", "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&h=600&fit=crop&crop=center", "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=800&h=600&fit=crop&crop=center"]},
    {id: 4, title: "iPad Air", category: "Electronics", price: 350, description: "Perfect for work and entertainment", seller: "user1", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=600&fit=crop&crop=center"},
    {id: 5, title: "Sony Headphones", category: "Electronics", price: 150, description: "Noise cancelling, wireless", seller: "user2", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop&crop=center"},
    {id: 6, title: "Gaming Monitor", category: "Electronics", price: 300, description: "4K, 144Hz refresh rate", seller: "user3", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&h=600&fit=crop&crop=center"},
    {id: 7, title: "Wireless Mouse", category: "Electronics", price: 25, description: "Ergonomic design", seller: "user1", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=600&fit=crop&crop=center"},
    {id: 8, title: "Bluetooth Speaker", category: "Electronics", price: 80, description: "Portable, waterproof", seller: "user2", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop&crop=center"},
    {id: 9, title: "Smart Watch", category: "Electronics", price: 200, description: "Fitness tracking, GPS", seller: "user3", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop&crop=center"},
    {id: 10, title: "Webcam HD", category: "Electronics", price: 60, description: "1080p, perfect for meetings", seller: "user1", image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&h=600&fit=crop&crop=center"},
    
    // Clothing (10 items)
    {id: 11, title: "Winter Jacket", category: "Clothing", price: 50, description: "Warm and stylish", seller: "user2", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=600&fit=crop&crop=center"},
    {id: 12, title: "Denim Jeans", category: "Clothing", price: 40, description: "Classic blue, size 32", seller: "user3", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=600&fit=crop&crop=center"},
    {id: 13, title: "Cotton T-Shirt", category: "Clothing", price: 15, description: "Comfortable, size M", seller: "user1", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop&crop=center"},
    {id: 14, title: "Leather Boots", category: "Clothing", price: 120, description: "Genuine leather, size 10", seller: "user2", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&crop=center"},
    {id: 15, title: "Summer Dress", category: "Clothing", price: 35, description: "Floral pattern, size S", seller: "user3", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=600&fit=crop&crop=center"},
    {id: 16, title: "Wool Sweater", category: "Clothing", price: 45, description: "Cozy and warm, size L", seller: "user1", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=600&fit=crop&crop=center"},
    {id: 17, title: "Running Shoes", category: "Clothing", price: 80, description: "Lightweight, size 9", seller: "user2", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&crop=center"},
    {id: 18, title: "Baseball Cap", category: "Clothing", price: 20, description: "Adjustable, navy blue", seller: "user3", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&h=600&fit=crop&crop=center"},
    {id: 19, title: "Formal Shirt", category: "Clothing", price: 30, description: "White, size M, cotton", seller: "user1", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&h=600&fit=crop&crop=center"},
    {id: 20, title: "Yoga Pants", category: "Clothing", price: 25, description: "Stretchy, size M", seller: "user2", image: "https://images.unsplash.com/photo-1506629905607-d405d7d3b0d2?w=800&h=600&fit=crop&crop=center"},
    
    // Books (10 items)
    {id: 21, title: "JavaScript Guide", category: "Books", price: 20, description: "Complete programming guide", seller: "user1", image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&h=600&fit=crop&crop=center"},
    {id: 22, title: "Python Cookbook", category: "Books", price: 25, description: "Recipes for mastering Python", seller: "user3", image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=800&h=600&fit=crop&crop=center"},
    {id: 23, title: "Design Patterns", category: "Books", price: 30, description: "Software engineering classic", seller: "user2", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&crop=center"},
    {id: 24, title: "Clean Code", category: "Books", price: 28, description: "A handbook of agile software", seller: "user1", image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop&crop=center"},
    {id: 25, title: "The Alchemist", category: "Books", price: 12, description: "Paulo Coelho masterpiece", seller: "user3", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=600&fit=crop&crop=center"},
    {id: 26, title: "1984 by Orwell", category: "Books", price: 15, description: "Classic dystopian novel", seller: "user2", image: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=800&h=600&fit=crop&crop=center"},
    {id: 27, title: "React Handbook", category: "Books", price: 22, description: "Modern web development", seller: "user1", image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&h=600&fit=crop&crop=center"},
    {id: 28, title: "Atomic Habits", category: "Books", price: 18, description: "Build good habits, break bad ones", seller: "user3", image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=600&fit=crop&crop=center"},
    {id: 29, title: "Sapiens", category: "Books", price: 16, description: "A brief history of humankind", seller: "user2", image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&h=600&fit=crop&crop=center"},
    {id: 30, title: "Think and Grow Rich", category: "Books", price: 14, description: "Napoleon Hill classic", seller: "user1", image: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=800&h=600&fit=crop&crop=center"},
    
    // Furniture (10 items)
    {id: 31, title: "Office Chair", category: "Furniture", price: 80, description: "Ergonomic, adjustable height", seller: "user3", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&crop=center"},
    {id: 32, title: "Wooden Desk", category: "Furniture", price: 150, description: "Solid oak, spacious", seller: "user2", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop&crop=center"},
    {id: 33, title: "Bookshelf", category: "Furniture", price: 60, description: "5-tier, white finish", seller: "user1", image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&h=600&fit=crop&crop=center"},
    {id: 34, title: "Dining Table", category: "Furniture", price: 200, description: "Seats 6, mahogany wood", seller: "user3", image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800&h=600&fit=crop&crop=center"},
    {id: 35, title: "Sofa Set", category: "Furniture", price: 300, description: "3-seater, leather", seller: "user2", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop&crop=center"},
    {id: 36, title: "Coffee Table", category: "Furniture", price: 75, description: "Glass top, modern design", seller: "user1", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&crop=center"},
    {id: 37, title: "Wardrobe", category: "Furniture", price: 180, description: "3-door, mirror included", seller: "user3", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=center"},
    {id: 38, title: "Bed Frame", category: "Furniture", price: 120, description: "Queen size, wooden", seller: "user2", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop&crop=center"},
    {id: 39, title: "TV Stand", category: "Furniture", price: 90, description: "Fits 55 inch TV", seller: "user1", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&crop=center"},
    {id: 40, title: "Nightstand", category: "Furniture", price: 45, description: "2 drawers, oak finish", seller: "user3", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop&crop=center"},
    
    // Sports (10 items)
    {id: 41, title: "Football", category: "Sports", price: 1200, description: "Official size football", seller: "user1", image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&h=600&fit=crop&crop=center"},
    {id: 42, title: "Basketball", category: "Sports", price: 1500, description: "Indoor/outdoor basketball", seller: "user2", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=600&fit=crop&crop=center"},
    {id: 43, title: "Tennis Racket", category: "Sports", price: 3500, description: "Professional tennis racket", seller: "user3", image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop&crop=center"},
    {id: 44, title: "Yoga Mat", category: "Sports", price: 899, description: "Non-slip yoga mat", seller: "user1", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop&crop=center"},
    {id: 45, title: "Dumbbells", category: "Sports", price: 2500, description: "Set of 2 dumbbells", seller: "user2", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop&crop=center"},
    
    // Beauty (5 items)
    {id: 46, title: "Lipstick Set", category: "Beauty", price: 1599, description: "5 different shades", seller: "user3", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&h=600&fit=crop&crop=center"},
    {id: 47, title: "Face Cream", category: "Beauty", price: 2299, description: "Anti-aging face cream", seller: "user1", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=600&fit=crop&crop=center"},
    {id: 48, title: "Perfume", category: "Beauty", price: 3500, description: "Floral fragrance", seller: "user2", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=600&fit=crop&crop=center"},
    
    // Home & Garden (5 items)
    {id: 49, title: "Plant Pot", category: "Home", price: 799, description: "Ceramic plant pot", seller: "user3", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&h=600&fit=crop&crop=center"},
    {id: 50, title: "Garden Tools", category: "Home", price: 1899, description: "Set of garden tools", seller: "user1", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&crop=center"},
    
    // Toys (3 items)
    {id: 51, title: "Teddy Bear", category: "Toys", price: 899, description: "Soft plush teddy bear", seller: "user2", image: "https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?w=800&h=600&fit=crop&crop=center"},
    {id: 52, title: "Building Blocks", category: "Toys", price: 1299, description: "Educational building blocks", seller: "user3", image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=800&h=600&fit=crop&crop=center"}
];

// Password toggle functionality
function togglePassword(inputId, toggleIcon) {
    const passwordInput = document.getElementById(inputId);
    const isPassword = passwordInput.type === 'password';
    
    passwordInput.type = isPassword ? 'text' : 'password';
    toggleIcon.textContent = isPassword ? '🙈' : '👁️';
}

// Show/hide eye icon based on input content
function handlePasswordInput(inputId, toggleId) {
    const passwordInput = document.getElementById(inputId);
    const toggleIcon = document.querySelector(`[onclick*="${inputId}"]`);
    
    if (passwordInput.value.length > 0) {
        toggleIcon.style.display = 'block';
    } else {
        toggleIcon.style.display = 'none';
        passwordInput.type = 'password';
        toggleIcon.textContent = '👁️';
    }
}

// Photo upload handling
function handlePhotoUpload() {
    const photo1 = document.getElementById('photo1');
    const photo2 = document.getElementById('photo2');
    const photo3 = document.getElementById('photo3');
    
    [photo1, photo2, photo3].forEach((input, index) => {
        input.addEventListener('change', function(e) {
            const file = e.target.files[0];
            const previewDiv = document.getElementById(`photo${index + 1}Preview`);
            
            if (file) {
                // Validate file size (5MB)
                if (file.size > 5 * 1024 * 1024) {
                    alert('Image too large. Please use files under 5MB');
                    input.value = '';
                    return;
                }
                
                // Validate file type
                const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
                if (!validTypes.includes(file.type)) {
                    alert('Invalid file format. Please use JPG, PNG, or WEBP');
                    input.value = '';
                    return;
                }
                
                // Show preview
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewDiv.innerHTML = `<img src="${e.target.result}" class="img-thumbnail" style="max-width: 100px; max-height: 100px;">`;
                };
                reader.readAsDataURL(file);
            }
            
            updatePhotoCount();
        });
    });
}

function updatePhotoCount() {
    const photo1 = document.getElementById('photo1')?.files.length || 0;
    const photo2 = document.getElementById('photo2')?.files.length || 0;
    const photo3 = document.getElementById('photo3')?.files.length || 0;
    const total = photo1 + photo2 + photo3;
    
    const countSpan = document.getElementById('photoCount');
    if (countSpan) {
        countSpan.textContent = total;
        countSpan.parentElement.className = total === 3 ? 'text-success' : 'text-muted';
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    products = [...sampleProducts];
    
    // Load users from localStorage or use demo users
    const savedUsers = localStorage.getItem('ecodeals_users');
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    } else {
        // Add demo users for testing
        users = [
            {
                username: 'demo_user',
                email: 'demo@example.com',
                password: simpleHash('Demo123!'),
                createdAt: new Date(Date.now() - 86400000).toISOString()
            },
            {
                username: 'test_user',
                email: 'test@example.com', 
                password: simpleHash('Test123!'),
                createdAt: new Date(Date.now() - 172800000).toISOString()
            },
            {
                username: 'admin_user',
                email: 'admin@ecodeals.com',
                password: simpleHash('Admin123!'),
                createdAt: new Date(Date.now() - 259200000).toISOString()
            }
        ];
        localStorage.setItem('ecodeals_users', JSON.stringify(users));
    }
    
    // Add event listeners for password inputs
    document.getElementById('loginPassword').addEventListener('input', function() {
        handlePasswordInput('loginPassword');
    });
    
    document.getElementById('signupPassword').addEventListener('input', function() {
        handlePasswordInput('signupPassword');
    });
    
    document.getElementById('confirmPassword').addEventListener('input', function() {
        handlePasswordInput('confirmPassword');
    });
    
    // Initialize page from URL or default
    initializePageFromURL();
    
    // Initialize photo upload handlers
    setTimeout(() => {
        handlePhotoUpload();
    }, 100);
});

// Page navigation with history support
function showPage(page, addToHistory = true) {
    console.log('showPage called with:', page);
    
    // Hide all pages
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('signupPage').style.display = 'none';
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('addProductPage').style.display = 'none';
    document.getElementById('myListingsPage').style.display = 'none';
    document.getElementById('cartPage').style.display = 'none';
    document.getElementById('dashboardPage').style.display = 'none';
    document.getElementById('wishlistPage').style.display = 'none';
    document.getElementById('checkoutPage').style.display = 'none';
    
    // Show target page
    const targetPage = document.getElementById(page + 'Page');
    if (targetPage) {
        targetPage.style.display = 'block';
        console.log('Successfully showing:', page + 'Page');
    } else {
        console.error('Page element not found:', page + 'Page');
    }
    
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
        console.log('Displaying cart, items:', cart.length); // Debug log
        console.log('Cart page element found:', document.getElementById('cartPage')); // Debug log
        displayCart();
    } else if (page === 'dashboard') {
        displayDashboard();
    } else if (page === 'wishlist') {
        displayWishlist();
    } else if (page === 'checkout') {
        displayCheckoutItems();
    }
}

// Handle browser back/forward buttons
window.addEventListener('popstate', function(event) {
    if (event.state && event.state.page) {
        showPage(event.state.page, false);
    } else {
        // Default to home if no state
        showPage('home', false);
    }
});

// Initialize page from URL hash
function initializePageFromURL() {
    const hash = window.location.hash.substring(1); // Remove #
    const validPages = ['login', 'signup', 'home', 'addProduct', 'myListings', 'cart', 'dashboard', 'wishlist'];
    
    if (hash && validPages.includes(hash)) {
        showPage(hash, false);
    } else {
        // Default to login page
        showPage('login', false);
    }
}

// Authentication
function login(event) {
    event.preventDefault();
    
    const emailOrUsername = document.getElementById('loginEmailOrUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Clear previous errors
    document.getElementById('loginError').style.display = 'none';
    
    // Validate inputs
    if (emailOrUsername.length < 3) {
        showError('loginError', 'Please enter a valid email or username');
        return;
    }
    
    if (password.length < 6) {
        showError('loginError', 'Password must be at least 6 characters');
        return;
    }
    
    // Find user by email or username
    const user = users.find(u => 
        u.email === emailOrUsername || u.username === emailOrUsername
    );
    
    if (!user) {
        showError('loginError', 'User not found. Please check your email/username.');
        return;
    }
    
    // Check password
    if (user.password !== simpleHash(password)) {
        showError('loginError', 'Invalid password. Please try again.');
        return;
    }
    
    // Successful login
    currentUser = user.username;
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    // Load user-specific data
    loadUserData(user.username);
    
    document.getElementById('loginBtn').style.display = 'none';
    document.getElementById('cartBtn').style.display = 'block';
    document.getElementById('wishlistBtn').style.display = 'block';
    document.getElementById('userDropdown').style.display = 'block';
    
    // Update user display name
    document.getElementById('userDisplayName').textContent = user.username;
    document.getElementById('userNameHeader').textContent = user.username;
    
    // User-specific buttons now in profile dropdown
    
    document.getElementById('loginForm').reset();
    showPage('home');
}

function signup(event) {
    event.preventDefault();
    
    const username = document.getElementById('signupUsername').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Clear previous messages
    document.getElementById('signupError').style.display = 'none';
    document.getElementById('signupSuccess').style.display = 'none';
    
    // Validate username
    if (!validateUsername(username)) {
        showError('signupError', 'Username must be 3-20 characters and contain only letters, numbers, and underscores');
        return;
    }
    
    // Validate email
    if (!validateEmail(email)) {
        showError('signupError', 'Please enter a valid email address');
        return;
    }
    
    // Validate password
    if (!validatePassword(password)) {
        showError('signupError', 'Password must be at least 8 characters with 1 number and 1 special character (!@#$%^&*)');
        return;
    }
    
    // Confirm password match
    if (password !== confirmPassword) {
        showError('signupError', 'Passwords do not match. Please try again.');
        return;
    }
    
    // Check if username or email already exists
    const existingUser = users.find(u => u.username === username || u.email === email);
    if (existingUser) {
        showError('signupError', 'Username or email already exists. Please choose different ones.');
        return;
    }
    
    // Create new user
    const newUser = {
        username: username,
        email: email,
        password: simpleHash(password),
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('ecodeals_users', JSON.stringify(users));
    
    document.getElementById('signupForm').reset();
    showSuccess('signupSuccess', 'Account created successfully! You can now login.');
    setTimeout(() => {
        showPage('login');
    }, 2000);
}

function logout() {
    // Save user data before logout
    if (currentUser) {
        saveUserData(currentUser);
    }
    
    // Clear current session
    currentUser = null;
    cart = [];
    wishlist = [];
    purchases = [];
    
    document.getElementById('loginBtn').style.display = 'block';
    document.getElementById('cartBtn').style.display = 'none';
    document.getElementById('wishlistBtn').style.display = 'none';
    document.getElementById('userDropdown').style.display = 'none';
    
    // User-specific buttons now in profile dropdown
    
    // Reset counters
    updateCartCount();
    updateWishlistCount();
    
    showPage('login');
}

function saveUserData(username) {
    const userData = {
        cart: cart,
        wishlist: wishlist,
        purchases: purchases
    };
    localStorage.setItem(`userData_${username}`, JSON.stringify(userData));
}

function loadUserData(username) {
    const savedData = localStorage.getItem(`userData_${username}`);
    if (savedData) {
        const userData = JSON.parse(savedData);
        cart = userData.cart || [];
        wishlist = userData.wishlist || [];
        purchases = userData.purchases || [];
    } else {
        cart = [];
        wishlist = [];
        purchases = [];
    }
    
    updateCartCount();
    updateWishlistCount();
}

// Product management
function addProduct(event) {
    event.preventDefault();
    
    // Validate all 3 photos are uploaded
    const photo1 = document.getElementById('photo1').files[0];
    const photo2 = document.getElementById('photo2').files[0];
    const photo3 = document.getElementById('photo3').files[0];
    
    if (!photo1 || !photo2 || !photo3) {
        showOrderSuccess('Please upload all 3 required photos to continue', 1);
        return;
    }
    
    const form = event.target;
    const newProduct = {
        id: Date.now(),
        title: form[0].value,
        category: form[1].value,
        description: form[2].value,
        price: parseFloat(form[3].value),
        seller: currentUser,
        image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop&crop=center',
        images: [
            'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop&crop=center',
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&crop=center',
            'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop&crop=center'
        ]
    };
    products.push(newProduct);
    form.reset();
    
    // Reset photo previews and count
    document.getElementById('photo1Preview').innerHTML = '';
    document.getElementById('photo2Preview').innerHTML = '';
    document.getElementById('photo3Preview').innerHTML = '';
    updatePhotoCount();
    
    showPage('home');
}

function displayProducts(productsToShow) {
    const grid = document.getElementById('productGrid');
    const resultsCount = document.getElementById('resultsCount');
    const noResultsMessage = document.getElementById('noResultsMessage');
    const resultsHeader = document.getElementById('resultsHeader');
    
    grid.innerHTML = '';
    
    // Update results count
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
                    <div class="product-img d-flex align-items-center justify-content-center" style="background-image: url('${product.image}'); background-size: cover; background-position: center; cursor: pointer;" onclick="viewProduct(${product.id})">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h6 class="card-title">${product.title}</h6>
                        <p class="card-text text-muted small flex-grow-1">${product.description}</p>
                        <div class="mt-auto">
                            <p class="text-success fw-bold mb-2">₹${product.price}</p>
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
    
    // Update category counters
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
                        <p>₹${product.price}</p>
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
    showProductDetails(product);
}

function showProductDetails(product) {
    const detailsHTML = `
        <div class="modal fade" id="productModal" tabindex="-1">
            <div class="modal-dialog modal-xl">
                <div class="modal-content">
                    <div class="modal-header">
                        <h4 class="modal-title">${product.title}</h4>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-md-6">
                                <div id="productCarousel" class="carousel slide mb-3" data-bs-ride="carousel">
                                    <div class="carousel-inner">
                                        <div class="carousel-item active">
                                            <img src="${product.images ? product.images[0] : product.image}" class="d-block w-100" style="height: 400px; object-fit: cover;">
                                        </div>
                                        <div class="carousel-item">
                                            <img src="${product.images ? product.images[1] : product.image}" class="d-block w-100" style="height: 400px; object-fit: cover;">
                                        </div>
                                        <div class="carousel-item">
                                            <img src="${product.images ? product.images[2] : product.image}" class="d-block w-100" style="height: 400px; object-fit: cover;">
                                        </div>
                                    </div>
                                    <button class="carousel-control-prev" type="button" data-bs-target="#productCarousel" data-bs-slide="prev">
                                        <span class="carousel-control-prev-icon"></span>
                                    </button>
                                    <button class="carousel-control-next" type="button" data-bs-target="#productCarousel" data-bs-slide="next">
                                        <span class="carousel-control-next-icon"></span>
                                    </button>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="mb-3">
                                    <span class="badge bg-success">In Stock</span>
                                    <span class="badge bg-secondary ms-2">SKU: ${product.id}</span>
                                </div>
                                <h3 class="text-success mb-3">₹${product.price}</h3>
                                <div class="mb-3">
                                    <p><strong>Brand:</strong> Ecodeals</p>
                                    <p><strong>Category:</strong> ${product.category}</p>
                                    <p><strong>Seller:</strong> ${product.seller}</p>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label"><strong>Quantity:</strong></label>
                                    <select class="form-select w-25 d-inline" id="quantity">
                                        <option value="1">1</option>
                                        <option value="2">2</option>
                                        <option value="3">3</option>
                                        <option value="4">4</option>
                                        <option value="5">5</option>
                                        <option value="6">6</option>
                                        <option value="7">7</option>
                                        <option value="8">8</option>
                                        <option value="9">9</option>
                                        <option value="10">10</option>
                                        <option value="11">11</option>
                                        <option value="12">12</option>
                                        <option value="13">13</option>
                                        <option value="14">14</option>
                                        <option value="15">15</option>
                                        <option value="16">16</option>
                                        <option value="17">17</option>
                                        <option value="18">18</option>
                                        <option value="19">19</option>
                                        <option value="20">20</option>
                                    </select>
                                </div>
                                <div class="d-grid gap-2 mb-3">
                                    <button class="btn btn-success btn-lg" onclick="orderNow(${product.id})">🛒 Order Now</button>
                                    <button class="btn btn-outline-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                                    <button class="btn btn-outline-secondary" onclick="addToWishlist(${product.id})">❤️ Add to Wishlist</button>
                                </div>
                                <div class="mb-3">
                                    <small class="text-muted">🚚 Free shipping on orders over $50</small><br>
                                    <small class="text-muted">↩️ 30-day return policy</small>
                                </div>
                            </div>
                        </div>
                        <hr>
                        <div class="row">
                            <div class="col-12">
                                <h5>Product Description</h5>
                                <p>${product.description}</p>
                                <h6>Specifications</h6>
                                <ul>
                                    <li>Condition: Excellent</li>
                                    <li>Material: High Quality</li>
                                    <li>Warranty: 1 Year</li>
                                    <li>Shipping Weight: 2 lbs</li>
                                </ul>
                                <div class="mt-3">
                                    <span class="text-warning">⭐⭐⭐⭐⭐</span>
                                    <small class="text-muted ms-2">4.8/5 (24 reviews)</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('productModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', detailsHTML);
    
    // Show modal
    setTimeout(() => {
        const modal = new bootstrap.Modal(document.getElementById('productModal'));
        modal.show();
    }, 100);
}

function orderNow(id) {
    const product = products.find(p => p.id === id);
    const quantity = document.getElementById('quantity').value;
    
    // Clear cart and add selected product
    cart = [];
    for(let i = 0; i < quantity; i++) {
        cart.push(product);
    }
    
    updateCartCount();
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('productModal'));
    modal.hide();
    
    // Go directly to checkout
    showPage('checkout');
    displayCheckoutItems();
}

function addToWishlist(id) {
    const product = products.find(p => p.id === id);
    
    // Check if already in wishlist
    if (!wishlist.find(item => item.id === id)) {
        wishlist.push(product);
        updateWishlistCount();
        saveUserData(currentUser);
        showWishlistSuccess(product.title);
        
        // Navigate to wishlist page after 1 second
        setTimeout(() => {
            showPage('wishlist');
        }, 1000);
    }
}

function updateWishlistCount() {
    document.getElementById('wishlistCount').textContent = wishlist.length;
}

function showWishlistSuccess(productTitle) {
    const toast = document.createElement('div');
    toast.className = 'alert alert-info position-fixed d-flex align-items-center justify-content-center';
    toast.style.cssText = 'top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 9999; min-width: 350px; text-align: center; border-radius: 15px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);';
    toast.innerHTML = `
        <div>
            <div style="font-size: 2rem; margin-bottom: 10px;">❤️ ✓</div>
            <div>
                <strong>${productTitle}</strong><br>
                <small>Added to ❤️ Wishlist</small>
            </div>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 2000);
}

function displayWishlist() {
    const wishlistDiv = document.getElementById('wishlistItems');
    wishlistDiv.innerHTML = '';
    
    if (wishlist.length === 0) {
        wishlistDiv.innerHTML = `
            <div class="text-center py-5">
                <div style="font-size: 4rem; color: #ccc;">❤️</div>
                <h4 class="text-muted">Your wishlist is empty</h4>
                <p class="text-muted">Save items you love for later!</p>
                <button class="btn btn-success" onclick="showPage('home')">Start Shopping</button>
            </div>
        `;
        return;
    }
    
    wishlist.forEach((product, index) => {
        const item = `
            <div class="card mb-3">
                <div class="row g-0">
                    <div class="col-md-2">
                        <img src="${product.image}" class="img-fluid rounded-start" style="height: 100px; object-fit: cover;">
                    </div>
                    <div class="col-md-10">
                        <div class="card-body d-flex justify-content-between align-items-center">
                            <div>
                                <h6 class="card-title">${product.title}</h6>
                                <p class="text-success mb-0">₹${product.price}</p>
                                <small class="text-muted">${product.category}</small>
                            </div>
                            <div>
                                <button class="btn btn-success btn-sm me-2" onclick="addToCart(${product.id})">Add to 🛒</button>
                                <button class="btn btn-outline-danger btn-sm" onclick="removeFromWishlist(${index})">Remove</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        wishlistDiv.innerHTML += item;
    });
}

function removeFromWishlist(index) {
    const removedItem = wishlist[index];
    wishlist.splice(index, 1);
    updateWishlistCount();
    saveUserData(currentUser);
    displayWishlist();
    
    // Show removal confirmation
    const toast = document.createElement('div');
    toast.className = 'alert alert-info position-fixed';
    toast.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    toast.innerHTML = `${removedItem.title} removed from wishlist`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

function showOrderSuccess(productTitle, quantity = 1) {
    const successDiv = document.createElement('div');
    successDiv.className = 'alert alert-success position-fixed';
    successDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    successDiv.innerHTML = `${quantity > 1 ? quantity + 'x ' : ''}${productTitle} - Success!`;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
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

// Cart functionality
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const quantity = document.getElementById('quantity')?.value || 1;
    
    for(let i = 0; i < quantity; i++) {
        cart.push(product);
    }
    
    updateCartCount();
    saveUserData(currentUser);
    showCartSuccess(product.title, quantity);
    
    // Navigate to cart page after 1 second
    setTimeout(() => {
        showPage('cart');
    }, 1000);
}

function showCartSuccess(productTitle, quantity = 1) {
    const toast = document.createElement('div');
    toast.className = 'alert alert-success position-fixed d-flex align-items-center justify-content-center';
    toast.style.cssText = 'top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 9999; min-width: 350px; text-align: center; border-radius: 15px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);';
    toast.innerHTML = `
        <div>
            <div style="font-size: 2rem; margin-bottom: 10px;">🛍️ ✓</div>
            <div>
                <strong>${quantity}x ${productTitle}</strong><br>
                <small>Successfully added to 🛍️</small>
            </div>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 2000);
}

function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.length;
}

function displayCart() {
    console.log('displayCart called, cart length:', cart.length);
    const cartDiv = document.getElementById('cartItems');
    if (!cartDiv) {
        console.error('cartItems element not found');
        return;
    }
    cartDiv.innerHTML = '';
    
    if (cart.length === 0) {
        cartDiv.innerHTML = `
            <div class="text-center py-5">
                <div style="font-size: 4rem; color: #ccc;">🛒</div>
                <h4 class="text-muted">Your cart is empty. Start shopping!</h4>
                <p class="text-muted">Find something you love from our sustainable marketplace!</p>
                <div class="d-grid gap-2 col-6 mx-auto">
                    <button class="btn btn-success" onclick="showPage('home')">Continue Shopping</button>
                    <button class="btn btn-outline-primary" onclick="showPage('home'); setTimeout(() => filterByCategory('Electronics'), 100);">Browse Electronics</button>
                </div>
                <div class="mt-4">
                    <small class="text-muted">💡 Popular categories: Electronics, Clothing, Books, Furniture</small>
                </div>
            </div>
        `;
        updateCartSummary(0);
        return;
    }
    
    // Group items by product ID and count quantities
    const groupedCart = {};
    cart.forEach(product => {
        if (groupedCart[product.id]) {
            groupedCart[product.id].quantity += 1;
        } else {
            groupedCart[product.id] = { ...product, quantity: 1 };
        }
    });
    
    Object.values(groupedCart).forEach((product) => {
        const item = `
            <div class="card mb-3">
                <div class="row g-0">
                    <div class="col-md-2">
                        <img src="${product.image}" class="img-fluid rounded-start" style="height: 120px; object-fit: cover; width: 100%;">
                    </div>
                    <div class="col-md-10">
                        <div class="card-body">
                            <div class="row align-items-center">
                                <div class="col-md-6">
                                    <h6 class="card-title">${product.title}</h6>
                                    <p class="text-muted small">${product.category}</p>
                                    <p class="text-success fw-bold mb-0">₹${product.price}</p>
                                </div>
                                <div class="col-md-3">
                                    <div class="d-flex align-items-center">
                                        <button class="btn btn-outline-secondary btn-sm" onclick="decreaseQuantity(${product.id})">-</button>
                                        <span class="mx-3 fw-bold">${product.quantity}</span>
                                        <button class="btn btn-outline-secondary btn-sm" onclick="increaseQuantity(${product.id})">+</button>
                                    </div>
                                </div>
                                <div class="col-md-3 text-end">
                                    <p class="fw-bold mb-2">₹${product.price * product.quantity}</p>
                                    <button class="btn btn-success btn-sm mb-1" onclick="orderSingleItem(${product.id})">Order Now</button><br>
                                    <button class="btn btn-outline-danger btn-sm" onclick="removeAllFromCart(${product.id})">Remove</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        cartDiv.innerHTML += item;
    });
    
    const total = cart.reduce((sum, product) => sum + product.price, 0);
    updateCartSummary(total);
}

function updateCartSummary(subtotal) {
    const shipping = subtotal > 4150 ? 0 : 200;
    const total = subtotal + shipping;
    
    document.getElementById('cartSubtotal').textContent = `₹${subtotal}`;
    document.getElementById('shippingCost').textContent = shipping === 0 ? 'Free' : `₹${shipping}`;
    document.getElementById('cartTotal').textContent = `₹${total}`;
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (subtotal === 0) {
        checkoutBtn.disabled = true;
        checkoutBtn.textContent = 'Cart is Empty';
    } else {
        checkoutBtn.disabled = false;
        checkoutBtn.textContent = 'Proceed to Checkout';
    }
}

function increaseQuantity(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartCount();
    displayCart();
}

function decreaseQuantity(productId) {
    const index = cart.findIndex(p => p.id === productId);
    if (index !== -1) {
        cart.splice(index, 1);
        updateCartCount();
        displayCart();
    }
}

function removeAllFromCart(productId) {
    cart = cart.filter(p => p.id !== productId);
    updateCartCount();
    displayCart();
}

function orderSingleItem(productId) {
    const productInCart = cart.filter(p => p.id === productId);
    const quantity = productInCart.length;
    const product = products.find(p => p.id === productId);
    
    // Add to purchases
    purchases.push(...productInCart);
    
    // Remove from cart
    cart = cart.filter(p => p.id !== productId);
    updateCartCount();
    displayCart();
    
    // Show success popup
    const popup = document.createElement('div');
    popup.className = 'alert alert-success position-fixed d-flex align-items-center justify-content-center';
    popup.style.cssText = 'top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 9999; min-width: 350px; text-align: center; border-radius: 15px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);';
    popup.innerHTML = `
        <div>
            <div style="font-size: 2rem; margin-bottom: 10px;">✓ 🎉</div>
            <div>
                <strong>Order Placed Successfully!</strong><br>
                <small>${quantity}x ${product.title}</small>
            </div>
        </div>
    `;
    
    document.body.appendChild(popup);
    
    setTimeout(() => {
        popup.remove();
    }, 2500);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    displayCart();
}

function checkout() {
    if (cart.length === 0) {
        return;
    }
    
    // Navigate to checkout page
    showPage('checkout');
    displayCheckoutItems();
}

function displayCheckoutItems() {
    const checkoutDiv = document.getElementById('checkoutItems');
    const subtotal = cart.reduce((sum, product) => sum + product.price, 0);
    const shipping = 50;
    const tax = Math.round(subtotal * 0.18); // 18% GST
    const total = subtotal + shipping + tax;
    
    checkoutDiv.innerHTML = '';
    
    // Group items by product ID
    const groupedCart = {};
    cart.forEach(product => {
        if (groupedCart[product.id]) {
            groupedCart[product.id].quantity += 1;
        } else {
            groupedCart[product.id] = { ...product, quantity: 1 };
        }
    });
    
    Object.values(groupedCart).forEach(product => {
        checkoutDiv.innerHTML += `
            <div class="d-flex justify-content-between mb-2">
                <div>
                    <small>${product.title}</small><br>
                    <small class="text-muted">Qty: ${product.quantity}</small>
                </div>
                <small>₹${product.price * product.quantity}</small>
            </div>
        `;
    });
    
    document.getElementById('checkoutSubtotal').textContent = `₹${subtotal}`;
    document.getElementById('checkoutShipping').textContent = `₹${shipping}`;
    document.getElementById('checkoutTax').textContent = `₹${tax}`;
    document.getElementById('checkoutTotal').textContent = `₹${total}`;
}

function processOrder(event) {
    event.preventDefault();
    
    // Generate order number
    const orderNumber = 'ORD' + Date.now();
    const total = cart.reduce((sum, product) => sum + product.price, 0) + 50 + Math.round(cart.reduce((sum, product) => sum + product.price, 0) * 0.18);
    
    // Move cart to purchases
    purchases.push(...cart);
    cart = [];
    updateCartCount();
    saveUserData(currentUser);
    
    // Show success popup
    const popup = document.createElement('div');
    popup.className = 'alert alert-success position-fixed d-flex align-items-center justify-content-center';
    popup.style.cssText = 'top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 9999; min-width: 400px; text-align: center; border-radius: 15px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);';
    popup.innerHTML = `
        <div>
            <div style="font-size: 2rem; margin-bottom: 10px;">✓ 🎉</div>
            <div>
                <strong>Order Placed Successfully!</strong><br>
                <small>Order #${orderNumber} - Total: ₹${total}</small>
            </div>
        </div>
    `;
    
    document.body.appendChild(popup);
    
    setTimeout(() => {
        popup.remove();
        showPage('home');
    }, 3000);
}

// Search and filter
function searchProducts(query) {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const resultsHeader = document.getElementById('resultsHeader');
    
    let filtered = products;
    
    // Apply category filter first
    if (categoryFilter) {
        filtered = filtered.filter(p => p.category === categoryFilter);
    }
    
    // Apply search query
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
    
    // Update category dropdown
    document.getElementById('categoryFilter').value = category;
    
    let filtered = products;
    
    if (category) {
        filtered = filtered.filter(p => p.category === category);
        resultsHeader.textContent = `${category} Products`;
    } else {
        resultsHeader.textContent = 'All Products';
    }
    
    // Apply search if there's a query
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
    const categories = ['Electronics', 'Clothing', 'Books', 'Furniture', 'Sports', 'Beauty', 'Home', 'Toys'];
    
    categories.forEach(category => {
        const count = products.filter(p => p.category === category).length;
        const elementId = category.toLowerCase() + 'Count';
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = `${count} item${count !== 1 ? 's' : ''}`;
        }
    });
}

// Dashboard
function displayDashboard() {
    // Load current user data
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        const user = JSON.parse(savedUser);
        document.getElementById('dashUsername').value = user.username;
        document.getElementById('dashEmail').value = user.email;
        
        // Format and display member since date
        const memberDate = new Date(user.createdAt).toLocaleDateString();
        document.getElementById('dashMemberSince').value = memberDate;
        
        // Update stats
        const userProducts = products.filter(p => p.seller === user.username);
        document.getElementById('userProductCount').textContent = userProducts.length;
        document.getElementById('userPurchaseCount').textContent = purchases.length;
        document.getElementById('userCartCount').textContent = cart.length;
        
        // Load location data
        if (user.country) document.getElementById('dashCountry').value = user.country;
        if (user.state) document.getElementById('dashState').value = user.state;
        if (user.city) document.getElementById('dashCity').value = user.city;
    }
    
    const historyDiv = document.getElementById('purchaseHistory');
    historyDiv.innerHTML = '';
    
    if (purchases.length === 0) {
        historyDiv.innerHTML = '<p>No previous purchases</p>';
        return;
    }
    
    purchases.forEach(product => {
        const item = `
            <div class="card mb-2">
                <div class="card-body">
                    <h6>${product.title}</h6>
                    <p class="text-success">₹${product.price}</p>
                </div>
            </div>
        `;
        historyDiv.innerHTML += item;
    });
}

function updateProfile() {
    const country = document.getElementById('dashCountry').value;
    const state = document.getElementById('dashState').value;
    const city = document.getElementById('dashCity').value;
    
    // Save location data to localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        const user = JSON.parse(savedUser);
        user.country = country;
        user.state = state;
        user.city = city;
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Update users array
        const userIndex = users.findIndex(u => u.username === user.username);
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], country, state, city };
            localStorage.setItem('ecodeals_users', JSON.stringify(users));
        }
    }
}

function showOrderHistory() {
    showPage('dashboard');
    setTimeout(() => {
        document.querySelector('#purchaseHistory').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function showPurchaseHistory() {
    showPage('dashboard');
    setTimeout(() => {
        document.querySelector('#purchaseHistory').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

