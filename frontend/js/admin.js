// Admin and dashboard functions

function displayDashboard() {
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
                    <p class="text-success">$${product.price}</p>
                </div>
            </div>
        `;
        historyDiv.innerHTML += item;
    });
}

async function updateProfile() {
    const currentUserData = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    const profileData = {
        user_id: currentUserData.id,
        username: document.getElementById('dashUsername').value,
        email: document.getElementById('dashEmail').value,
        phone: document.getElementById('dashPhone').value,
        address: document.getElementById('dashAddress').value,
        locality: document.getElementById('dashLocality').value,
        state: document.getElementById('dashState').value,
        country: document.getElementById('dashCountry').value
    };
    
    try {
        const response = await fetch('update_profile.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(profileData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert('Profile updated successfully!');
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        alert('Network error. Please try again.');
    }
}

async function loadUserProfile() {
    const currentUserData = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    if (currentUserData.id) {
        try {
            const response = await fetch(`update_profile.php?user_id=${currentUserData.id}`);
            const result = await response.json();
            
            if (result.success) {
                const user = result.user;
                document.getElementById('dashUsername').value = user.username || '';
                document.getElementById('dashEmail').value = user.email || '';
                document.getElementById('dashPhone').value = user.phone || '';
                document.getElementById('dashAddress').value = user.address || '';
                document.getElementById('dashCountry').value = user.country || '';
                
                if (user.country) {
                    loadStates();
                    setTimeout(() => {
                        document.getElementById('dashState').value = user.state || '';
                        if (user.state) {
                            loadLocalities();
                            setTimeout(() => {
                                document.getElementById('dashLocality').value = user.locality || '';
                            }, 100);
                        }
                    }, 100);
                }
            }
        } catch (error) {
            console.error('Error loading profile:', error);
        }
    }
}

function displayEnrolledUsers() {
    const tableBody = document.getElementById('usersTableBody');
    const totalUsersSpan = document.getElementById('totalUsers');
    
    tableBody.innerHTML = '';
    totalUsersSpan.textContent = users.length;
    
    users.forEach((user, index) => {
        const registrationDate = new Date(user.createdAt).toLocaleDateString();
        const isCurrentUser = user.username === currentUser;
        
        const row = `
            <tr ${isCurrentUser ? 'class="table-primary"' : ''}>
                <td>${index + 1}</td>
                <td>
                    ${user.username} 
                    ${isCurrentUser ? '<span class="badge bg-success">You</span>' : ''}
                </td>
                <td>${user.email}</td>
                <td>${registrationDate}</td>
                <td>
                    <span class="badge bg-success">Active</span>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
    
    if (users.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="text-center">No users enrolled yet</td></tr>';
    }
}