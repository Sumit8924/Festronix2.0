// ================= TYPING ANIMATION (POLISHED VERSION) =================
const typingText = document.getElementById('typingText');
const typingCursor = document.getElementById('typingCursor');
const textToType = "FESTRONIX 2.0";
let charIndex = 0;
let typingComplete = false;
let isDeleting = false;

function typeTextOnce() {
    if (charIndex < textToType.length && !isDeleting) {
        // Add character with a subtle sound effect (just visual feedback)
        typingText.textContent += textToType.charAt(charIndex);
        
        // Add slight bounce effect for each character
        typingText.style.transform = 'scale(1.02)';
        setTimeout(() => {
            typingText.style.transform = 'scale(1)';
            typingText.style.transition = 'transform 0.1s ease';
        }, 50);
        
        charIndex++;
        
        // Random slight delay for more natural typing feel
        const delay = Math.random() * 30 + 80; // 80-110ms
        setTimeout(typeTextOnce, delay);
        
    } else if (!isDeleting && charIndex === textToType.length) {
        // Typing complete, pause briefly before cursor disappears
        setTimeout(() => {
            typingComplete = true;
            if (typingCursor) {
                // Add subtle fade out animation to cursor
                typingCursor.style.opacity = '0';
                typingCursor.style.transition = 'opacity 0.5s ease';
                setTimeout(() => {
                    typingCursor.style.display = 'none';
                }, 500);
            }
            
            // Apply final polished styling
            if (typingText) {
                // Add a subtle glow effect that doesn't cause blur
                typingText.style.textShadow = '0 0 2px rgba(255, 42, 0, 0.8), 0 0 4px rgba(255, 85, 0, 0.6)';
                
                // Add a gentle pulse effect to the completed text
                setTimeout(() => {
                    typingText.style.transform = 'scale(1.02)';
                    typingText.style.transition = 'transform 0.3s ease';
                    
                    setTimeout(() => {
                        typingText.style.transform = 'scale(1)';
                        typingText.style.transition = 'transform 0.3s ease';
                    }, 300);
                }, 200);
            }
            
            // Trigger confetti effect for completion
            createCompletionEffect();
            
        }, 800); // Pause at the end
    }
}

