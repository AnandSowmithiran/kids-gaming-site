// Global variables to store data
let brandingData = {};
let themeData = {};
let gamesData = {};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Initialize the application by loading data and setting up the page
 */
async function initializeApp() {
    try {
        // Load all JSON data files
        await loadAllData();
        
        // Apply branding and theme
        applyBranding();
        applyTheme();
        
        // Populate content
        populateCategories();
        populateGames();
        setupCountdown();
        
        // Initialize interactions
        setupEventListeners();
        setupGameFilters();
        
        console.log('App initialized successfully!');
    } catch (error) {
        console.error('Error initializing app:', error);
        // TODO: student exercise - Add user-friendly error handling
        showErrorMessage('Unable to load some content. Please refresh the page.');
    }
}

/**
 * Load all JSON data files
 */
async function loadAllData() {
    try {
        // Load branding data
        const brandingResponse = await fetch('./data/branding.json');
        brandingData = await brandingResponse.json();
        
        // Load theme data
        const themeResponse = await fetch('./data/theme.json');
        themeData = await themeResponse.json();
        
        // Load games data
        const gamesResponse = await fetch('./data/games.json');
        gamesData = await gamesResponse.json();
        
    } catch (error) {
        console.error('Error loading data files:', error);
        // Fallback to default values if data files are not available
        setDefaultData();
    }
}

/**
 * Set default data if JSON files are not available
 */
function setDefaultData() {
    brandingData = {
        logo: '',
        slogan: 'Fun and educational games for young minds!',
        contact: {
            email: 'info@example.com',
            phone: '+1-234-567-8900'
        },
        socialMedia: {
            facebook: '#',
            twitter: '#',
            instagram: '#',
            youtube: '#'
        }
    };
    
    themeData = {
        colors: {
            primary: '#4CAF50',
            accent: '#FF6B6B',
            background: '#F8F9FA',
            text: '#333333'
        },
        font: 'Arial, sans-serif'
    };
    
    gamesData = {
        title: 'Kids Gaming Site',
        tagline: 'Where Learning Meets Fun!',
        countdownTarget: '2025-12-31T23:59:59',
        games: [
            {
                id: 1,
                name: 'Math Adventure',
                description: 'Explore a magical world while solving math puzzles!',
                difficulty: 'Easy',
                thumbnail: 'https://via.placeholder.com/300x200?text=Math+Adventure',
                url: '#'
            },
            {
                id: 2,
                name: 'Word Quest',
                description: 'Build your vocabulary in this exciting word game!',
                difficulty: 'Medium',
                thumbnail: 'https://via.placeholder.com/300x200?text=Word+Quest',
                url: '#'
            }
        ]
    };
}

/**
 * Apply branding to the page
 */
