document.addEventListener("DOMContentLoaded", () => {
    // 1. Generate Maximalist Twinkling Stars
    const spaceContainer = document.getElementById('space-container');
    const numberOfStars = 400; // Dense space
    
    // Dopamine Accent Palette for the stars
    const colors = ['#FF3AF2', '#00F5D4', '#FFE600', '#FF6B35', '#FFFFFF'];

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        
        star.style.position = 'absolute';
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 200}%`; // Allow stars to cover scrolling area
        
        // Varying sizes for depth
        const size = Math.random() * 4 + 1; 
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        
        // Assign random maximalist color
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        star.style.backgroundColor = randomColor;
        star.style.borderRadius = '50%';
        
        // Glow matching the color
        star.style.boxShadow = `0 0 ${size * 3}px ${randomColor}`;
        star.style.opacity = Math.random() * 0.8 + 0.2;
        
        // Random twinkling
        const duration = Math.random() * 3 + 1; 
        const delay = Math.random() * 2;
        star.style.animation = `twinkle ${duration}s ease-in-out infinite ${delay}s alternate`;
        
        spaceContainer.appendChild(star);
    }

    // 2. Generate Neon Shooting Stars
    const shootingStarsContainer = document.getElementById('shooting-stars-container');

    function createShootingStar() {
        const star = document.createElement('div');
        star.classList.add('shooting-star');
        
        // Start position (top right area)
        star.style.left = `${Math.random() * 100 + 50}%`; 
        star.style.top = `-${Math.random() * 30}vh`; 
        
        // Randomize the neon trail colors
        const trailColor1 = colors[Math.floor(Math.random() * colors.length)];
        const trailColor2 = colors[Math.floor(Math.random() * colors.length)];
        
        star.style.backgroundColor = trailColor1;
        star.style.boxShadow = `0 0 20px 5px ${trailColor1}`;
        
        // Inject custom trail gradient via CSS variables
        star.style.setProperty('--trail-bg', `linear-gradient(90deg, ${trailColor1}, ${trailColor2}, transparent)`);
        
        shootingStarsContainer.appendChild(star);
        
        // Remove after animation finishes
        setTimeout(() => {
            star.remove();
        }, 1200);
    }

    // Add CSS for the dynamic trail injection and twinkle keyframes
    const style = document.createElement('style');
    style.textContent = `
        .shooting-star::after {
            background: var(--trail-bg);
        }
        @keyframes twinkle {
            0% { transform: scale(0.8); opacity: 0.3; }
            100% { transform: scale(1.3); opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    // Fire shooting stars frequently for that dopamine hit
    setInterval(() => {
        if(Math.random() > 0.3) { 
            createShootingStar();
        }
    }, 1500);
});
