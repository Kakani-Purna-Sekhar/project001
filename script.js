document.addEventListener('DOMContentLoaded', () => {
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

    // Custom cursor glow effect
    const cursorGlow = document.querySelector('.cursor-glow');
    if (cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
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

        // Ensure animations trigger immediately inside modal by manually adding 'active'
        targetSection.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));

        // Show modal
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeModal() {
        if (!modalOverlay.classList.contains('active')) return;

        modalOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore background scrolling

        // After animation finishes, move the section back to the store
        setTimeout(() => {
            if (currentOpenSection) {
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
});
