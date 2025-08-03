document.addEventListener('DOMContentLoaded', function() {

    // --- MOBILE NAVIGATION TOGGLE ---
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (mobileNavToggle) {
        mobileNavToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    // --- TESTIMONIAL CAROUSEL ---
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track ? track.children : []);
    const nextButton = document.querySelector('.next-btn');
    const prevButton = document.querySelector('.prev-btn');

    if (track && slides.length > 0) {
        let currentIndex = 0;

        const showSlide = (index) => {
            slides.forEach((slide, i) => {
                slide.classList.remove('active-slide');
                if (i === index) {
                    slide.classList.add('active-slide');
                }
            });
        };

        const nextSlide = () => {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex);
        };

        const prevSlide = () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(currentIndex);
        };

        nextButton.addEventListener('click', nextSlide);
        prevButton.addEventListener('click', prevSlide);

        // Auto-play functionality
        setInterval(nextSlide, 7000); // Change slide every 7 seconds

        // Initialize first slide
        showSlide(currentIndex);
    }


    // --- BEFORE/AFTER SLIDER ---
    const baSlider = document.querySelector('.ba-slider');
    if (baSlider) {
        const baSliderInput = baSlider.querySelector('.ba-slider-range');
        const baSliderAfter = baSlider.querySelector('.ba-slider-after');

        const updateSlider = (value) => {
            baSliderAfter.style.width = value + '%';
        };

        baSliderInput.addEventListener('input', (e) => {
            updateSlider(e.target.value);
        });

        // Initialize
        updateSlider(baSliderInput.value);
    }

});