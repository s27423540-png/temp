// Initialize the birthday surprise
document.addEventListener('DOMContentLoaded', () => {
    // Add some initial sparkle effect
    createSparkles();
});

// Create floating sparkles on load
function createSparkles() {
    const sparklesContainer = document.querySelector('.sparkles');
    for (let i = 0; i < 10; i++) {
        const sparkle = document.createElement('span');
        sparkle.textContent = '✨';
        sparkle.style.position = 'absolute';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animation = `float ${2 + Math.random() * 2}s ease-in-out infinite`;
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        sparklesContainer.appendChild(sparkle);
    }
}

// Celebrate button function
function celebrate() {
    const button = document.querySelector('.celebrate-btn');
    button.style.transform = 'scale(0.95)';
    button.textContent = '🎊 Yay! 🎊';

    // Create confetti effect
    createConfetti();

    setTimeout(() => {
        button.style.transform = 'scale(1)';
        button.textContent = 'Celebrate! 🎉';
    }, 200);
}

// Create confetti animation
function createConfetti() {
    const colors = ['#ff6b9d', '#c44569', '#ffd700', '#ffed4e', '#667eea', '#764ba2'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.zIndex = '1001';
        confetti.style.animation = `fall ${2 + Math.random() * 3}s linear forwards`;
        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Add confetti animation to CSS via JS
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add more floating hearts periodically
setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'heart-float';
    heart.textContent = ['💖', '❤️', '💕', '💗', '💓'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (6 + Math.random() * 4) + 's';
    document.querySelector('.floating-hearts').appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}, 3000);