// ================= COMPLETION EFFECT =================
function createCompletionEffect() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    // Create subtle particle burst effect
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'completion-particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: linear-gradient(45deg, var(--ember), var(--fire));
                border-radius: 50%;
                top: 50%;
                left: 50%;
                opacity: 0;
                z-index: 100;
                pointer-events: none;
            `;
            
            heroSection.appendChild(particle);
            
            // Random direction and distance
            const angle = Math.random() * Math.PI * 2;
            const distance = 50 + Math.random() * 100;
            const targetX = Math.cos(angle) * distance;
            const targetY = Math.sin(angle) * distance;
            
            // Animate particle
            particle.animate([
                { 
                    transform: 'translate(-50%, -50%) scale(0)',
                    opacity: 0
                },
                { 
                    transform: 'translate(-50%, -50%) scale(1)',
                    opacity: 0.8,
                    offset: 0.2
                },
                { 
                    transform: `translate(calc(-50% + ${targetX}px), calc(-50% + ${targetY}px)) scale(0.5)`,
                    opacity: 0
                }
            ], {
                duration: 800,
                easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)'
            });
            
            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 800);
            
        }, i * 100);
    }
}

// ================= POLISHED CUSTOM CURSOR =================
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');

if (cursor && cursorDot) {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    // Smooth cursor movement
    function updateCursor() {
        // Smooth interpolation
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        cursorDot.style.left = cursorX + 'px';
        cursorDot.style.top = cursorY + 'px';
        
        requestAnimationFrame(updateCursor);
    }
    
    window.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Start smooth cursor animation
    updateCursor();
    
    const interactiveElements = document.querySelectorAll('a, button, .event-card, .spoc-card, .team-card, input, textarea');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.transition = 'transform 0.2s ease';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.transition = 'transform 0.2s ease';
        });
    });
}

// ================= POLISHED LOADER =================
let progress = 0;
const bar = document.getElementById('loaderProgress');
const text = document.getElementById('loaderText');

// Add loading steps for more engaging experience
const loadingSteps = [
    { text: "INITIALIZING SYSTEM...", progress: 25 },
    { text: "LOADING ASSETS...", progress: 50 },
    { text: "CONNECTING TO FESTRONIX...", progress: 75 },
    { text: "FESTRONIX 2.0", progress: 100 }
];

let currentStep = 0;

const loadingInterval = setInterval(() => {
    progress += 3; // Slightly slower for polish
    
    // Update loading text based on progress
    if (currentStep < loadingSteps.length - 1 && progress >= loadingSteps[currentStep].progress) {
        if (text) {
            text.innerText = loadingSteps[currentStep].text;
            
            // Add typing effect to loading text
            text.style.opacity = '0';
            text.style.transform = 'translateY(5px)';
            setTimeout(() => {
                text.style.opacity = '1';
                text.style.transform = 'translateY(0)';
                text.style.transition = 'all 0.3s ease';
            }, 50);
        }
        currentStep++;
    }
    
    if (progress >= 100) {
        progress = 100;
        clearInterval(loadingInterval);
        
        if (text) {
            text.innerText = "FESTRONIX 2.0";
            text.style.color = "#ff2a00";
            text.style.textShadow = "0 0 3px rgba(255, 42, 0, 0.9)";
            
            // Add celebratory effect to final loader text
            text.style.transform = 'scale(1.1)';
            text.style.transition = 'transform 0.3s ease';
            
            setTimeout(() => {
                text.style.transform = 'scale(1)';
                text.style.transition = 'transform 0.3s ease';
            }, 300);
        }
        
        // Add final flourish to loader bar
        if (bar) {
            bar.style.boxShadow = '0 0 15px var(--ember), 0 0 25px var(--blood)';
            bar.style.transition = 'box-shadow 0.5s ease';
        }
        
        // Start typing animation after brief pause
        setTimeout(typeTextOnce, 500);
        
        // Remove loader with fade out
        setTimeout(() => {
            const loader = document.querySelector('.loader');
            if (loader) {
                loader.style.opacity = '0';
                loader.style.transform = 'scale(0.95)';
                loader.style.transition = 'all 0.8s cubic-bezier(0.2, 0.8, 0.3, 1)';
                
                setTimeout(() => {
                    if (loader.parentNode) {
                        loader.remove();
                        initPolishedAnimations();
                    }
                }, 800);
            }
        }, 1500);
    }
    
    if (bar) {
        bar.style.width = progress + "%";
        
        // Add subtle pulse to loading bar
        if (progress % 20 < 10) {
            bar.style.boxShadow = "0 0 10px var(--ember)";
        } else {
            bar.style.boxShadow = "0 0 15px var(--ember)";
        }
    }
}, 60);

// ================= POLISHED ANIMATIONS =================
function initPolishedAnimations() {
    // Staggered fade-in with bounce effect
    const animateElements = [
        { selector: '.tagline', delay: 0, bounce: true },
        { selector: '.hero p', delay: 100, bounce: false },
        { selector: '.btn', delay: 200, bounce: true }
    ];
    
    animateElements.forEach((item, index) => {
        setTimeout(() => {
            const element = document.querySelector(item.selector);
            if (element) {
                if (item.bounce) {
                    // Bounce animation
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0) scale(1)';
                    element.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.2, 0.8, 0.3, 1)';
                    
                    // Add subtle initial bounce
                    setTimeout(() => {
                        element.style.transform = 'translateY(0) scale(1.05)';
                        setTimeout(() => {
                            element.style.transform = 'translateY(0) scale(1)';
                        }, 150);
                    }, 50);
                } else {
                    // Smooth fade in
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                }
            }
        }, item.delay + (index * 150));
    });
    
    // Enhanced scroll animations with parallax effect
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add staggered animation to child elements
                if (entry.target.classList.contains('events')) {
                    const cards = entry.target.querySelectorAll('.event-card');
                    cards.forEach((card, i) => {
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                            card.style.transition = 'all 0.6s cubic-bezier(0.2, 0.8, 0.3, 1)';
                        }, i * 100);
                    });
                } else if (entry.target.classList.contains('spoc-container')) {
                    const cards = entry.target.querySelectorAll('.spoc-card');
                    cards.forEach((card, i) => {
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0) rotateY(0)';
                            card.style.transition = 'all 0.7s cubic-bezier(0.2, 0.8, 0.3, 1)';
                        }, i * 150);
                    });
                } else {
                    // Default animation
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.transition = 'all 0.8s cubic-bezier(0.2, 0.8, 0.3, 1)';
                }
            }
        });
    }, observerOptions);
    
    // Observe sections with initial transforms
    document.querySelectorAll('section:not(#hero)').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(40px)';
        observer.observe(section);
    });
    
    // Observe cards with 3D effect
    document.querySelectorAll('.event-card, .spoc-card, .team-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) rotateY(10deg)';
        card.style.transformOrigin = 'center bottom';
        observer.observe(card);
    });
    
    // Add subtle parallax to hero background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
            hero.style.transition = 'transform 0.1s ease-out';
        }
    });
}

// ================= ENHANCED PARTICLES =================
function generateEnhancedParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Varying sizes and colors
        const size = Math.random() * 3 + 1;
        particle.style.width = particle.style.height = size + 'px';
        
        // Random color from gradient
        const colors = [
            'rgba(255, 42, 0, 0.25)',
            'rgba(255, 85, 0, 0.2)',
            'rgba(179, 0, 0, 0.2)',
            'rgba(255, 0, 64, 0.15)'
        ];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        // Random animation properties
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 20;
        particle.style.animation = `float ${duration}s infinite ${delay}s linear`;
        
        // Add subtle glow
        particle.style.boxShadow = '0 0 5px currentColor';
        
        particlesContainer.appendChild(particle);
    }
}

// ================= ENHANCED MOBILE MENU =================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        
        if (navMenu.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-times');
            document.body.style.overflow = 'hidden';
            
            // Animate menu items
            const menuItems = navMenu.querySelectorAll('li');
            menuItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                    item.style.transition = `all 0.3s ease ${index * 0.1}s`;
                }, 50);
            });
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
            document.body.style.overflow = 'auto';
        }
    });
}

// ================= SMOOTH SCROLLING WITH OFFSET =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (!targetElement) return;
        
        // Close mobile menu if open
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.replace('fa-times', 'fa-bars');
            }
            document.body.style.overflow = 'auto';
        }
        
        // Calculate scroll position with offset
        const headerOffset = document.querySelector('header').offsetHeight || 80;
        const targetPosition = targetElement.offsetTop - headerOffset;
        
        // Smooth scroll with easing
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 1000;
        let start = null;
        
        function animation(currentTime) {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const progress = Math.min(timeElapsed / duration, 1);
            
            // Easing function (easeInOutCubic)
            const easeProgress = progress < 0.5 
                ? 4 * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;
            
            window.scrollTo(0, startPosition + distance * easeProgress);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }
        
        requestAnimationFrame(animation);
    });
});

// ================= ENHANCED FORM SUBMISSION =================
const registrationForm = document.getElementById('registrationForm');
if (registrationForm) {
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const button = this.querySelector('button');
        if (!button) return;
        
        const originalText = button.textContent;
        const originalBg = button.style.background;
        const originalColor = button.style.color;
        const originalShadow = button.style.boxShadow;
        
        // Show loading state with animation
        button.disabled = true;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> PROCESSING';
        button.style.transform = 'scale(0.98)';
        button.style.transition = 'all 0.3s ease';
        
        // Simulate API call with progress indication
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 20;
            if (progress >= 100) {
                clearInterval(progressInterval);
                
                // Success animation
                button.innerHTML = '<i class="fas fa-check"></i> REGISTERED!';
                button.style.background = 'linear-gradient(45deg, #00cc00, #009900)';
                button.style.color = '#000';
                button.style.boxShadow = '0 0 30px rgba(0, 204, 0, 0.7)';
                button.style.transform = 'scale(1.05)';
                
                // Add confetti effect on success
                createSuccessConfetti();
                
                // Reset after celebration
                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.disabled = false;
                    button.style.background = originalBg;
                    button.style.color = originalColor;
                    button.style.boxShadow = originalShadow;
                    button.style.transform = 'scale(1)';
                    registrationForm.reset();
                    
                    // Reset form labels
                    document.querySelectorAll('label').forEach(label => {
                        label.style.top = "1.2rem";
                        label.style.left = "1.2rem";
                        label.style.fontSize = "1.1rem";
                    });
                }, 2000);
            }
        }, 300);
    });
}

// ================= SUCCESS CONFETTI =================
function createSuccessConfetti() {
    const form = document.querySelector('form');
    if (!form) return;
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.cssText = `
                position: absolute;
                width: 8px;
                height: 8px;
                background: linear-gradient(45deg, var(--ember), var(--fire), var(--gold));
                border-radius: 2px;
                top: 50%;
                left: 50%;
                opacity: 0;
                z-index: 1000;
                pointer-events: none;
            `;
            
            form.appendChild(confetti);
            
            // Random properties
            const angle = Math.random() * Math.PI * 2;
            const distance = 100 + Math.random() * 200;
            const targetX = Math.cos(angle) * distance;
            const targetY = Math.sin(angle) * distance;
            const rotation = Math.random() * 720 - 360;
            const colorAngle = Math.random() * 360;
            
            confetti.style.background = `linear-gradient(45deg, 
                hsl(${colorAngle}, 100%, 50%), 
                hsl(${(colorAngle + 60) % 360}, 100%, 50%), 
                hsl(${(colorAngle + 120) % 360}, 100%, 50%))`;
            
            // Animate confetti
            confetti.animate([
                { 
                    transform: 'translate(-50%, -50%) scale(0) rotate(0deg)',
                    opacity: 0
                },
                { 
                    transform: 'translate(-50%, -50%) scale(1) rotate(0deg)',
                    opacity: 1,
                    offset: 0.1
                },
                { 
                    transform: `translate(calc(-50% + ${targetX}px), calc(-50% + ${targetY}px)) scale(0.5) rotate(${rotation}deg)`,
                    opacity: 0
                }
            ], {
                duration: 1500,
                easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)'
            });
            
            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 1500);
            
        }, i * 30);
    }
}

// ================= ENHANCED CARD HOVER EFFECTS =================
document.querySelectorAll('.event-card, .spoc-card, .team-card').forEach(card => {
    const icon = card.querySelector('i');
    
    card.addEventListener('mouseenter', () => {
        // 3D lift effect
        card.style.transform = 'translateY(-10px) rotateX(5deg) rotateY(5deg)';
        card.style.transition = 'all 0.4s cubic-bezier(0.2, 0.8, 0.3, 1)';
        card.style.boxShadow = '0 20px 40px rgba(255, 42, 0, 0.3)';
        
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(15deg)';
            icon.style.transition = 'all 0.4s cubic-bezier(0.2, 0.8, 0.3, 1)';
            icon.style.color = 'var(--fire)';
            icon.style.textShadow = '0 0 20px var(--fire)';
        }
        
        // Add subtle glow to card border
        card.style.borderColor = 'var(--ember)';
    });
    
    card.addEventListener('mouseleave', () => {
        // Smooth return
        card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
        card.style.transition = 'all 0.5s cubic-bezier(0.2, 0.8, 0.3, 1)';
        card.style.boxShadow = '0 0 20px rgba(255, 42, 0, 0.2)';
        card.style.borderColor = 'rgba(255, 42, 0, 0.3)';
        
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
            icon.style.transition = 'all 0.5s cubic-bezier(0.2, 0.8, 0.3, 1)';
            icon.style.color = 'var(--ember)';
            icon.style.textShadow = '0 0 15px var(--ember)';
        }
    });
});

// ================= INITIALIZE WITH DELAY =================
setTimeout(() => {
    generateEnhancedParticles();
    
    // Add CSS for new effects
    const enhancedCSS = `
        /* Enhanced particle animations */
        .completion-particle {
            animation: particleBurst 0.8s cubic-bezier(0.2, 0.8, 0.3, 1) forwards;
        }
        
        @keyframes particleBurst {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 0;
            }
            20% {
                transform: translate(-50%, -50%) scale(1);
                opacity: 0.8;
            }
            100% {
                transform: var(--target-position) scale(0.5);
                opacity: 0;
            }
        }
        
        /* Confetti animation */
        .confetti {
            animation: confettiFall 1.5s cubic-bezier(0.2, 0.8, 0.3, 1) forwards;
        }
        
        /* Smooth transitions for all interactive elements */
        a, button, .card, input, textarea {
            transition: all 0.3s cubic-bezier(0.2, 0.8, 0.3, 1) !important;
        }
        
        /* Enhanced text rendering */
        .hero h1 {
            transition: text-shadow 0.5s ease, transform 0.3s ease !important;
        }
        
        /* Subtle background pulse */
        @keyframes subtlePulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.95; }
        }
        
        .hero {
            animation: subtlePulse 8s infinite ease-in-out;
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = enhancedCSS;
    document.head.appendChild(style);
    
}, 500);

