// Global state and configuration
let currentUser = null;
let products = [];
let cart = [];
let purchases = [];
let users = [];

// Sample data
const sampleProducts = [
    {id: 1, title: "iPhone 12", category: "Electronics", price: 500, description: "Good condition", seller: "user1"},
    {id: 2, title: "Winter Jacket", category: "Clothing", price: 50, description: "Warm jacket", seller: "user2"},
    {id: 3, title: "JavaScript Book", category: "Books", price: 20, description: "Programming book", seller: "user1"},
    {id: 4, title: "Office Chair", category: "Furniture", price: 80, description: "Comfortable chair", seller: "user3"}
];

// Initialize demo users (will be populated after simpleHash is available)
const demoUsers = [];

// Function to initialize demo users
function initializeDemoUsers() {
    return [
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
            email: 'admin@ecofinds.com',
            password: simpleHash('Admin123!'),
            createdAt: new Date(Date.now() - 259200000).toISOString()
        }
    ];
}