function applyBranding() {
    const brand = brandingData.brand || brandingData;
    
    // Apply logo
    const logoElement = document.getElementById('site-logo');
    if (logoElement && brand.logo) {
        const logoUrl = brand.logo.title || brand.logo;
        logoElement.src = logoUrl;
        logoElement.alt = brand.organizationName || brand.title || 'Site Logo';
    }
    
    // Apply site title
    const titleElement = document.getElementById('site-title');
    if (titleElement && brand.organizationName) {
        titleElement.textContent = brand.organizationName;
    }
    
    // Apply slogan/tagline
    const sloganElement = document.getElementById('site-tagline');
    if (sloganElement && brand.slogan) {
        sloganElement.textContent = brand.slogan;
    }
    
    // Apply page title
    if (brand.organizationName) {
        document.title = `${brand.organizationName} - Kids Gaming Site`;
    }
    
    // Apply favicon
    if (brand.logo && brand.logo.favicon) {
        let favicon = document.querySelector('link[rel="icon"]');
        if (!favicon) {
            favicon = document.createElement('link');
            favicon.rel = 'icon';
            document.head.appendChild(favicon);
        }
        favicon.href = brand.logo.favicon;
    }
    
    // Apply contact information
    const emailElement = document.getElementById('contact-email');
    const phoneElement = document.getElementById('contact-phone');
    const addressElement = document.getElementById('contact-address');
    
    if (emailElement && brand.email) {
        emailElement.innerHTML = `📧 Email: <a href="mailto:${brand.email}">${brand.email}</a>`;
    }
    
    if (phoneElement && brand.mobile) {
        phoneElement.innerHTML = `📱 Phone: <a href="tel:${brand.mobile}">${brand.mobile}</a>`;
    }
    
    if (addressElement && brand.website) {
        addressElement.innerHTML = `🌐 Website: <a href="${brand.website}" target="_blank">${brand.website}</a>`;
    }
    
    // Apply footer description
    const footerDesc = document.getElementById('footer-description');
    if (footerDesc) {
        footerDesc.innerHTML = `${brand.organizationName || 'Kids Gaming Site'}<br><em>${brand.slogan || 'Making learning fun!'}</em>`;
    }
    
    // Apply social media links
    if (brand.socialMedia) {
        const socialContainer = document.getElementById('social-media-links');
        if (socialContainer) {
            socialContainer.innerHTML = '';
            
            Object.entries(brand.socialMedia).forEach(([platform, url]) => {
                if (url && url !== '#') {
                    const link = document.createElement('a');
                    link.href = url;
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                    link.innerHTML = getPlatformIcon(platform);
                    link.setAttribute('aria-label', `Follow us on ${platform}`);
                    link.title = `Follow ${brand.organizationName} on ${platform}`;
                    socialContainer.appendChild(link);
                }
            });
        }
    }
    
    // TODO: student exercise - Add chatbot integration with brand.chatbot
}

/**
 * Get platform icon for social media
 */
function getPlatformIcon(platform) {
    const icons = {
        blog: '📝',
        linkedin: '💼',
        instagram: '📸',
        github: '👨‍💻',
        x: '🐦',
        youtube: '📺',
        facebook: '👥',
        twitter: '🐦'
    };
    return icons[platform] || '🔗';
}

/**
 * Apply theme styling
 */
function applyTheme() {
    const brand = brandingData.brand || brandingData;
    
    if (themeData.colors || brand.colors) {
        const root = document.documentElement;
        
        // Use branding colors if available, otherwise use theme colors
        const colors = brand.colors || themeData.colors;
        
        // Apply CSS custom properties
        if (colors.primary) {
            root.style.setProperty('--primary', colors.primary);
        }
        if (colors.secondary) {
            root.style.setProperty('--accent', colors.secondary);
        }
        if (colors.background || themeData.colors?.background) {
            root.style.setProperty('--bg', colors.background || themeData.colors.background);
        }
        if (colors.text || themeData.colors?.text) {
            root.style.setProperty('--text', colors.text || themeData.colors.text);
        }
    }
    
    // Apply font
    if (themeData.font) {
        const fontFamily = themeData.font.family || themeData.font;
        document.body.style.fontFamily = fontFamily;
    }
    
    // TODO: student exercise - Add theme switching functionality
}

/**
 * Populate categories section
 */
function populateCategories() {
    const categoriesContainer = document.getElementById('categories-container');
    if (!categoriesContainer || !gamesData.categories) return;
    
    categoriesContainer.innerHTML = '';
    
    gamesData.categories.forEach(category => {
        const categoryCard = createCategoryCard(category);
        categoriesContainer.appendChild(categoryCard);
    });
}

/**
 * Create a category card element
 */
function createCategoryCard(category) {
    const gamesInCategory = gamesData.games.filter(game => 
        game.category === category.name
    ).length;
    
    const card = document.createElement('div');
    card.className = 'category-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${category.name} category with ${gamesInCategory} games`);
    
    card.innerHTML = `
        <span class="category-icon" style="color: ${category.color}">${category.icon}</span>
        <h3>${category.name}</h3>
        <p class="category-count">${gamesInCategory} games</p>
    `;
    
    // Add click event to filter games by category
    card.addEventListener('click', () => filterGamesByCategory(category.name));
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            filterGamesByCategory(category.name);
        }
    });
    
    return card;
}

