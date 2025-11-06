// ===== UPDATE CHARACTER COUNT =====
function updateCharCount(elementId, text, maxLength) {
    const count = text.length; // Get current length
    const counter = document.getElementById(elementId);
    
    if (counter) {
        counter.textContent = count; // Show count
        
        // Change color if near limit
        if (count > maxLength * 0.8) {
            counter.style.color = '#ff6b6b'; // Warning color
        } else {
            counter.style.color = '#999'; // Normal color
        }
        
        // Bold and red if exceeded
        if (count > maxLength) {
            counter.style.color = '#dc3545';
            counter.style.fontWeight = 'bold';
        }
    }
}

// ===== SHOW TOAST MESSAGE =====
function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message; // Set message
        toast.className = 'toast show'; // Show toast
        
        // Hide after 3 seconds
        setTimeout(() => {
            toast.className = 'toast';
        }, 3000);
    }
}

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('editNoteForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            const title = document.getElementById('title');
            const content = document.getElementById('content');
            
            if (!title || !content) return;
            
            // Check title is not empty
            if (!title.value.trim()) {
                e.preventDefault();
                showToast('Please enter a note title');
                title.focus();
                return;
            }
            
            // Check title length
            if (title.value.length > 50) {
                e.preventDefault();
                showToast('Title must be 50 characters or less');
                title.focus();
                return;
            }
            
            // Check content length
            if (content.value.length > 1000) {
                e.preventDefault();
                showToast('Content must be 1000 characters or less');
                content.focus();
                return;
            }
            
            // Show saving button
            const saveBtn = document.querySelector('.save-btn');
            if (saveBtn) {
                const originalText = saveBtn.innerHTML;
                saveBtn.innerHTML = '<span class="btn-icon">⏳</span>Saving...';
                saveBtn.disabled = true;
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    saveBtn.innerHTML = originalText;
                    saveBtn.disabled = false;
                }, 3000);
            }
        });
    }

    // ===== DARK MODE TOGGLE =====
    function toggleDarkMode() {
        document.body.classList.toggle('dark-mode'); // Turn dark mode on/off
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark); // Save choice
        showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled'); // Show toast
    }

    // Load saved dark mode
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }

    // Focus on title field
    const titleField = document.getElementById('title');
    if (titleField) {
        titleField.focus();
        titleField.select();
    }
    
    // Update initial character count
    updateCharCount('titleCount', document.getElementById('title')?.value || '', 50);
    updateCharCount('contentCount', document.getElementById('content')?.value || '', 1000);
});
