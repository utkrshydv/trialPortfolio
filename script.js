/* ============================================================
   PORTFOLIO - JavaScript
   Scroll Animations, Navigation, Form Handling
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // NAVBAR: Scroll effect + active link
    // ==========================================
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero');

    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    function highlightActiveLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', () => {
        handleNavbarScroll();
        highlightActiveLink();
    }, { passive: true });

    // ==========================================
    // MOBILE NAV TOGGLE
    // ==========================================
    const navToggle = document.getElementById('navToggle');
    const navLinksContainer = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    // Close mobile nav when a link is clicked
    navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });

    // Close mobile nav on outside click
    document.addEventListener('click', (e) => {
        if (!navLinksContainer.contains(e.target) && !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navLinksContainer.classList.remove('active');
        }
    });

    // ==========================================
    // SCROLL ANIMATIONS (Intersection Observer)
    // ==========================================
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Once visible, stop observing for performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));

    // ==========================================
    // SMOOTH SCROLL (for anchor links)
    // ==========================================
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

    // ==========================================
    // CONTACT FORM (Web3Forms Integration)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) return;

            // Visual feedback - Loading
            const originalHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="ph ph-hourglass"></i> Sending...';
            submitBtn.disabled = true;

            try {
                const formData = new FormData(contactForm);
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                
                const data = await response.json();
                
                if (data.success) {
                    submitBtn.innerHTML = '<i class="ph ph-check-circle"></i> Message Sent!';
                    submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                    contactForm.reset();
                } else {
                    submitBtn.innerHTML = '<i class="ph ph-warning"></i> Error sending';
                    submitBtn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
                }
            } catch (error) {
                submitBtn.innerHTML = '<i class="ph ph-warning"></i> Network Error';
                submitBtn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
            }

            setTimeout(() => {
                submitBtn.innerHTML = originalHTML;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        });
    }

    // ==========================================
    // TYPING EFFECT (Terminal in About)
    // ==========================================
    const terminalOutput = document.querySelector('.terminal-output pre');
    if (terminalOutput) {
        const originalText = terminalOutput.textContent;
        terminalOutput.textContent = '';
        
        const terminalCard = document.querySelector('.about-card');
        const typingObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeText(terminalOutput, originalText, 0);
                    typingObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        if (terminalCard) {
            typingObserver.observe(terminalCard);
        }
    }

    function typeText(element, text, index) {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            const delay = text.charAt(index) === '\n' ? 60 : 18;
            setTimeout(() => typeText(element, text, index + 1), delay);
        }
    }

    // ==========================================
    // PARALLAX on hero orbs (subtle)
    // ==========================================
    const hero = document.querySelector('.hero');
    const orbs = document.querySelectorAll('.hero-orb');

    if (hero && orbs.length > 0) {
        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            orbs.forEach((orb, i) => {
                const speed = (i + 1) * 15;
                orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });
    }

    // ==========================================
    // PAGE LOADER
    // ==========================================
    const pageLoader = document.getElementById('pageLoader');
    if (pageLoader) {
        // Hide loader after content is ready
        setTimeout(() => {
            pageLoader.classList.add('hidden');
        }, 1400);
    }

    // ==========================================
    // BACK TO TOP BUTTON
    // ==========================================
    const backToTop = document.getElementById('backToTop');

    function handleBackToTop() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    if (backToTop) {
        window.addEventListener('scroll', handleBackToTop, { passive: true });

        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================
    // STAT COUNTER ANIMATION
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateCounter(el) {
        const text = el.textContent;
        const match = text.match(/^([\d.]+)(\+?)$/);
        if (!match) return;

        const target = parseFloat(match[1]);
        const suffix = match[2] || '';
        const isDecimal = text.includes('.');
        const duration = 1500;
        const start = performance.now();

        el.textContent = isDecimal ? '0.0' + suffix : '0' + suffix;

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;

            if (isDecimal) {
                el.textContent = current.toFixed(1) + suffix;
            } else {
                el.textContent = Math.floor(current) + suffix;
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = text; // Ensure exact final value
            }
        }

        requestAnimationFrame(update);
    }

    const statsContainer = document.querySelector('.hero-stats');
    if (statsContainer) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(el => animateCounter(el));
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsContainer);
    }

    // ==========================================
    // INIT: Trigger scroll check
    // ==========================================
    handleNavbarScroll();
    highlightActiveLink();
});
