import { SERVICES, WHY_CHOOSE_US, TESTIMONIALS } from './content_data.js';
import { createServiceCard, createWhyBlock, createTestimonialCard } from './components.js';

document.addEventListener('DOMContentLoaded', () => {

    lucide.createIcons();


    const serviceGrid = document.getElementById('services-grid');
    if (serviceGrid) {
        serviceGrid.innerHTML = SERVICES.map(s => createServiceCard(s)).join('');
    }

    const whyGrid = document.getElementById('why-grid');
    if (whyGrid) {
        whyGrid.innerHTML = WHY_CHOOSE_US.map(w => createWhyBlock(w)).join('');
    }

    const testimonialSlider = document.getElementById('testimonial-slider');
    if (testimonialSlider) {
        testimonialSlider.innerHTML = TESTIMONIALS.map(t => createTestimonialCard(t)).join('');
    }

    lucide.createIcons(); // Final icon pass


    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    gsap.registerPlugin(ScrollTrigger);

    gsap.from('#hero-content', {
        opacity: 0,
        y: 60,
        duration: 1.5,
        ease: 'power4.out'
    });

    const revealSections = [
        '#about', '#services', '#why-us', '#testimonials', '#booking', '#location'
    ];

    revealSections.forEach(selector => {
        gsap.from(selector + ' > div', {
            scrollTrigger: {
                trigger: selector,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power2.out'
        });
    });


    if (testimonialSlider) {
        let isDown = false;
        let startX;
        let scrollLeft;

        testimonialSlider.addEventListener('mousedown', (e) => {
            isDown = true;
            testimonialSlider.classList.add('active');
            startX = e.pageX - testimonialSlider.offsetLeft;
            scrollLeft = testimonialSlider.scrollLeft;
        });
        testimonialSlider.addEventListener('mouseleave', () => {
            isDown = false;
        });
        testimonialSlider.addEventListener('mouseup', () => {
            isDown = false;
        });
        testimonialSlider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - testimonialSlider.offsetLeft;
            const walk = (x - startX) * 2;
            testimonialSlider.scrollLeft = scrollLeft - walk;
        });
    }


    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('booking-name').value;
            const phone = document.getElementById('booking-phone').value;
            const service = document.getElementById('booking-treatment').value;
            const date = document.getElementById('booking-date').value;

            const btn = bookingForm.querySelector('button[type="submit"]');
            const originalHTML = btn.innerHTML;
            

            btn.innerHTML = 'Submitting Request... <i data-lucide="loader" class="animate-spin w-4 h-4"></i>';
            lucide.createIcons();
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = 'Appointment Requested! ✅';
                btn.classList.replace('bg-sky-600', 'bg-green-500');
                

                setTimeout(() => {
                    bookingForm.reset();
                    btn.innerHTML = originalHTML;
                    btn.classList.replace('bg-green-500', 'bg-sky-600');
                    btn.disabled = false;
                    lucide.createIcons();
                }, 3000);
            }, 1200);
        });
    }


    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroImg = document.querySelector('section img');
        if (heroImg && window.innerWidth > 768) {
            heroImg.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });
});
