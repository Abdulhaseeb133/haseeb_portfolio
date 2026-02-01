/* ===== JavaScript for Portfolio ===== */
document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });

    // Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active Navigation on Scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        const scrollY = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav);

    // Scroll Animations
    const animatedElements = document.querySelectorAll('.skill-card, .project-card, .timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    // Animate skill progress bars
                    const progress = entry.target.querySelector('.skill-progress');
                    if (progress) {
                        const value = progress.getAttribute('data-progress');
                        progress.style.width = `${value}%`;
                    }
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));

    // Skills Filter
    const skillsFilter = document.querySelectorAll('.skills-filter .filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    skillsFilter.forEach(btn => {
        btn.addEventListener('click', () => {
            skillsFilter.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            
            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => card.classList.add('visible'), 10);
                } else {
                    card.style.display = 'none';
                    card.classList.remove('visible');
                }
            });
        });
    });

    // Projects Filter
    const projectsFilter = document.querySelectorAll('.projects-filter .filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    projectsFilter.forEach(btn => {
        btn.addEventListener('click', () => {
            projectsFilter.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => card.classList.add('visible'), 10);
                } else {
                    card.style.display = 'none';
                    card.classList.remove('visible');
                }
            });
        });
    });

    // Contact Form Validation
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        
        // Validate Name
        const name = document.getElementById('name');
        const nameGroup = name.closest('.form-group');
        if (name.value.trim().length < 2) {
            nameGroup.classList.add('error');
            nameGroup.querySelector('.error-message').textContent = 'Please enter a valid name';
            valid = false;
        } else {
            nameGroup.classList.remove('error');
            nameGroup.querySelector('.error-message').textContent = '';
        }

        // Validate Email
        const email = document.getElementById('email');
        const emailGroup = email.closest('.form-group');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            emailGroup.classList.add('error');
            emailGroup.querySelector('.error-message').textContent = 'Please enter a valid email';
            valid = false;
        } else {
            emailGroup.classList.remove('error');
            emailGroup.querySelector('.error-message').textContent = '';
        }

        // Validate Message
        const message = document.getElementById('message');
        const msgGroup = message.closest('.form-group');
        if (message.value.trim().length < 10) {
            msgGroup.classList.add('error');
            msgGroup.querySelector('.error-message').textContent = 'Message must be at least 10 characters';
            valid = false;
        } else {
            msgGroup.classList.remove('error');
            msgGroup.querySelector('.error-message').textContent = '';
        }

        if (valid) {
            successMsg.classList.add('show');
            form.reset();
            setTimeout(() => successMsg.classList.remove('show'), 5000);
        }
    });

    // Remove error on input
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
        input.addEventListener('input', () => {
            input.closest('.form-group').classList.remove('error');
            input.closest('.form-group').querySelector('.error-message').textContent = '';
        });
    });

    // Navbar background on scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = 'var(--shadow)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
});
