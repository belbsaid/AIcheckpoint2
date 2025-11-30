/* ========================================
   THEME TOGGLE FUNCTIONALITY
   ======================================== */

/**
 * Initialize theme on page load
 * Priority: 1. localStorage, 2. system preference, 3. light
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
        // Use saved theme preference
        setTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // Detect system preference
        setTheme('dark');
    } else {
        // Default to light
        setTheme('light');
    }
}

/**
 * Set theme and update UI
 * @param {string} theme - 'light' or 'dark'
 */
function setTheme(theme) {
    const htmlElement = document.documentElement;
    const toggle = document.getElementById('theme-toggle');
    const label = document.getElementById('theme-label');
    const sunIcon = toggle.querySelector('.theme-icon.visible');
    const moonIcon = toggle.querySelector('.theme-icon.hidden');
    
    if (theme === 'dark') {
        htmlElement.setAttribute('data-theme', 'dark');
        toggle.setAttribute('aria-pressed', 'true');
        label.textContent = 'Dark';
        // Swap icon visibility with smooth transition
        sunIcon.classList.remove('visible');
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
        moonIcon.classList.add('visible');
    } else {
        htmlElement.setAttribute('data-theme', 'light');
        toggle.setAttribute('aria-pressed', 'false');
        label.textContent = 'Light';
        // Swap icon visibility with smooth transition
        sunIcon.classList.remove('hidden');
        sunIcon.classList.add('visible');
        moonIcon.classList.remove('visible');
        moonIcon.classList.add('hidden');
    }
    
    // Persist to localStorage
    localStorage.setItem('theme', theme);
}

/**
 * Toggle between light and dark theme
 */
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// ========================================
// EVENT LISTENERS
// ========================================

// Theme toggle button click
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

// Theme toggle button keyboard support (Enter and Space)
document.getElementById('theme-toggle').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleTheme();
    }
});

// Listen for system theme preference changes
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        // Only apply system preference if user hasn't set a preference
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

// Product card button interactions
const buttons = document.querySelectorAll('.btn-primary');
buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Simple feedback - in a real app, this would navigate
        e.preventDefault();
        const cardName = button.closest('.product-card').querySelector('.card-name').textContent;
        console.log(`Viewing product: ${cardName}`);
        // You could show a modal, navigate, or add to cart here
    });
});

// Make cards focusable and handle keyboard navigation
const cards = document.querySelectorAll('.product-card');
cards.forEach(card => {
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            // Trigger the button click when card is focused and Enter is pressed
            const button = card.querySelector('.btn-primary');
            button.click();
        }
    });
});

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', initializeTheme);

// Fallback if DOMContentLoaded already fired
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeTheme);
} else {
    initializeTheme();
}
