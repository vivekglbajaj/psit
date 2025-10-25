const API_BASE_URL = 'https://attendence-app-latest-m0g4.onrender.com/api';

document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const statusEl = document.getElementById('login-status');
    statusEl.textContent = 'Logging in...';
    statusEl.style.color = '#fff';

    const validUsername = "teacher";
    const validPassword = "password123"; 

    if (username === validUsername && password === validPassword) {
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('userRole', 'teacher');
        statusEl.textContent = 'Login successful! Redirecting...';
        statusEl.style.color = '#28a745';
        setTimeout(() => window.location.href = 'index.html', 1000);
    } else {
        statusEl.textContent = 'Invalid username or password.';
        statusEl.style.color = '#dc3545';
        sessionStorage.removeItem('isLoggedIn');
    }
});
