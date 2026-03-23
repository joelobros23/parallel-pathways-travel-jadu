document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            document.body.classList.toggle('no-scroll'); // Prevent scrolling when menu is open
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    // 2. Scroll Animations (IntersectionObserver for fade-in/slide-in effects)
    const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% of element visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateOnScrollElements.forEach(el => observer.observe(el));

    // Simple Parallax Effect for Hero Section Background
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.pageYOffset;
            heroSection.style.backgroundPositionY = -scrollPos * 0.3 + 'px'; // Adjust multiplier for effect strength
        });
    }

    // 3. Expedition Showcase Interaction (Category Filter)
    const expeditionCategoryButtons = document.querySelectorAll('.expedition-category-btn');
    const expeditionCardsContainer = document.querySelector('.expedition-cards-container');

    if (expeditionCategoryButtons.length > 0 && expeditionCardsContainer) {
        const expeditionCards = expeditionCardsContainer.querySelectorAll('.expedition-card');

        expeditionCategoryButtons.forEach(button => {
            button.addEventListener('click', () => {
                expeditionCategoryButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filter = button.dataset.filter; // e.g., 'dinosaur', 'magic', 'all'

                expeditionCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = 'block'; // Show card
                        card.classList.add('visible'); // Add class for CSS transitions/animations
                    } else {
                        card.style.display = 'none'; // Hide card
                        card.classList.remove('visible');
                    }
                });
            });
        });

        // Trigger 'all' category on initial load to show all cards
        document.querySelector('.expedition-category-btn[data-filter="all"]')?.click();
    }

    // 4. Form Handling for 'Book a Journey'
    const bookingForm = document.getElementById('booking-form');
    const formMessage = document.getElementById('form-message');

    if (bookingForm && formMessage) {
        bookingForm.addEventListener('submit', (event) => {
            event.preventDefault();

            formMessage.textContent = '';
            formMessage.className = 'form-message'; // Reset classes

            const name = bookingForm.elements['name'].value.trim();
            const email = bookingForm.elements['email'].value.trim();
            const destination = bookingForm.elements['destination'].value.trim();
            const journeyDate = bookingForm.elements['journey-date'].value.trim();
            const requirements = bookingForm.elements['requirements'].value.trim();

            // Basic Client-Side Validation
            if (!name || !email || !destination || !journeyDate) {
                formMessage.textContent = 'Please fill in all required fields (Name, Email, Destination, Journey Date).';
                formMessage.classList.add('error');
                return;
            }

            if (!/\S+@\S+\.\S+/.test(email)) {
                formMessage.textContent = 'Please enter a valid email address.';
                formMessage.classList.add('error');
                return;
            }

            // Simulate form submission
            console.log('Journey Request Submitted:', { name, email, destination, journeyDate, requirements });

            // Display success message and clear form fields after a delay
            setTimeout(() => {
                formMessage.textContent = 'Your bespoke journey request has been received! Our expert navigators will contact you within 24 hours.';
                formMessage.classList.add('success');
                bookingForm.reset(); // Clear form fields
            }, 1000); // Simulate network latency
        });
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId && document.querySelector(targetId)) {
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }

            // Close mobile menu if open after clicking a link
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (menuToggle) menuToggle.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    });

    // Back to Top Button
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) { // Show button after scrolling 400px
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});