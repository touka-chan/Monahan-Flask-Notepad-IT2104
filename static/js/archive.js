// Variable to store the action waiting for confirmation
let pendingAction = null;

// Toggle Dark Mode on/off
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode'); // Add or remove dark mode class
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark); // Save preference in localStorage

    // Change icon for dark/light mode
    const toggleIcon = document.querySelector('.toggle-icon');
    if (toggleIcon) {
        toggleIcon.textContent = isDark ? '☀️' : '🌙';
    }

    // Show toast notification
    showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled');
}

// Show confirmation modal for restore/delete actions
function confirmAction(actionType, button) {
    const modal = document.getElementById('confirmationModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const confirmBtn = document.getElementById('confirmAction');
    
    pendingAction = button; // Save the button clicked

    // Set modal content based on action type
    if (actionType === 'restore') {
        modalTitle.textContent = 'Restore Note';
        modalMessage.textContent = 'Are you sure you want to restore this note? It will be moved back to your main notes.';
        confirmBtn.textContent = 'Restore';
        confirmBtn.className = 'modal-btn confirm-btn restore';
    } else if (actionType === 'delete') {
        modalTitle.textContent = 'Delete Permanently';
        modalMessage.textContent = 'Are you sure you want to delete this note permanently? This action cannot be undone.';
        confirmBtn.textContent = 'Delete';
        confirmBtn.className = 'modal-btn confirm-btn';
    }

    modal.style.display = 'block'; // Show modal
    return false; // Prevent default form action
}

// Close the modal
function closeModal() {
    const modal = document.getElementById('confirmationModal');
    modal.style.display = 'none';
    pendingAction = null; // Reset pending action
}

// Execute the confirmed action (submit form)
function executeAction() {
    if (pendingAction) {
        const form = pendingAction.closest('form');
        if (form) {
            form.submit();
        }
    }
    closeModal(); // Close modal after action
}

// Show a toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.className = 'toast show';
        setTimeout(() => {
            toast.className = 'toast'; // Hide toast after 3 seconds
        }, 3000);
    }
}

// Calculate how many days old the oldest archived note is
function calculateOldestNoteAge() {
    const noteCards = document.querySelectorAll('.archive-card');
    if (noteCards.length === 0) return;

    let oldestDate = new Date();
    noteCards.forEach(card => {
        const dateStr = card.getAttribute('data-date');
        if (dateStr) {
            const noteDate = new Date(dateStr);
            if (noteDate < oldestDate) {
                oldestDate = noteDate;
            }
        }
    });

    const today = new Date();
    const diffTime = Math.abs(today - oldestDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const oldestNoteElement = document.getElementById('oldestNote');
    if (oldestNoteElement) {
        oldestNoteElement.textContent = diffDays; // Display oldest note age
    }
}

// Run functions after DOM loads
document.addEventListener('DOMContentLoaded', function() {
    // Set dark mode if previously saved
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        const toggleIcon = document.querySelector('.toggle-icon');
        if (toggleIcon) toggleIcon.textContent = '☀️';
    }

    calculateOldestNoteAge(); // Calculate oldest note
    const modal = document.getElementById('confirmationModal');

    // Close modal if clicked outside
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) closeModal();
        });
    }

    // Animate archived note cards
    const cards = document.querySelectorAll('.archive-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
});

// Initialize dark mode and oldest note count
function initializeDarkMode() {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    const body = document.body;
    if (savedDarkMode) body.classList.add('dark-mode');
    else body.classList.remove('dark-mode');
}

// Calculate oldest note days for archive
function calculateOldestNote() {
    const noteCards = document.querySelectorAll('.archive-card');
    let oldestDays = 0;
    noteCards.forEach(card => {
        const dateStr = card.getAttribute('data-date');
        if (dateStr) {
            try {
                const noteDate = new Date(dateStr);
                const today = new Date();
                const diffTime = Math.abs(today - noteDate);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                oldestDays = Math.max(oldestDays, diffDays);
            } catch (e) {
                console.log('Invalid date format:', dateStr);
            }
        }
    });
    document.getElementById('oldestNote').textContent = oldestDays;
}

// Placeholder for modal initialization (currently empty)
function initializeModal() {}

// Variables for archive confirmation modal
let currentForm = null;
let currentAction = '';

// Confirm restore/delete action for archive
function confirmArchiveAction(action, button, event) {
    event.preventDefault(); // Prevent form submission
    currentForm = button.closest('form'); // Save current form
    currentAction = action; // Save action type

    const modal = document.getElementById('confirmationModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');

    // Set modal text based on action
    if (action === 'restore') {
        modalTitle.textContent = 'Confirm Restore';
        modalMessage.textContent = 'Are you sure you want to restore this note? It will be moved back to your main notes.';
    } else if (action === 'delete') {
        modalTitle.textContent = 'Confirm Delete';
        modalMessage.textContent = 'Are you sure you want to permanently delete this note? This action cannot be undone.';
    }
    modal.classList.add('active'); // Show modal
}

// Close archive modal
function closeModal() {
    const modal = document.getElementById('confirmationModal');
    modal.classList.remove('active');
    currentForm = null;
    currentAction = '';
}

// Setup modal buttons after DOM loads
document.addEventListener('DOMContentLoaded', function() {
    const cancelBtn = document.getElementById('cancelActionBtn');
    const confirmBtn = document.getElementById('confirmActionBtn');
    const modal = document.getElementById('confirmationModal');

    cancelBtn.addEventListener('click', closeModal); // Cancel button closes modal

    confirmBtn.addEventListener('click', function() {
        if (currentForm) {
            currentForm.submit(); // Submit form if confirmed
        }
        closeModal();
    });

    // Close modal if clicked outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });
});