// ================= ENHANCED RESIZE HANDLER =================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    
    // Add visual feedback for resize
    document.body.style.opacity = '0.9';
    document.body.style.transition = 'opacity 0.2s ease';
    
    resizeTimer = setTimeout(() => {
        const particlesContainer = document.getElementById('particles');
        if (particlesContainer) {
            particlesContainer.innerHTML = '';
            generateEnhancedParticles();
        }
        
        // Restore opacity
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.3s ease';
        
    }, 300);
});

// ================= VIEWPORT CHECKER =================
function isElementInViewport(el, offset = 0) {
    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;
    
    return (
        rect.top <= windowHeight - offset &&
        rect.left <= windowWidth - offset &&
        rect.bottom >= offset &&
        rect.right >= offset
    );
}

// ================= SCROLL PROGRESS INDICATOR =================
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const st = window.pageYOffset || document.documentElement.scrollTop;
    
    // Update particle speed based on scroll direction
    const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    
    document.querySelectorAll('.particle').forEach(particle => {
        const speed = 10 + (scrollPercent * 3);
        particle.style.animationDuration = `${speed}s`;
    });
    
    // Add subtle effects based on scroll position
    const header = document.querySelector('header');
    if (header) {
        if (st > lastScrollTop && st > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
            header.style.transition = 'transform 0.3s ease';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
            header.style.transition = 'transform 0.3s ease';
        }
    }
    
    lastScrollTop = st <= 0 ? 0 : st;
});

