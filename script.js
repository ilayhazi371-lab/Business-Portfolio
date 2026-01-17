document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // 2. Guest Counter
    const guestCount = document.getElementById('guestCount');
    const minusBtn = document.querySelector('.guest-btn.minus');
    const plusBtn = document.querySelector('.guest-btn.plus');
    
    if (guestCount && minusBtn && plusBtn) {
        let count = 2;
        
        minusBtn.addEventListener('click', () => {
            if (count > 1) {
                count--;
                guestCount.textContent = count;
            }
        });
        
        plusBtn.addEventListener('click', () => {
            if (count < 10) {
                count++;
                guestCount.textContent = count;
            }
        });
    }

    // 3. RSVP Form Handling
    const form = document.getElementById('rsvpForm');
    const feedback = document.getElementById('formFeedback');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = form.querySelector('button');
            btn.innerText = 'שולח...';
            btn.disabled = true;

            setTimeout(() => {
                form.style.display = 'none';
                feedback.classList.remove('hidden');
            }, 800);
        });
    }

    // 4. Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