/**
 * Filter games by category
 */
function filterGamesByCategory(categoryName) {
    const gamesSection = document.getElementById('games');
    if (gamesSection) {
        gamesSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Update games display
    setTimeout(() => {
        const gameCards = document.querySelectorAll('.game-card');
        gameCards.forEach(card => {
            const gameCategory = card.dataset.category;
            if (gameCategory === categoryName) {
                card.style.display = 'block';
                card.classList.add('animate-fade-in');
            } else {
                card.style.display = 'none';
            }
        });
    }, 500);
    
    // TODO: student exercise - Add active category highlighting
}
function populateGames() {
    const gamesContainer = document.getElementById('games-container');
    if (!gamesContainer || !gamesData.games) return;
    
    gamesContainer.innerHTML = '';
    
    gamesData.games.forEach(game => {
        const gameCard = createGameCard(game);
        gamesContainer.appendChild(gameCard);
    });
    
    // Add animation to game cards
    const gameCards = gamesContainer.querySelectorAll('.game-card');
    gameCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('animate-fade-in');
        }, index * 100);
    });
}

/**
 * Create a game card element
 */
function createGameCard(game) {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.setAttribute('role', 'article');
    card.setAttribute('aria-labelledby', `game-${game.id}-title`);
    card.dataset.category = game.category;
    card.dataset.difficulty = game.difficulty;
    
    // Generate star rating
    const stars = '★'.repeat(Math.floor(game.rating)) + '☆'.repeat(5 - Math.floor(game.rating));
    
    card.innerHTML = `
        <img src="${game.thumbnail}" alt="${game.name} thumbnail" loading="lazy">
        <h3 id="game-${game.id}-title">${game.name}</h3>
        <p>${game.description}</p>
        <div class="game-meta">
            <span class="game-difficulty">${game.difficulty}</span>
            <div class="game-rating">
                <span class="stars">${stars}</span>
                <span>${game.rating}</span>
            </div>
        </div>
        <div class="game-info">
            <small>👥 ${game.players} | 🎯 Age ${game.ageGroup}</small>
        </div>
        <button class="play-button" onclick="playGame('${game.url}', '${game.name}')" aria-label="Play ${game.name}">
            🎮 Play Now!
        </button>
    `;
    
    return card;
}

/**
 * Handle game play action
 */
function playGame(url, gameName) {
    if (url && url !== '#' && !url.includes('example.com')) {
        window.open(url, '_blank', 'noopener,noreferrer');
    } else {
        showGamePreview(gameName);
        // TODO: student exercise - Replace with actual game integration
    }
}

/**
 * Show game preview modal (placeholder)
 */
function showGamePreview(gameName) {
    alert(`🎮 ${gameName} is coming soon!\n\nThis game is currently in development. Stay tuned for updates!`);
    // TODO: student exercise - Replace alert with custom modal
}

/**
 * Setup game filtering functionality
 */
function setupGameFilters() {
    const searchInput = document.getElementById('game-search');
    const difficultyFilter = document.getElementById('difficulty-filter');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterGames);
    }
    
    if (difficultyFilter) {
        difficultyFilter.addEventListener('change', filterGames);
    }
}

/**
 * Filter games based on search and difficulty
 */
