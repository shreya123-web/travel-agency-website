/* ==========================================================================
   WanderNest Travels - Main Interactivity Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Preloader dismissal
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        });
        // Fallback in case load event already fired or delayed
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }, 2000);
    }

    // 2. Sticky Navbar on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Close Mobile Menu on Link Click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link:not(.dropdown-toggle)');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navbarToggler = document.querySelector('.navbar-toggler');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });

    // 4. Scroll Spy (Active Navigation Highlight)
    const sections = document.querySelectorAll('section[id]');
    const scrollSpyOptions = {
        threshold: 0.25,
        rootMargin: '0px 0px -30% 0px'
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, scrollSpyOptions);

    sections.forEach(section => scrollSpyObserver.observe(section));

    // 5. Hero Destination Search & Filter
    const heroSearchForm = document.getElementById('hero-search-form');
    const destCards = document.querySelectorAll('.destination-card-item');
    const noResultsMsg = document.getElementById('no-destinations-msg');

    if (heroSearchForm) {
        heroSearchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const searchDest = document.getElementById('search-destination').value.toLowerCase().trim();
            const searchDate = document.getElementById('search-date').value;
            const searchGuests = document.getElementById('search-guests').value;

            let visibleCount = 0;

            destCards.forEach(card => {
                const title = card.getAttribute('data-destination').toLowerCase();
                const tags = card.getAttribute('data-tags').toLowerCase();
                
                // Match destination input with title or tags
                const matchesDest = !searchDest || title.includes(searchDest) || tags.includes(searchDest);
                
                if (matchesDest) {
                    card.style.display = 'block';
                    // Trigger AOS refresh or custom fade
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                }
            });

            // Handle no results message
            if (visibleCount === 0) {
                if (noResultsMsg) noResultsMsg.classList.remove('d-none');
            } else {
                if (noResultsMsg) noResultsMsg.classList.add('d-none');
            }

            // Smooth scroll to destinations section
            const destSection = document.getElementById('destinations');
            if (destSection) {
                destSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    // 6. Animated Counters for Statistics Section
    const statsSection = document.getElementById('statistics');
    const counters = document.querySelectorAll('.counter-val');
    let countersAnimated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds
            const stepTime = Math.abs(Math.floor(duration / target));
            let current = 0;
            
            // Adjust step time and increment for larger numbers
            const increment = target > 1000 ? Math.ceil(target / 100) : 1;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.innerText = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    counter.innerText = current.toLocaleString();
                }
            }, stepTime > 15 ? stepTime : 15);
        });
    };

    if (statsSection && counters.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                    countersAnimated = true;
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }

    // 7. Gallery Filter System
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from other buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 8. Booking Form Validation
    const bookingForm = document.getElementById('booking-form');
    const bookingSuccess = document.getElementById('booking-success');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // Get inputs
            const nameInput = document.getElementById('book-name');
            const phoneInput = document.getElementById('book-phone');
            const emailInput = document.getElementById('book-email');
            const destSelect = document.getElementById('book-destination');
            const pkgSelect = document.getElementById('book-package');
            const dateInput = document.getElementById('book-date');
            const travelersInput = document.getElementById('book-travelers');

            // Reset validation states
            const inputs = [nameInput, phoneInput, emailInput, destSelect, pkgSelect, dateInput, travelersInput];
            inputs.forEach(input => {
                if (input) {
                    input.classList.remove('is-invalid');
                    input.classList.remove('is-valid');
                }
            });

            // Name validation
            if (!nameInput.value.trim()) {
                showInvalid(nameInput, 'Please enter your full name.');
                isValid = false;
            } else {
                showValid(nameInput);
            }

            // Phone validation (exactly 10 digits for Indian standard or simple check)
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim().replace(/[- ]/g, ''))) {
                showInvalid(phoneInput, 'Please enter a valid 10-digit phone number starting with 6-9.');
                isValid = false;
            } else {
                showValid(phoneInput);
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                showInvalid(emailInput, 'Please enter a valid email address.');
                isValid = false;
            } else {
                showValid(emailInput);
            }

            // Destination validation
            if (!destSelect.value) {
                showInvalid(destSelect, 'Please select a destination.');
                isValid = false;
            } else {
                showValid(destSelect);
            }

            // Package validation
            if (!pkgSelect.value) {
                showInvalid(pkgSelect, 'Please select a tour package.');
                isValid = false;
            } else {
                showValid(pkgSelect);
            }

            // Travel Date validation (cannot be in the past)
            const today = new Date();
            today.setHours(0,0,0,0);
            const selectedDate = new Date(dateInput.value);
            
            if (!dateInput.value || selectedDate < today) {
                showInvalid(dateInput, 'Please select a valid future travel date.');
                isValid = false;
            } else {
                showValid(dateInput);
            }

            // Number of travelers validation
            if (!travelersInput.value || parseInt(travelersInput.value, 10) < 1) {
                showInvalid(travelersInput, 'Please specify at least 1 traveler.');
                isValid = false;
            } else {
                showValid(travelersInput);
            }

            if (isValid) {
                // Animate to success screen
                bookingForm.style.transition = 'opacity 0.4s ease';
                bookingForm.style.opacity = '0';
                
                setTimeout(() => {
                    bookingForm.style.display = 'none';
                    bookingSuccess.style.display = 'block';
                    
                    // Populate success details
                    document.getElementById('success-dest').innerText = destSelect.options[destSelect.selectedIndex].text;
                    document.getElementById('success-package').innerText = pkgSelect.options[pkgSelect.selectedIndex].text;
                    document.getElementById('success-date').innerText = dateInput.value;
                    document.getElementById('success-travelers').innerText = travelersInput.value;
                }, 400);
            }
        });

        // Validation helpers
        function showInvalid(input, message) {
            input.classList.add('is-invalid');
            const feedback = input.closest('.form-group').querySelector('.invalid-feedback');
            if (feedback) {
                feedback.innerText = message;
            }
        }

        function showValid(input) {
            input.classList.add('is-valid');
        }
    }

    // 9. Back-to-Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 10. Newsletter Form Submission Handling
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput && emailInput.value.trim()) {
                alert(`Thank you for subscribing to WanderNest Travels! We've sent details to: ${emailInput.value.trim()}`);
                emailInput.value = '';
            }
        });
    }

    // 11. Custom Date Input restriction (Minimum date is today)
    const travelDateInputs = [document.getElementById('search-date'), document.getElementById('book-date')];
    const todayStr = new Date().toISOString().split('T')[0];
    
    travelDateInputs.forEach(dateInput => {
        if (dateInput) {
            dateInput.setAttribute('min', todayStr);
        }
    });
});
