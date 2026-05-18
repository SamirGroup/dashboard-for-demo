// MedAdmin - Login JavaScript

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const loginError = document.getElementById('loginError');
    const rememberMeCheckbox = document.getElementById('rememberMe');

    const CORRECT_USERNAME = 'admin';
    const CORRECT_PASSWORD = 'admin123';

    // Toggle password visibility
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        const icon = togglePasswordBtn.querySelector('i');
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    });

    // Check session
    function checkSession() {
        const isLoggedIn = sessionStorage.getItem('medAdminLoggedIn') === 'true';
        const remembered = localStorage.getItem('medAdminRemembered') === 'true';
        
        if (isLoggedIn || remembered) {
            window.location.href = 'index.html';
        }
        
        const savedUsername = localStorage.getItem('medAdminUsername');
        if (savedUsername) {
            usernameInput.value = savedUsername;
            rememberMeCheckbox.checked = true;
        }
    }

    // Login form submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value;
        
        loginError.classList.remove('show');
        
        if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
            sessionStorage.setItem('medAdminLoggedIn', 'true');
            
            if (rememberMeCheckbox.checked) {
                localStorage.setItem('medAdminRemembered', 'true');
                localStorage.setItem('medAdminUsername', username);
            }
            
            const loginBtn = loginForm.querySelector('.btn-login');
            loginBtn.innerHTML = '<i class="fas fa-check"></i> Muvaffaqiyatli!';
            loginBtn.style.background = '#10b981';
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 800);
        } else {
            loginError.classList.add('show');
            loginForm.classList.add('shake');
            
            setTimeout(() => {
                loginForm.classList.remove('shake');
            }, 500);
            
            passwordInput.value = '';
            passwordInput.focus();
        }
    });

    // Clear error on input
    [usernameInput, passwordInput].forEach(input => {
        input.addEventListener('input', () => {
            loginError.classList.remove('show');
        });
    });

    checkSession();
});
