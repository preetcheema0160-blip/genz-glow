/* ============================================
   GenZ Glow — Main JavaScript
   Hamburger, filtering, scroll reveal, ripple
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Mobile Hamburger Menu ---------- */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('open');
            document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
        });

        // Close menu when a nav link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    /* ---------- Product Filtering (Shop Page) ---------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card[data-category]');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.dataset.filter;

            productCards.forEach(card => {
                const match = category === 'all' || card.dataset.category === category;
                card.style.transition = 'opacity .35s, transform .35s';

                if (match) {
                    card.style.display = '';
                    // trigger reflow for animation
                    void card.offsetWidth;
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(.92)';
                    setTimeout(() => { card.style.display = 'none'; }, 350);
                }
            });
        });
    });

    /* ---------- Scroll Reveal ---------- */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ---------- Button Ripple Effect ---------- */
    document.querySelectorAll('.btn-glow, .btn-add-cart, .filter-btn, .btn-submit').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const circle = document.createElement('span');
            circle.classList.add('ripple');
            const d = Math.max(this.clientWidth, this.clientHeight);
            circle.style.width = circle.style.height = d + 'px';
            const rect = this.getBoundingClientRect();
            circle.style.left = (e.clientX - rect.left - d / 2) + 'px';
            circle.style.top = (e.clientY - rect.top - d / 2) + 'px';
            this.appendChild(circle);
            circle.addEventListener('animationend', () => circle.remove());
        });
    });

    /* ---------- Navbar Shrink on Scroll ---------- */
    const navbar = document.querySelector('.navbar');

    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.style.padding = window.scrollY > 60 ? '.6rem 0' : '1rem 0';
        }, { passive: true });
    }

    /* ---------- Animated Counter (About Page) ---------- */
    const counters = document.querySelectorAll('.stat-number');

    if (counters.length) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(el => counterObserver.observe(el));
    }

    function animateCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 2000;
        const start = performance.now();

        function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            // ease-out quad
            const ease = 1 - (1 - progress) * (1 - progress);
            const current = Math.floor(ease * target);
            el.textContent = current.toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
    }

    /* ---------- Add-to-Cart Feedback ---------- */
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', function () {
            const original = this.innerHTML;
            this.innerHTML = '✓ Added';
            this.style.pointerEvents = 'none';
            setTimeout(() => {
                this.innerHTML = original;
                this.style.pointerEvents = '';
            }, 1200);

            // Update cart badge count
            const badge = document.querySelector('.cart-icon .badge');
            if (badge) {
                badge.textContent = parseInt(badge.textContent) + 1;
                badge.style.transform = 'scale(1.4)';
                setTimeout(() => { badge.style.transform = 'scale(1)'; }, 300);
            }
        });
    });
});