// ================= PAGE LOAD FINAL TOUCHES =================
window.addEventListener('load', () => {
    // Add a class to body when fully loaded
    document.body.classList.add('loaded');
    
    // Add subtle animation to page content
    setTimeout(() => {
        document.querySelectorAll('.hero-content > *').forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                el.style.transition = `all 0.6s ease ${index * 0.1}s`;
            }, 100);
        });
    }, 500);
    
    // Initialize tooltips or other UI enhancements
    initTooltips();
});

// ================= TOOLTIP INITIALIZATION =================
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(el => {
        el.addEventListener('mouseenter', (e) => {
            const tooltipText = el.getAttribute('data-tooltip');
            if (!tooltipText) return;
            
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = tooltipText;
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(10, 0, 0, 0.9);
                color: var(--ember);
                padding: 8px 12px;
                border-radius: 4px;
                font-size: 0.9rem;
                white-space: nowrap;
                z-index: 9999;
                pointer-events: none;
                border: 1px solid var(--ember);
                box-shadow: 0 0 15px rgba(255, 42, 0, 0.3);
                opacity: 0;
                transform: translateY(10px);
                transition: all 0.3s ease;
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = el.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            
            // Show tooltip
            setTimeout(() => {
                tooltip.style.opacity = '1';
                tooltip.style.transform = 'translateY(0)';
            }, 10);
            
            // Store reference to remove later
            el._tooltip = tooltip;
        });
        
        el.addEventListener('mouseleave', () => {
            if (el._tooltip) {
                el._tooltip.style.opacity = '0';
                el._tooltip.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    if (el._tooltip && el._tooltip.parentNode) {
                        el._tooltip.parentNode.removeChild(el._tooltip);
                        delete el._tooltip;
                    }
                }, 300);
            }
        });
    });
}

