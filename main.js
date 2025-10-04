// ===== MAIN APPLICATION =====
class App {
    constructor() {
        this.init();
    }

    init() {
        this.initNavigation();
        this.initForms();
        this.initScrollEffects();
        this.initAnimations();
        this.initSlider();
        
        this.bindEvents();
        
        console.log('App initialized successfully');
    }

    initNavigation() {
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navLinks = document.querySelector('.nav-links');
        const navbar = document.getElementById('navbar');

        // Mobile menu toggle
        if (mobileMenuBtn && navLinks) {
            mobileMenuBtn.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                mobileMenuBtn.setAttribute(
                    'aria-expanded',
                    navLinks.classList.contains('active')
                );
                
                // Animate hamburger icon
                const icon = mobileMenuBtn.querySelector('i');
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        }

        // Close mobile menu when clicking on links
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks) {
                    navLinks.classList.remove('active');
                }
                if (mobileMenuBtn) {
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    const icon = mobileMenuBtn.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
        });

        // Navbar scroll effect
        if (navbar) {
            let ticking = false;
            
            const updateNavbar = () => {
                if (window.scrollY > 100) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                ticking = false;
            };
            
            window.addEventListener('scroll', () => {
                if (!ticking) {
                    requestAnimationFrame(updateNavbar);
                    ticking = true;
                }
            });
        }
    }

    initForms() {
        const consultationForm = document.getElementById('consultation-form');
        
        if (consultationForm) {
            consultationForm.addEventListener('submit', this.handleFormSubmit.bind(this));
            
            // Add real-time validation
            this.initFormValidation(consultationForm);
        }

        // Phone input mask
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', this.formatPhoneNumber.bind(this));
        }
    }

    initAnimations() {
        // Initialize text animations with delays
        const animatedTexts = document.querySelectorAll('.flowtext .tn-atom');
        animatedTexts.forEach((text, index) => {
            text.style.animationDelay = `${index * 0.1}s`;
        });

        // Intersection Observer for fade-in animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Add staggered animation for cards
                    if (entry.target.classList.contains('service-card') || 
                        entry.target.classList.contains('strategy-card') ||
                        entry.target.classList.contains('advantage-card')) {
                        const parent = entry.target.parentNode;
                        if (parent && parent.children) {
                            const index = Array.from(parent.children).indexOf(entry.target);
                            const delay = index * 100;
                            entry.target.style.transitionDelay = `${delay}ms`;
                        }
                    }
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe all fade-in elements
        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    initSlider() {
        // Initialize modern slider
        if (document.querySelector('.modern-slider')) {
            new ModernSlider();
        }
    }

    initFormValidation(form) {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                this.clearFieldError(input);
            });
        });
    }

    validateField(field) {
        this.clearFieldError(field);
        
        // Required fields validation
        if (field.hasAttribute('required') && !field.value.trim()) {
            this.showFieldError(field, 'Это поле обязательно для заполнения');
            return false;
        }
        
        // Email validation
        if (field.type === 'email' && field.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                this.showFieldError(field, 'Введите корректный email адрес');
                return false;
            }
        }
        
        // Phone validation
        if (field.type === 'tel' && field.value.trim()) {
            const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
            if (!phoneRegex.test(field.value)) {
                this.showFieldError(field, 'Введите телефон в формате +7 (999) 123-45-67');
                return false;
            }
        }
        
        // Textarea length validation
        if (field.type === 'textarea' && field.value.length > 500) {
            this.showFieldError(field, 'Сообщение не должно превышать 500 символов');
            return false;
        }
        
        return true;
    }

    showFieldError(field, message) {
        field.classList.add('error');
        
        let errorElement = field.parentNode.querySelector('.field-error');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    initScrollEffects() {
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const navbar = document.getElementById('navbar');
                    const navbarHeight = navbar ? navbar.offsetHeight : 0;
                    const targetPosition = target.offsetTop - navbarHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        
        // Validate all fields
        let isValid = true;
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            this.showFormMessage('Пожалуйста, исправьте ошибки в форме', 'error');
            return;
        }
        
        // Add loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Отправка...';
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        
        // Simulate form submission
        setTimeout(() => {
            this.showFormMessage('Заявка отправлена! Мы свяжемся с вами в ближайшее время.', 'success');
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }, 2000);
    }

    showFormMessage(message, type) {
        // Remove existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageElement = document.createElement('div');
        messageElement.className = `form-message form-message--${type}`;
        messageElement.textContent = message;
        
        const form = document.getElementById('consultation-form');
        if (form) {
            form.insertBefore(messageElement, form.firstChild);
            
            // Auto-remove after 5 seconds
            setTimeout(() => {
                if (messageElement.parentNode) {
                    messageElement.remove();
                }
            }, 5000);
        }
    }

    formatPhoneNumber(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            value = value.match(/(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/);
            value = !value[2] ? value[1] : '+7 (' + value[2] + 
                   (value[3] ? ') ' + value[3] : '') +
                   (value[4] ? '-' + value[4] : '') +
                   (value[5] ? '-' + value[5] : '');
        }
        
        e.target.value = value;
    }

    bindEvents() {
        // Window resize handler
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.handleResize();
            }, 250);
        });

        // Page load animations
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
        });
    }

    handleResize() {
        // Close mobile menu on resize to desktop
        const navLinks = document.querySelector('.nav-links');
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        
        if (window.innerWidth > 768 && navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            if (mobileMenuBtn) {
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        }
    }
}

