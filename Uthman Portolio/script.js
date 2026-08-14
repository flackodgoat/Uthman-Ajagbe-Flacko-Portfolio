/* ============================================
   UTHMAN AJAGBE PORTFOLIO - JAVASCRIPT
   ============================================ */

// ============================================
// 1. INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initMobileMenu();
    initSmoothScroll();
    initButtons();
    initForm();
    initStatCounters();
    initScrollReveal();
    updateActiveNavLink();
});

// ============================================
// 2. THEME TOGGLE (LIGHT/DARK MODE)
// ============================================

const initTheme = () => {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme
    let currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    html.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    // Toggle theme on click
    themeToggle.addEventListener('click', () => {
        currentTheme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', currentTheme);
        localStorage.setItem('theme', currentTheme);
        updateThemeIcon(currentTheme);
    });
};

const updateThemeIcon = (theme) => {
    const themeIcon = document.querySelector('.theme-icon');
    if (theme === 'dark') {
        // Moon icon when in dark mode (click to switch to light)
        themeIcon.innerHTML = `
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        `;
    } else {
        // Sun icon when in light mode (click to switch to dark)
        themeIcon.innerHTML = `
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        `;
    }
};

// ============================================
// 3. MOBILE MENU
// ============================================

const initMobileMenu = () => {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');
    
    // Open menu
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.classList.add('no-scroll');
    });
    
    // Close menu
    const closeMenu = () => {
        mobileMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };
    
    mobileMenuClose.addEventListener('click', closeMenu);
    
    // Close menu when a link is clicked
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Close menu when clicking outside
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            closeMenu();
        }
    });
};

// ============================================
// 4. SMOOTH SCROLL & NAVIGATION
// ============================================

const initNavigation = () => {
    const navLinks = document.querySelectorAll('.nav__link, .mobile-menu__link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Handle anchor links
            if (href && href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Smooth scroll
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update URL without page jump
                    if (window.history.pushState) {
                        window.history.pushState(null, null, href);
                    }
                }
            }
        });
    });
};

const initSmoothScroll = () => {
    // Smooth scroll for any anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
            }
        });
    });
};

// Update active nav link based on scroll position
const updateActiveNavLink = () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');
    
    const handleScroll = () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const scrollPosition = window.scrollY + 100;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Call on load
};

// ============================================
// 5. CTA BUTTONS
// ============================================

const initButtons = () => {
    const viewWorkBtn = document.getElementById('viewWorkBtn');
    const letsTalkBtn = document.getElementById('letsTalkBtn');
    
    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', () => {
            const workSection = document.getElementById('work');
            if (workSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = workSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    if (letsTalkBtn) {
        letsTalkBtn.addEventListener('click', () => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = contactSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
};

// ============================================
// 6. CONTACT FORM
// ============================================

const initForm = () => {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            // Clear previous errors
            clearErrors();
            
            // Validate
            let isValid = true;
            
            if (!name.value.trim()) {
                showError('nameError', 'Please enter your name');
                isValid = false;
            }
            
            if (!email.value.trim()) {
                showError('emailError', 'Please enter your email');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError('emailError', 'Please enter a valid email');
                isValid = false;
            }
            
            if (!message.value.trim()) {
                showError('messageError', 'Please enter a message');
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                const successMsg = document.getElementById('formSuccess');
                successMsg.style.display = 'block';
                
                // Reset form
                form.reset();
                
                // You can later connect this to:
                // - Formspree (formspree.io)
                // - EmailJS (emailjs.com)
                // - Your own backend API
                
                console.log('Form submitted:', {
                    name: name.value,
                    email: email.value,
                    message: message.value
                });
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 5000);
            }
        });
    }
};

const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const showError = (errorId, message) => {
    const errorElement = document.getElementById(errorId);
    const inputId = errorId.replace('Error', '');
    const inputElement = document.getElementById(inputId);
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    if (inputElement) {
        inputElement.classList.add('error');
        inputElement.addEventListener('focus', () => {
            inputElement.classList.remove('error');
            errorElement.classList.remove('show');
        }, { once: true });
    }
};

const clearErrors = () => {
    document.querySelectorAll('.form-error').forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
    
    document.querySelectorAll('.form-input').forEach(input => {
        input.classList.remove('error');
    });
};

// ============================================
// 7. STAT COUNTERS (ANIMATED NUMBERS)
// ============================================

const initStatCounters = () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    const animateCounters = () => {
        if (hasAnimated) return;
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            let current = 0;
            const increment = Math.ceil(target / 30); // Animate over ~30 frames
            
            const updateNumber = () => {
                current += increment;
                
                if (current >= target) {
                    stat.textContent = target;
                    hasAnimated = true;
                } else {
                    stat.textContent = current;
                    requestAnimationFrame(updateNumber);
                }
            };
            
            // Trigger animation when stats section comes into view
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && !hasAnimated) {
                    updateNumber();
                }
            }, { threshold: 0.5 });
            
            observer.observe(stat);
        });
    };
    
    // Start animation when DOM is ready or when scrolled into view
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateCounters();
            }
        }, { threshold: 0.3 });
        
        observer.observe(statsSection);
    }
};

// ============================================
// 8. SCROLL REVEAL ANIMATIONS
// ============================================

const initScrollReveal = () => {
    const revealElements = document.querySelectorAll(
        '.service-card, .experience-card, .project-showcase, .stat-card, .about__text'
    );
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        observer.observe(element);
    });
};

// ============================================
// 9. HELPER FUNCTIONS
// ============================================

// Debounce function for scroll events
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// ============================================
// 10. KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', (e) => {
    // ESC to close mobile menu
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    }
});

// ============================================
// 11. CONSOLE MESSAGE (OPTIONAL)
// ============================================

console.log('%cHey, welcome to my portfolio!', 'font-size: 16px; font-weight: bold; color: #d97757;');
console.log('%cFeel free to check out the code or reach out to me!', 'font-size: 14px; color: #d97757;');