// ================= FINAL INITIALIZATION =================
document.addEventListener('DOMContentLoaded', () => {
    // Set initial state for smooth transitions
    document.body.style.opacity = '0';
    
    // Load fonts and then show content
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            // Fade in entire page
            document.body.style.transition = 'opacity 0.8s ease';
            document.body.style.opacity = '1';
            
            // Add loaded class for CSS animations
            setTimeout(() => {
                document.body.classList.add('page-loaded');
            }, 100);
        });
    } else {
        // Fallback if fonts API not available
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.8s ease';
            document.body.style.opacity = '1';
            document.body.classList.add('page-loaded');
        }, 500);
    }
    
    // Add a subtle heartbeat effect to the main title
    setInterval(() => {
        if (typingComplete && typingText) {
            typingText.style.transform = 'scale(1.005)';
            typingText.style.transition = 'transform 0.5s ease';
            
            setTimeout(() => {
                if (typingText) {
                    typingText.style.transform = 'scale(1)';
                    typingText.style.transition = 'transform 0.5s ease';
                }
            }, 500);
        }
    }, 3000);
});

// ================= UTILITY FUNCTIONS =================
function safeQuerySelector(selector) {
    try {
        return document.querySelector(selector);
    } catch (e) {
        console.warn(`Element not found: ${selector}`);
        return null;
    }
}

