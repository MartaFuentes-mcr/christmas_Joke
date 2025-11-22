// Función para crear la nieve y corazones
function createSnowflakes() {
    const container = document.getElementById('snow-container');
    const flakes = 80;
    const symbols = ['❄️', '❤️', '✨', '⭐', '💕', '🎄', '🎁'];

    for (let i = 0; i < flakes; i++) {
        const snow = document.createElement('div');
        snow.classList.add('snowflake');

        const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
        snow.textContent = randomSymbol;

        const left = Math.random() * 100;
        const size = 0.5 + Math.random() * 1.8;
        const duration = 5 + Math.random() * 15;
        const delay = Math.random() * 8;

        snow.style.left = `${left}vw`;
        snow.style.fontSize = `${size}rem`;
        snow.style.animationDuration = `${duration}s`;
        snow.style.animationDelay = `${delay}s`;

        if (randomSymbol === '❤️' || randomSymbol === '💕') {
            snow.style.filter = "drop-shadow(0 0 8px rgba(255, 107, 107, 0.8))";
            snow.style.color = "#ff6b6b";
        } else if (randomSymbol === '⭐' || randomSymbol === '✨') {
            snow.style.filter = "drop-shadow(0 0 8px rgba(255, 215, 0, 0.8))";
            snow.style.color = "#ffd700";
        } else if (randomSymbol === '🎄' || randomSymbol === '🎁') {
            snow.style.filter = "drop-shadow(0 0 5px rgba(255, 255, 255, 0.6))";
        }

        container.appendChild(snow);
    }
}

// Gift Cover Functionality
function initGiftCover() {
    const giftCover = document.getElementById('gift-cover');
    const giftBox = document.getElementById('gift-box');

    if (!giftCover || !giftBox) return;

    // Handle gift box click
    giftBox.addEventListener('click', () => {
        // Add opening animation
        giftBox.classList.add('opening');

        // Create sparkles effect
        createSparkles();

        // Wait for animation, then redirect to calendar
        setTimeout(() => {
            // Fade out effect
            giftCover.style.transition = 'opacity 1s ease';
            giftCover.style.opacity = '0';

            // Redirect to calendar after fade
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        }, 2500);
    });
}

// Create sparkles when gift opens
function createSparkles() {
    const colors = ['#ffd700', '#ffed4e', '#ff6b6b', '#ff8e8e', '#ffffff'];
    const sparkleCount = 40;
    const container = document.body;

    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.width = '10px';
        sparkle.style.height = '10px';
        sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        sparkle.style.borderRadius = '50%';
        sparkle.style.left = '50%';
        sparkle.style.top = '50%';
        sparkle.style.opacity = '1';
        sparkle.style.zIndex = '10001';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.boxShadow = `0 0 15px ${colors[Math.floor(Math.random() * colors.length)]}`;

        const angle = (Math.PI * 2 * i) / sparkleCount;
        const velocity = 150 + Math.random() * 250;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        sparkle.style.animation = `sparkleOut 1.5s ease-out forwards`;
        sparkle.style.setProperty('--tx', `${tx}px`);
        sparkle.style.setProperty('--ty', `${ty}px`);

        container.appendChild(sparkle);

        // Remove after animation
        setTimeout(() => {
            sparkle.remove();
        }, 1500);
    }
}

// Inicialización
window.addEventListener('load', () => {
    createSnowflakes();
    initGiftCover();
});
