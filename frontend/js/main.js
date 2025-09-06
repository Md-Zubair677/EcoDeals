// Main initialization file

document.addEventListener('DOMContentLoaded', async function() {
    // Initialize sample data
    products = [...sampleProducts];
    users = initializeDemoUsers();
    
    // Load all pages first
    await initializePages();
    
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
    
    // Initialize page from URL or default to login
    initializePageFromURL();
});