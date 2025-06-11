// Create floating particles
function createParticles() {
    const particles = document.getElementById('particles');
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = Math.random() * 10 + 5 + 'px';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particles.appendChild(particle);
    }
}

// Portal entrance effect
function enterPortal() {
    const portal = document.querySelector('.portal');
    portal.style.transform = 'scale(1.3) rotate(360deg)';
    portal.style.boxShadow = '0 0 100px rgba(255, 255, 255, 1)';
    
    setTimeout(() => {
        portal.style.transform = 'scale(1.1)';
        portal.style.boxShadow = '0 0 80px rgba(255, 255, 255, 0.8)';
    }, 500);
    
    // Add sparkle effect
    createSparkles();
}

// Create sparkle effect
function createSparkles() {
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = Math.random() * window.innerWidth + 'px';
        sparkle.style.top = Math.random() * window.innerHeight + 'px';
        sparkle.style.fontSize = Math.random() * 20 + 10 + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        sparkle.style.animation = 'sparkleFloat 2s ease-out forwards';
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 2000);
    }
}

// Add sparkle animation
const sparkleKeyframes = `
    @keyframes sparkleFloat {
        0% { opacity: 1; transform: translateY(0px) scale(0); }
        50% { opacity: 1; transform: translateY(-50px) scale(1); }
        100% { opacity: 0; transform: translateY(-100px) scale(0); }
    }
`;
const styleSheet = document.createElement('style');
styleSheet.textContent = sparkleKeyframes;
document.head.appendChild(styleSheet);

// Animate book cards
function animateCard(card) {
    card.style.transform = 'rotateY(360deg) translateY(-20px)';
    card.style.boxShadow = '0 20px 50px rgba(255, 255, 255, 0.3)';
    
    setTimeout(() => {
        card.style.transform = 'rotateY(10deg) translateY(-10px)';
        card.style.boxShadow = '0 15px 40px rgba(0,0,0,0.4)';
    }, 500);
}

// Quote carousel
function rotateQuotes() {
    const quotes = document.querySelectorAll('.quote');
    let currentQuote = 0;
    
    setInterval(() => {
        quotes[currentQuote].classList.remove('active');
        currentQuote = (currentQuote + 1) % quotes.length;
        quotes[currentQuote].classList.add('active');
    }, 4000);
}

// Scroll animations
function addScrollAnimations() {
    const sections = document.querySelectorAll('.content-section, .book-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });
}

// Mouse movement parallax effect
function addParallaxEffect() {
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const portal = document.querySelector('.portal');
        portal.style.transform = `translate(${mouseX * 20 - 10}px, ${mouseY * 20 - 10}px) scale(1.1)`;
        
        const particles = document.querySelectorAll('.particle');
        particles.forEach((particle, index) => {
            const speed = (index % 3 + 1) * 0.5;
            particle.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
        });
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    rotateQuotes();
    addScrollAnimations();
    addParallaxEffect();
});

// Add reading progress indicator
function addReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.width = '0%';
    progressBar.style.height = '4px';
    progressBar.style.background = 'linear-gradient(90deg, #ff6b6b, #4ecdc4)';
    progressBar.style.zIndex = '9999';
    progressBar.style.transition = 'width 0.1s ease';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

addReadingProgress();
