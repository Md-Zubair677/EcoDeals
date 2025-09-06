// Authentication functions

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
    
    // Check if input is email or username
    let user;
    if (validateEmail(emailOrUsername)) {
        user = users.find(u => u.email === emailOrUsername);
    } else {
        user = users.find(u => u.username === emailOrUsername);
    }
    
    if (!user) {
        showError('loginError', 'No account found with this email or username');
        return;
    }
    
    // Verify password
    if (user.password !== simpleHash(password)) {
        showError('loginError', 'Invalid password. Please try again.');
        return;
    }
    
    // Successful login
    currentUser = user.username;
    document.getElementById('loginBtn').style.display = 'none';
    document.getElementById('logoutBtn').style.display = 'block';
    document.getElementById('adminBtn').style.display = 'block';
    document.getElementById('cartBtn').style.display = 'block';
    
    // Show user-specific buttons
    document.getElementById('myListingsBtn').style.display = 'inline-block';
    document.getElementById('dashboardBtn').style.display = 'inline-block';
    document.getElementById('adminPanelBtn').style.display = 'inline-block';
    
    document.getElementById('loginForm').reset();
    showPage('home');
    alert('Login successful! Welcome back, ' + user.username);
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
    
    // Check username uniqueness
    if (users.find(u => u.username === username)) {
        showError('signupError', 'Username already exists. Please choose a different one.');
        return;
    }
    
    // Validate email
    if (!validateEmail(email)) {
        showError('signupError', 'Please enter a valid email address');
        return;
    }
    
    // Check email uniqueness
    if (users.find(u => u.email === email)) {
        showError('signupError', 'Email already registered. Please use a different email or login.');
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
    
    // Create new user
    const newUser = {
        username: username,
        email: email,
        password: simpleHash(password),
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    
    // Clear form and show success
    document.getElementById('signupForm').reset();
    showSuccess('signupSuccess', 'Account created successfully! You can now login.');
    
    setTimeout(() => {
        showPage('login');
    }, 2000);
}

function logout() {
    currentUser = null;
    document.getElementById('loginBtn').style.display = 'block';
    document.getElementById('logoutBtn').style.display = 'none';
    document.getElementById('adminBtn').style.display = 'none';
    document.getElementById('cartBtn').style.display = 'none';
    
    // Hide user-specific buttons
    document.getElementById('myListingsBtn').style.display = 'none';
    document.getElementById('dashboardBtn').style.display = 'none';
    document.getElementById('adminPanelBtn').style.display = 'none';
    
    showPage('login');
}