document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle functionality
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLightMode = document.body.classList.contains('light-mode');
            localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
        });
    }

    // Navbar visual changes on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Reveal elements on scroll using Intersection Observer
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // Enhanced cursor glow effect with lerping
    const cursorGlow = document.querySelector('.cursor-glow');
    if (cursorGlow) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let glowX = mouseX;
        let glowY = mouseY;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateGlow() {
            glowX += (mouseX - glowX) * 0.15;
            glowY += (mouseY - glowY) * 0.15;
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
            requestAnimationFrame(animateGlow);
        }
        animateGlow();
    }

    // Modal System
    const modalOverlay = document.getElementById('main-modal');
    const modalContent = document.getElementById('modal-content');
    const modalCloseBtn = document.querySelector('.modal-close');
    const sectionStore = document.getElementById('section-store');
    
    // Links that open modals
    const modalLinks = document.querySelectorAll('a[data-modal]');
    
    let currentOpenSection = null;

    function openModal(sectionId) {
        const targetSection = document.getElementById(sectionId);
        if (!targetSection) return;

        // Move the section into the modal content area
        modalContent.innerHTML = '';
        modalContent.appendChild(targetSection);
        currentOpenSection = targetSection;

        // Reset and re-trigger reveal animations
        const reveals = targetSection.querySelectorAll('.reveal');
        reveals.forEach(el => el.classList.remove('active'));

        // Show modal
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Delay activation slightly to allow modal to start mounting
        setTimeout(() => {
            reveals.forEach(el => el.classList.add('active'));
        }, 10);
    }

    function closeModal() {
        if (!modalOverlay.classList.contains('active')) return;

        modalOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore background scrolling

        // After animation finishes, move the section back to the store
        setTimeout(() => {
            if (currentOpenSection) {
                // Clear active states on close so they animate again next time
                currentOpenSection.querySelectorAll('.reveal').forEach(el => el.classList.remove('active'));
                
                sectionStore.appendChild(currentOpenSection);
                currentOpenSection = null;
                modalContent.innerHTML = '';
            }
        }, 300); // 300ms matches the CSS transition duration
    }

    modalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-modal');
            openModal(targetId);
        });
    });

    // Close on button click
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    // Close on click outside the modal
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // Particle Background System
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        }
        
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
                const colors = ['rgba(59, 130, 246, 0.6)', 'rgba(168, 85, 247, 0.5)'];
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > width) this.x = 0;
                else if (this.x < 0) this.x = width;
                if (this.y > height) this.y = 0;
                else if (this.y < 0) this.y = height;
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            const particleDensity = window.innerWidth < 768 ? 20000 : 15000;
            let numParticles = Math.floor((width * height) / particleDensity);
            if(numParticles > 100) numParticles = 100; // Cap to prevent performance hits
            for (let i = 0; i < numParticles; i++) {
                particles.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            requestAnimationFrame(animateParticles);
        }

        initParticles();
        animateParticles();
    }
});
