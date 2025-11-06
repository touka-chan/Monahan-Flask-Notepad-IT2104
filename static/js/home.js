function updateCharCount(elementId, text, maxLength) {
    const count = text.length;
    document.getElementById(elementId).textContent = count;
    
    // change color when approaching character limit
    if (count > maxLength * 0.8) {
        document.getElementById(elementId).style.color = '#ff6b6b';
    } else {
        document.getElementById(elementId).style.color = '#999';
    }
}

function searchNotes() {
    const searchTerm = document.getElementById('noteSearch').value.toLowerCase();
    const noteCards = document.querySelectorAll('.note-card');
    
    // filter notes based on search term
    noteCards.forEach(card => {
        const title = card.getAttribute('data-title');
        const content = card.querySelector('.note-content').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || content.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function sortNotes() {
    const sortBy = document.getElementById('sortNotes').value;
    const grid = document.getElementById('notesGrid');
    const notes = Array.from(grid.getElementsByClassName('note-card'));
    
    // sort notes based on selected criteria
    notes.sort((a, b) => {
        switch(sortBy) {
            case 'newest':
                return new Date(b.getAttribute('data-date')) - new Date(a.getAttribute('data-date'));
            case 'oldest':
                return new Date(a.getAttribute('data-date')) - new Date(b.getAttribute('data-date'));
            case 'az':
                return a.querySelector('.note-title').textContent.localeCompare(b.querySelector('.note-title').textContent);
            case 'za':
                return b.querySelector('.note-title').textContent.localeCompare(a.querySelector('.note-title').textContent);
            default:
                return 0;
        }
    });
    
    // re-append sorted notes to grid
    notes.forEach(note => grid.appendChild(note));
}

function clearForm() {
    document.getElementById('noteForm').reset();
    updateCharCount('titleCount', '', 50);
    updateCharCount('contentCount', '', 1000);
    showToast('Form cleared!');
}

function toggleFavorite(button) {
    button.classList.toggle('favorited');
    const isFavorited = button.classList.contains('favorited');
    button.innerHTML = isFavorited ? '<span class="action-icon">🌟</span>' : '<span class="action-icon">⭐</span>';
    showToast(isFavorited ? 'Added to favorites!' : 'Removed from favorites');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.className = 'toast show';
        
        // hide toast after 3 seconds
        setTimeout(() => {
            toast.className = 'toast';
        }, 3000);
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    
    // update dark mode icon
    const quickIcons = document.querySelectorAll('.quick-icon');
    quickIcons.forEach(icon => {
        if (icon.textContent === '🌙' || icon.textContent === '☀️') {
            icon.textContent = isDark ? '☀️' : '🌙';
        }
    });
    
    showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled');
}

document.addEventListener('DOMContentLoaded', function() {
    // load dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }
    
    // add staggered animation to note cards
    const noteCards = document.querySelectorAll('.note-card');
    noteCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // focus on title input
    document.getElementById('noteTitle')?.focus();
});

let currentArchiveNoteId = null;

function showArchiveConfirmation(noteId, noteTitle) {
    currentArchiveNoteId = noteId;
    const modal = document.getElementById('archiveModal');
    const titleElement = document.getElementById('archiveNoteTitle');
    
    if (titleElement) {
        titleElement.textContent = noteTitle;
    }
    
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeArchiveModal() {
    const modal = document.getElementById('archiveModal');
    if (modal) {
        modal.style.display = 'none';
    }
    currentArchiveNoteId = null;
}

function confirmArchive() {
    if (currentArchiveNoteId) {
        const form = document.querySelector(`form[action*="/delete_note/${currentArchiveNoteId}"]`);
        if (form) {
            showToast('Note archived successfully!');
            form.submit();
        }
    }
    closeArchiveModal();
}

document.addEventListener('DOMContentLoaded', function() {
    // close modal when clicking outside
    const modal = document.getElementById('archiveModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeArchiveModal();
            }
        });
    }

    // close modal with escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeArchiveModal();
        }
    });
});
// Archive confirmation modal functionality
    let currentArchiveForm = null;

    function confirmArchiveAction(button, noteTitle) {
        currentArchiveForm = button.closest('form');
        
        const modal = document.getElementById('archiveConfirmationModal');
        const modalTitle = document.getElementById('archiveModalTitle');
        const modalMessage = document.getElementById('archiveModalMessage');
        
        modalTitle.textContent = 'Confirm Archive';
        modalMessage.textContent = `Are you sure you want to archive the note "${noteTitle}"? It will be moved to the archive.`;
        
        modal.classList.add('active');
    }

    function closeArchiveModal() {
        const modal = document.getElementById('archiveConfirmationModal');
        modal.classList.remove('active');
        currentArchiveForm = null;
    }

    // Event listeners for archive modal
    document.addEventListener('DOMContentLoaded', function() {
        const cancelBtn = document.getElementById('cancelArchiveBtn');
        const confirmBtn = document.getElementById('confirmArchiveBtn');
        const modal = document.getElementById('archiveConfirmationModal');
        
        cancelBtn.addEventListener('click', closeArchiveModal);
        
        confirmBtn.addEventListener('click', function() {
            if (currentArchiveForm) {
                currentArchiveForm.submit();
            }
            closeArchiveModal();
        });
        
        // Close modal when clicking outside
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeArchiveModal();
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeArchiveModal();
            }
        });
    });

    // Character count function
    function updateCharCount(elementId, value, maxLength) {
        const countElement = document.getElementById(elementId);
        if (countElement) {
            countElement.textContent = value.length;
            
            // Change color if approaching limit
            if (value.length > maxLength * 0.8) {
                countElement.style.color = '#ff6b6b';
            } else {
                countElement.style.color = '';
            }
        }
    }

    // Clear form function
    function clearForm() {
        document.getElementById('noteForm').reset();
        updateCharCount('titleCount', '', 50);
        updateCharCount('contentCount', '', 1000);
    }
    // Logout confirmation functionality
document.addEventListener('DOMContentLoaded', function() {
    const logoutConfirmationModal = document.getElementById('logoutConfirmationModal');
    const cancelLogoutBtn = document.getElementById('cancelLogoutBtn');
    const confirmLogoutBtn = document.getElementById('confirmLogoutBtn');
    
    // Cancel logout
    if (cancelLogoutBtn) {
        cancelLogoutBtn.addEventListener('click', function() {
            hideLogoutConfirmation();
        });
    }
    
    // Confirm logout
    if (confirmLogoutBtn) {
        confirmLogoutBtn.addEventListener('click', function() {
            // Redirect to logout URL
            window.location.href = "{{ url_for('auth.logout') }}";
        });
    }
    
    // Close modal when clicking outside
    if (logoutConfirmationModal) {
        logoutConfirmationModal.addEventListener('click', function(e) {
            if (e.target === logoutConfirmationModal) {
                hideLogoutConfirmation();
            }
        });
    }
});

function showLogoutConfirmation(event) {
    event.preventDefault();
    const modal = document.getElementById('logoutConfirmationModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function hideLogoutConfirmation() {
    const modal = document.getElementById('logoutConfirmationModal');
    if (modal) {
        modal.classList.remove('active');
    }
}
