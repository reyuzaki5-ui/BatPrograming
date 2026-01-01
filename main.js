document.addEventListener('DOMContentLoaded', function() {
    initCustomCursor();
    initParticles();
    initNavbar();
    initMobileMenu();
    initFlyingBats();
    initAmbientBats();
    initScrollAnimations();
    initCounterAnimation();
    initButtonEffects();
    initTypewriter();
    initTiltEffect();
});
/* ===== CUSTOM CURSOR ===== */
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    document.body.appendChild(cursor);
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorDot);
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });
    // Smooth cursor follow
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    // Hover effect on interactive elements
    const hoverElements = document.querySelectorAll('a, button, .btn, .course-card, .feature-card, .pricing-card, .testimonial-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}
/* ===== PARTICLES ===== */
function initParticles() {
    const container = document.createElement('div');
    container.className = 'particles';
    document.body.appendChild(container);
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}
/* ===== NAVBAR ===== */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.98)';
            navbar.style.boxShadow = '0 5px 30px rgba(255, 215, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.9)';
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
}
/* ===== MOBILE MENU ===== */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        // Close menu on link click
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}
/* ===== FLYING BATS ON CLICK ===== */
function initFlyingBats() {
    let container = document.getElementById('flyingBatsContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'flyingBatsContainer';
        container.className = 'flying-bats-container';
        document.body.appendChild(container);
    }
    // Add click event to all buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            createBatBurst(e);
            createRipple(e, button);
        });
    });
}
function createBatBurst(event) {
    const container = document.getElementById('flyingBatsContainer');
    const numBats = 20;
    
    // Play whoosh sound (optional - needs audio file)
    // playSound('whoosh.mp3');
    for (let i = 0; i < numBats; i++) {
        setTimeout(() => {
            const bat = document.createElement('img');
            bat.src = 'images/bats.png';
            bat.className = 'flying-bat';
            bat.alt = 'Flying Bat';
            
            // Random position around click point
            const angle = (Math.PI * 2 * i) / numBats + (Math.random() * 0.5);
            const radius = 20 + Math.random() * 40;
            const x = event.clientX + Math.cos(angle) * radius - 25;
            const y = event.clientY + Math.sin(angle) * radius - 25;
            
            bat.style.left = x + 'px';
            bat.style.top = y + 'px';
            bat.style.filter = 'invert(1) drop-shadow(0 0 10px rgba(255, 215, 0, 0.8))';
            
            // Random animation
            const duration = 0.8 + Math.random() * 0.6;
            const endX = x + (Math.cos(angle) * (200 + Math.random() * 300));
            const endY = y - (200 + Math.random() * 400);
            const rotation = Math.random() * 720 - 360;
            
            bat.animate([
                { 
                    transform: 'scale(0.3) rotate(0deg)', 
                    opacity: 1 
                },
                { 
                    transform: `translate(${endX - x}px, ${endY - y}px) scale(1.2) rotate(${rotation}deg)`, 
                    opacity: 0 
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                fill: 'forwards'
            });
            
            container.appendChild(bat);
            
            // Remove bat after animation
            setTimeout(() => bat.remove(), duration * 1000);
        }, i * 30);
    }
}
function createRipple(event, button) {
    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple';
    
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}
/* ===== AMBIENT FLOATING BATS ===== */
function initAmbientBats() {
    let container = document.getElementById('ambientBats');
    if (!container) {
        container = document.createElement('div');
        container.id = 'ambientBats';
        container.className = 'ambient-bats';
        document.body.appendChild(container);
    }
    const numBats = 5;
    
    for (let i = 0; i < numBats; i++) {
        const bat = document.createElement('img');
        bat.src = 'images/bats.png';
        bat.className = 'ambient-bat';
        bat.alt = 'Ambient Bat';
        
        // Random vertical position
        bat.style.top = (10 + Math.random() * 60) + '%';
        
        // Random animation timing
        bat.style.animationDelay = (i * 6) + 's';
        bat.style.animationDuration = (20 + Math.random() * 15) + 's';
        bat.style.width = (40 + Math.random() * 30) + 'px';
        
        container.appendChild(bat);
    }
}
/* ===== SCROLL ANIMATIONS ===== */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-up, .fade-left, .fade-right');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));
}
/* ===== COUNTER ANIMATION ===== */
function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const suffix = element.getAttribute('data-suffix') || '+';
    const duration = 2500;
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;
    
    const easeOutQuart = t => 1 - Math.pow(1 - t, 4);
    
    let step = 0;
    const timer = setInterval(() => {
        step++;
        const progress = easeOutQuart(step / steps);
        current = Math.floor(target * progress);
        element.textContent = current.toLocaleString();
        
        if (step >= steps) {
            element.textContent = target.toLocaleString() + suffix;
            clearInterval(timer);
        }
    }, stepDuration);
}
/* ===== BUTTON EFFECTS ===== */
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        // Magnetic effect
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = '';
        });
    });
}
/* ===== TYPEWRITER EFFECT ===== */
function initTypewriter() {
    const typewriterElements = document.querySelectorAll('.typewriter');
    
    typewriterElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid var(--yellow)';
        
        let i = 0;
        const timer = setInterval(() => {
            element.textContent += text[i];
            i++;
            if (i >= text.length) {
                clearInterval(timer);
                // Blink cursor
                setInterval(() => {
                    element.style.borderRightColor = element.style.borderRightColor === 'transparent' ? 'var(--yellow)' : 'transparent';
                }, 500);
            }
        }, 100);
    });
}
/* ===== TILT EFFECT ===== */
function initTiltEffect() {
    const cards = document.querySelectorAll('.course-card, .pricing-card, .testimonial-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}
/* ===== FORM HANDLING ===== */
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show success animation
    const btn = form.querySelector('.btn');
    const originalText = btn.textContent;
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#00ff00';
    btn.style.color = '#000';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.color = '';
        form.reset();
    }, 3000);
}
/* ===== NEWSLETTER SUBMIT ===== */
function handleNewsletterSubmit(event) {
    event.preventDefault();
    
    const emailInput = event.target.querySelector('input[type="email"]');
    const btn = event.target.querySelector('.btn');
    const email = emailInput.value;
    
    if (email) {
        const originalText = btn.textContent;
        btn.textContent = '🦇 You\'re In!';
        btn.style.background = '#00ff00';
        btn.style.color = '#000';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            btn.style.color = '';
            emailInput.value = '';
        }, 3000);
    }
}
/* ===== EASTER EGG: Konami Code ===== */
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;
document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateBatMode();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});
function activateBatMode() {
    document.body.style.animation = 'batModeFlash 0.5s ease';
    
    // Release 100 bats!
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const fakeEvent = {
                clientX: Math.random() * window.innerWidth,
                clientY: Math.random() * window.innerHeight
            };
            createSingleBat(fakeEvent);
        }, i * 20);
    }
}
function createSingleBat(event) {
    const container = document.getElementById('flyingBatsContainer');
    const bat = document.createElement('img');
    bat.src = 'images/bats.png';
    bat.className = 'flying-bat';
    bat.alt = 'Bat';
    
    const x = event.clientX;
    const y = event.clientY;
    
    bat.style.left = x + 'px';
    bat.style.top = y + 'px';
    bat.style.filter = 'invert(1) drop-shadow(0 0 10px rgba(255, 215, 0, 0.8))';
    
    const angle = Math.random() * Math.PI * 2;
    const distance = 300 + Math.random() * 500;
    const endX = Math.cos(angle) * distance;
    const endY = Math.sin(angle) * distance - 200;
    
    bat.animate([
        { transform: 'scale(0.5) rotate(0deg)', opacity: 1 },
        { transform: `translate(${endX}px, ${endY}px) scale(1.5) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], {
        duration: 1500,
        easing: 'ease-out',
        fill: 'forwards'
    });
    
    container.appendChild(bat);
    setTimeout(() => bat.remove(), 1500);
}
// Add bat mode flash animation
const style = document.createElement('style');
style.textContent = `
    @keyframes batModeFlash {
        0%, 100% { filter: none; }
        50% { filter: invert(1); }
    }
`;
document.head.appendChild(style);