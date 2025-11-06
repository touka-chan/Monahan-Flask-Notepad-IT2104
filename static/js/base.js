// ===== DARK MODE FUNCTIONS =====
function toggleDarkMode() {
    const body = document.body;
    const toggleIcon = document.querySelector('.toggle-icon');
    
    body.classList.toggle('dark-mode');
    
    // update icon and save theme
    if (body.classList.contains('dark-mode')) {
        toggleIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
        localStorage.setItem('mode', 'dark');
    } else {
        toggleIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
        localStorage.setItem('mode', 'light');
    }
}

// ===== MAIN INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Load theme
    const savedTheme = localStorage.getItem('theme') || localStorage.getItem('mode');
    const toggleIcon = document.querySelector('.toggle-icon');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (toggleIcon) toggleIcon.textContent = '☀️';
    } else if (toggleIcon) {
        toggleIcon.textContent = '🌙';
    }
    // ===== LOGIN FORM LOADING =====
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function() {
            const submitButton = this.querySelector('.btn-login');
            if (submitButton) {
                submitButton.innerHTML = 'Logging in...';
                submitButton.disabled = true;
            }
        });
    }
    
    // ===== FORGOT PASSWORD FORMS =====
    const forgotForm = document.getElementById('forgotForm');
    const resetForm = document.getElementById('resetForm');
    
    if (forgotForm) {
        forgotForm.addEventListener('submit', function() {
            const submitButton = this.querySelector('.submit-btn');
            if (submitButton) {
                const btnText = submitButton.querySelector('.btn-text');
                const btnLoader = submitButton.querySelector('.btn-loader');
                
                if (btnText) btnText.style.display = 'none';
                if (btnLoader) btnLoader.style.display = 'flex';
                submitButton.disabled = true;
            }
        });
    }
    
    if (resetForm) {
        resetForm.addEventListener('submit', function() {
            const submitButton = this.querySelector('.submit-btn');
            if (submitButton) {
                const btnText = submitButton.querySelector('.btn-text');
                const btnLoader = submitButton.querySelector('.btn-loader');
                
                if (btnText) btnText.style.display = 'none';
                if (btnLoader) btnLoader.style.display = 'flex';
                submitButton.disabled = true;
            }
        });
    }
    
    // ===== GENERAL FORM LOADING STATES =====
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function() {
            const submitButton = this.querySelector('button[type="submit"]');
            if (submitButton && !submitButton.disabled) {
                const originalText = submitButton.innerHTML;
                submitButton.innerHTML = 'Please wait...';
                submitButton.disabled = true;
                
                // Revert after 5 seconds if still on same page
                setTimeout(() => {
                    if (submitButton && submitButton.disabled) {
                        submitButton.innerHTML = originalText;
                        submitButton.disabled = false;
                    }
                }, 5000);
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const timerElement = document.getElementById('countdown-timer');
    const otpInput = document.getElementById('otp');
    let remainingSeconds = parseInt(timerElement.getAttribute('data-expires'));
    
    // ✅ TOAST FUNCTION ONLY - NO AUTO-CLOSE
    function closeOtpToast() {
        const toast = document.getElementById('otp-toast');
        if (toast) {
            toast.style.display = 'none';
            
            // Clear the session flag via AJAX
            fetch('/clear-otp-toast', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }
            }).catch(err => console.log('Failed to clear toast flag'));
        }
    }
    
    // ❌ WALANG AUTO-CLOSE TIMER - PERMANENT DISPLAY
    
    // ✅ TIMER FUNCTION - NO AUTO REDIRECT
    function updateTimer() {
        if (remainingSeconds <= 0) {
            timerElement.textContent = '00:00';
            timerElement.style.color = '#dc3545';
            
            // ❌ REMOVED: Auto redirect when expired
            return;
        }
        
        const minutes = Math.floor(remainingSeconds / 60);
        const seconds = remainingSeconds % 60;
        
        timerElement.textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Change color when less than 1 minute
        if (remainingSeconds < 60) {
            timerElement.style.color = '#dc3545';
        } else if (remainingSeconds < 120) {
            timerElement.style.color = '#ffc107';
        }
        
        remainingSeconds--;
    }
    
    // ✅ INITIALIZE
    function initialize() {
        // Start timer
        updateTimer();
        setInterval(updateTimer, 1000);
        
        // Only allow numbers in OTP input
        otpInput.addEventListener('input', function() {
            // Only allow numbers
            this.value = this.value.replace(/[^0-9]/g, '');
        });
    }
    
    // Start the initialization
    initialize();
});

// ===== GLOBAL FUNCTIONS =====
window.toggleDarkMode = toggleDarkMode;