// Initialize safe elements with error handling
try {
    const safeElements = {
        typingText: safeQuerySelector('#typingText'),
        typingCursor: safeQuerySelector('#typingCursor'),
        loaderProgress: safeQuerySelector('#loaderProgress'),
        loaderText: safeQuerySelector('#loaderText')
    };
    
    // Log initialization status
    console.log('🎯 FESTRONIX 2.0 - Enhanced version initialized');
    
} catch (error) {
    console.error('Error during initialization:', error);
}
// Video Background Control
document.addEventListener('DOMContentLoaded', function() {
    // Initialize video
    const video = document.querySelector('.video-background video');
    
    if (video) {
        // Add fallback video sources (you can add your own preferred videos)
        const videoSources = [
            'https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-particle-flow-33587-large.mp4',
            'https://assets.mixkit.co/videos/preview/mixkit-circuit-connection-on-black-background-38952-large.mp4',
            'https://assets.mixkit.co/videos/preview/mixkit-red-data-particles-flowing-through-darkness-34444-large.mp4',
            'https://assets.mixkit.co/videos/preview/mixkit-futuristic-neon-lights-abstract-background-33429-large.mp4'
        ];
        
        // Select a random video or use a specific one
        const randomVideo = videoSources[Math.floor(Math.random() * videoSources.length)];
        video.src = randomVideo;
        
        // Try to play video
        video.play().catch(e => {
            console.log('Video autoplay prevented:', e);
            // Show play button if autoplay is blocked
            showVideoPlayButton();
        });
        
        // Adjust video quality based on device
        const updateVideoQuality = () => {
            const isMobile = window.innerWidth < 768;
            if (isMobile) {
                // Use lighter video for mobile
                video.src = 'https://assets.mixkit.co/videos/preview/mixkit-red-data-particles-flowing-through-darkness-34444-large.mp4';
            }
        };
        
        // Initial quality check
        updateVideoQuality();
        
        // Listen for resize events
        window.addEventListener('resize', updateVideoQuality);
    }
    
    // Create dynamic embers
    createDynamicEmbers(15);
    
    // Create particle trails
    createParticleTrails(8);
});

