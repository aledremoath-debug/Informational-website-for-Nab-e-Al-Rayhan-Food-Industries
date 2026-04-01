document.addEventListener('DOMContentLoaded', () => {
    // 0. Initialize Components (Navbar, Footer, WhatsApp Button)
    try {
        initComponents();
    } catch (e) {
        console.error('Error initializing components:', e);
    }

    // 1. Hide Page Loader - FAST (reduced from 1500ms to 300ms)
    const loader = document.querySelector('.page-loader');
    if (loader) {
        // Hide immediately when DOM is ready
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => loader.remove(), 300);
        }, 50);
    }

    // 2. Scroll Reveal Observer
    try {
        const revealOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, revealOptions);

        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
            revealObserver.observe(el);
        });

        // SAFETY FALLBACK: Ensure elements are revealed even if observer fails or doesn't trigger
        setTimeout(() => {
            document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
                if (!el.classList.contains('active')) {
                    el.classList.add('active');
                }
            });
        }, 1000);

    } catch (e) {
        console.error('Reveal animation error:', e);
        // Immediate fallback in case of error
        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
            el.classList.add('active');
        });
    }

    // 3. Navbar Scroll Class with Shadow Enhancement
    try {
        const handleScroll = () => {
            const navbar = document.querySelector('.navbar');

            if (navbar) {
                // Add shadow on scroll
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                    navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
                } else {
                    navbar.classList.remove('scrolled');
                    navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
                }
                navbar.style.background = '#ffffff';
                navbar.style.borderBottom = '1px solid rgba(0, 0, 0, 0.1)';
            }
        };
        window.addEventListener('scroll', handleScroll);
    } catch (e) {
        console.error('Scroll handler error:', e);
    }

    // 4. Hero Slider Logic with Controls
    try {
        initHeroSlider();
    } catch (e) {
        console.error('Hero slider error:', e);
    }

    // 5. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 6. Mobile Menu Toggle
    try {
        initMobileMenu();
    } catch (e) {
        console.error('Mobile menu error:', e);
    }
});

/**
 * Initialize Hero Slider with Controls and Dots
 */
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;

    let currentSlide = 0;
    const totalSlides = slides.length;
    const slider = document.querySelector('.hero-slider');

    // Create navigation arrows
    const prevBtn = document.createElement('button');
    prevBtn.className = 'slider-nav prev';
    prevBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';

    const nextBtn = document.createElement('button');
    nextBtn.className = 'slider-nav next';
    nextBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';

    // Create dots container
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'slider-dots';

    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
        dot.dataset.index = i;
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }

    // Append controls to slider
    slider.appendChild(prevBtn);
    slider.appendChild(nextBtn);
    slider.appendChild(dotsContainer);

    // Navigation functions
    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        document.querySelectorAll('.slider-dot')[currentSlide].classList.remove('active');

        currentSlide = index;
        if (currentSlide >= totalSlides) currentSlide = 0;
        if (currentSlide < 0) currentSlide = totalSlides - 1;

        slides[currentSlide].classList.add('active');
        document.querySelectorAll('.slider-dot')[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') nextSlide();
        if (e.key === 'ArrowRight') prevSlide();
    });

    // Auto slide
    let autoSlide = setInterval(nextSlide, 3500);

    // Pause on hover
    slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
    slider.addEventListener('mouseleave', () => {
        autoSlide = setInterval(nextSlide, 3500);
    });

    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) nextSlide();
        if (touchEndX > touchStartX + swipeThreshold) prevSlide();
    }
}

/**
 * Initialize Mobile Menu
 */
function initMobileMenu() {
    // Check if hamburger already exists
    if (document.querySelector('.hamburger')) return;

    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    // Create hamburger button
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '<span></span><span></span><span></span>';

    // Create mobile menu
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.innerHTML = `
        <ul>
            <li><a href="index.html">الرئيسية</a></li>
            <li><a href="products.html">منتجاتنا</a></li>
            <li><a href="about.html">من نحن</a></li>
            <li><a href="contact.html">تواصل معنا</a></li>
        </ul>
    `;

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'menu-overlay';

    // Append elements
    navbar.appendChild(hamburger);
    document.body.appendChild(mobileMenu);
    document.body.appendChild(overlay);

    // Toggle menu
    function toggleMenu() {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    // Close menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', toggleMenu);
    });
}

/**
 * Initialize Components
 * يقرأ الإعدادات من body ويستدعي دوال الـ render للمكونات
 */
function initComponents() {
    // Get configuration from body data attributes
    const body = document.body;
    const currentPage = body.dataset.page || 'index';
    const theme = body.dataset.theme || 'default';

    // Render Navbar
    const navbarContainer = document.getElementById('navbar-container');
    if (navbarContainer && typeof renderNavbar === 'function') {
        renderNavbar('navbar-container', { currentPage, theme });
    }

    // Render Footer
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer && typeof renderFooter === 'function') {
        renderFooter('footer-container', { theme });
    }

    // Render WhatsApp Button
    const whatsappContainer = document.getElementById('whatsapp-container');
    if (whatsappContainer && typeof renderWhatsAppButton === 'function') {
        renderWhatsAppButton('whatsapp-container', {
            phoneNumber: '967737410147'
        });
    }
}
