// Authentication Logic

// Load users from localStorage
function getUsers() {
    const users = localStorage.getItem('sineosusers');
    return users ? JSON.parse(users) : {};
}

// Save users to localStorage
function saveUsers(users) {
    localStorage.setItem('sineosusers', JSON.stringify(users));
}

// Login Handler
function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    if (!username || !password) {
        alert('Please enter username and password');
        return;
    }

    const users = getUsers();

    if (users[username] && users[username] === password) {
        if (rememberMe) {
            localStorage.setItem('lastUser', username);
        }
        localStorage.setItem('currentUser', username);
        window.location.href = 'desktop.html';
    } else {
        alert('Invalid username or password');
    }
}

// Create Account Handler
function createAccount() {
    const username = document.getElementById('newUsername').value.trim();
    const password = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (!username || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    if (password.length < 4) {
        alert('Password must be at least 4 characters');
        return;
    }

    const users = getUsers();

    if (users[username]) {
        alert('Username already exists');
        return;
    }

    users[username] = password;
    saveUsers(users);
    alert('Account created successfully! You can now sign in.');
    toggleSignup();
}

// Toggle Signup Modal
function toggleSignup(event) {
    if (event) {
        event.preventDefault();
    }
    const modal = document.getElementById('signupModal');
    modal.style.display = modal.style.display === 'none' ? 'flex' : 'none';
    
    if (modal.style.display === 'flex') {
        document.getElementById('newUsername').focus();
    }
}

// Auto-fill last user if remembered
window.addEventListener('DOMContentLoaded', () => {
    const lastUser = localStorage.getItem('lastUser');
    if (lastUser) {
        document.getElementById('username').value = lastUser;
        document.getElementById('rememberMe').checked = true;
        document.getElementById('password').focus();
    }
});

// Enter key support
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const modal = document.getElementById('signupModal');
        if (modal && modal.style.display === 'flex') {
            createAccount();
        } else {
            handleLogin();
        }
    }
});