// ===== MODERN SLIDER - ИСПРАВЛЕННЫЙ =====
class ModernSlider {
    constructor() {
        this.slider = document.querySelector('.modern-slider');
        this.track = document.querySelector('.slider-track');
        this.slides = document.querySelectorAll('.slide');
        this.thumbnails = document.querySelectorAll('.thumbnail');
        this.dots = document.querySelectorAll('.pagination-dot');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        
        this.currentIndex = 0;
        this.slideCount = this.slides.length;
        this.isAnimating = false;
        this.animationDuration = 800;
        
        this.init();
    }

    init() {
        if (this.slideCount === 0) return;

        console.log('Initializing slider with', this.slideCount, 'slides');

        // Event listeners
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        this.thumbnails.forEach(thumb => {
            thumb.addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.getAttribute('data-index'));
                this.goToSlide(index);
            });
        });
        
        this.dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.getAttribute('data-index'));
                this.goToSlide(index);
            });
        });
        
        // Initial update
        this.updateSlider();
        
        console.log('Modern Slider initialized successfully');
    }

    updateSlider() {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        
        // Update slides visibility
        this.slides.forEach((slide, index) => {
            if (slide) {
                if (index === this.currentIndex) {
                    slide.classList.add('active');
                } else {
                    slide.classList.remove('active');
                }
            }
        });
        
        // Update thumbnails
        this.thumbnails.forEach((thumb, index) => {
            if (thumb) {
                thumb.classList.toggle('active', index === this.currentIndex);
            }
        });
        
        // Update dots
        this.dots.forEach((dot, index) => {
            if (dot) {
                dot.classList.toggle('active', index === this.currentIndex);
            }
        });
        
        // Reset animation flag
        setTimeout(() => {
            this.isAnimating = false;
        }, this.animationDuration);
    }

    nextSlide() {
        if (this.isAnimating) return;
        
        this.currentIndex = (this.currentIndex + 1) % this.slideCount;
        this.updateSlider();
    }

    prevSlide() {
        if (this.isAnimating) return;
        
        this.currentIndex = (this.currentIndex - 1 + this.slideCount) % this.slideCount;
        this.updateSlider();
    }

    goToSlide(index) {
        if (this.isAnimating || index < 0 || index >= this.slideCount || index === this.currentIndex) return;
        
        this.currentIndex = index;
        this.updateSlider();
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new App();
    });
} else {
    new App();
}