function filterGames() {
    const searchTerm = document.getElementById('game-search')?.value.toLowerCase() || '';
    const selectedDifficulty = document.getElementById('difficulty-filter')?.value || '';
    
    const gameCards = document.querySelectorAll('.game-card');
    let visibleCount = 0;
    
    gameCards.forEach(card => {
        const gameName = card.querySelector('h3').textContent.toLowerCase();
        const gameDescription = card.querySelector('p').textContent.toLowerCase();
        const gameDifficulty = card.dataset.difficulty;
        
        const matchesSearch = !searchTerm || 
            gameName.includes(searchTerm) || 
            gameDescription.includes(searchTerm);
        
        const matchesDifficulty = !selectedDifficulty || 
            gameDifficulty === selectedDifficulty;
        
        if (matchesSearch && matchesDifficulty) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Show message if no games found
    showNoGamesMessage(visibleCount === 0);
    
    // TODO: student exercise - Add search result analytics
}

/**
 * Show/hide no games found message
 */
function showNoGamesMessage(show) {
    let noGamesMsg = document.getElementById('no-games-message');
    
    if (show && !noGamesMsg) {
        noGamesMsg = document.createElement('div');
        noGamesMsg.id = 'no-games-message';
        noGamesMsg.className = 'no-games-message';
        noGamesMsg.innerHTML = `
            <p>🔍 No games found matching your criteria.</p>
            <p>Try adjusting your search or filter settings.</p>
        `;
        document.getElementById('games-container').appendChild(noGamesMsg);
    } else if (!show && noGamesMsg) {
        noGamesMsg.remove();
    }
}

/**
 * Subscribe to notifications (placeholder)
 */
function subscribeToNotifications() {
    const email = prompt('📧 Enter your email to get notified when new games launch:');
    if (email && email.includes('@')) {
        alert(`✅ Thank you! We'll notify you at ${email} when new games are available.`);
        // TODO: student exercise - Implement actual email subscription
    } else if (email) {
        alert('❌ Please enter a valid email address.');
    }
}

/**
 * Show error message to user
 */
function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #dc3545;
        color: white;
        padding: 1rem;
        border-radius: 8px;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
    errorDiv.innerHTML = `
        <p>${message}</p>
        <button onclick="this.parentElement.remove()" style="background:none;border:none;color:white;float:right;cursor:pointer;">&times;</button>
    `;
    document.body.appendChild(errorDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 5000);
}

/**
 * Setup countdown timer
 */
function setupCountdown() {
    if (!gamesData.countdownTarget) return;
    
    const targetDate = new Date(gamesData.countdownTarget);
    const countdownTitle = document.getElementById('countdown-title');
    const countdownDesc = document.getElementById('countdown-description');
    
    // Update countdown title and description
    if (countdownTitle && gamesData.countdownTitle) {
        countdownTitle.textContent = `🎮 ${gamesData.countdownTitle}`;
    }
    
    if (countdownDesc) {
        countdownDesc.textContent = 'Get ready for our most exciting game yet!';
    }
    
    function updateCountdown() {
        const now = new Date();
        const difference = targetDate - now;
        
        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);
            
            // Update countdown display
            updateCountdownDisplay(days, hours, minutes, seconds);
        } else {
            // Countdown finished
            updateCountdownDisplay(0, 0, 0, 0);
            showCountdownComplete();
            // TODO: student exercise - Add celebration animation when countdown reaches zero
        }
    }
    
    // Update countdown immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/**
 * Show countdown completion message
 */
function showCountdownComplete() {
    const countdownSection = document.querySelector('.countdown-section');
    if (countdownSection) {
        const completeMsg = document.createElement('div');
        completeMsg.className = 'countdown-complete';
        completeMsg.innerHTML = `
            <h3>🎉 The wait is over!</h3>
            <p>Check out our latest games above!</p>
        `;
        countdownSection.appendChild(completeMsg);
    }
}

/**
 * Update countdown display elements
 */
function updateCountdownDisplay(days, hours, minutes, seconds) {
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    if (daysElement) daysElement.textContent = days.toString().padStart(2, '0');
    if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
    if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
    if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, '0');
}

/**
 * Scroll to games section
 */
function scrollToGames() {
    const gamesSection = document.getElementById('games');
    if (gamesSection) {
        gamesSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/**
 * Setup event listeners for interactions
 */
function setupEventListeners() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add scroll-based animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observe sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // TODO: student exercise - Add keyboard navigation support
    // TODO: student exercise - Add search functionality for games
    // TODO: student exercise - Add favorites system
}

/**
 * Utility function to check if an element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Export functions for potential use in other scripts
window.scrollToGames = scrollToGames;
window.playGame = playGame;
window.subscribeToNotifications = subscribeToNotifications;
window.filterGamesByCategory = filterGamesByCategory;