// Dynamic ember creation
function createDynamicEmbers(count) {
    const container = document.querySelector('.floating-embers');
    if (!container) return;
    
    // Clear existing embers
    container.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const ember = document.createElement('div');
        ember.className = 'ember';
        ember.style.left = `${Math.random() * 100}%`;
        ember.style.animationDuration = `${5 + Math.random() * 10}s`;
        ember.style.animationDelay = `${Math.random() * 5}s`;
        
        // Random color
        const colors = ['blood', 'ember', 'fire', 'neon-red'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        ember.style.background = `var(--${randomColor})`;
        
        // Random size
        const size = 2 + Math.random() * 4;
        ember.style.width = `${size}px`;
        ember.style.height = `${size}px`;
        
        container.appendChild(ember);
    }
}

// Particle trails
function createParticleTrails(count) {
    const container = document.querySelector('.particles');
    if (!container) return;
    
    container.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.width = `${2 + Math.random() * 4}px`;
        particle.style.height = particle.style.width;
        particle.style.animationDuration = `${8 + Math.random() * 12}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.background = `var(--${['blood', 'ember', 'fire'][Math.floor(Math.random() * 3)]})`;
        container.appendChild(particle);
    }
}

// Video play button for autoplay restrictions
function showVideoPlayButton() {
    const playBtn = document.createElement('button');
    playBtn.className = 'video-play-btn';
    playBtn.innerHTML = '<i class="fas fa-play"></i> PLAY BACKGROUND';
    playBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 12px 24px;
        background: linear-gradient(45deg, var(--blood), var(--ember));
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        z-index: 1000;
        font-family: 'Orbitron', monospace;
        font-weight: 700;
        font-size: 0.9rem;
        box-shadow: 0 0 20px rgba(255, 42, 0, 0.6);
        display: flex;
        align-items: center;
        gap: 10px;
        transition: all 0.3s ease;
    `;
    
    playBtn.addEventListener('mouseenter', () => {
        playBtn.style.transform = 'scale(1.05)';
        playBtn.style.boxShadow = '0 0 30px rgba(255, 42, 0, 0.8)';
    });
    
    playBtn.addEventListener('mouseleave', () => {
        playBtn.style.transform = 'scale(1)';
        playBtn.style.boxShadow = '0 0 20px rgba(255, 42, 0, 0.6)';
    });
    
    playBtn.addEventListener('click', () => {
        const video = document.querySelector('.video-background video');
        if (video) {
            video.play();
            playBtn.style.display = 'none';
        }
    });
    
    document.body.appendChild(playBtn);
}

// Video brightness control on scroll
window.addEventListener('scroll', () => {
    const video = document.querySelector('.video-background video');
    if (video) {
        const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        const brightness = 0.4 + (scrollPercent * 0.3);
        video.style.filter = `
            brightness(${brightness}) 
            contrast(${1.1 + scrollPercent * 0.2}) 
            saturate(${1.2 + scrollPercent * 0.2})
            hue-rotate(${-20 + scrollPercent * 10}deg)
            blur(${0.5 - scrollPercent * 0.2}px)
        `;
    }
});