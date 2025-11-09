document.addEventListener('DOMContentLoaded', function() {

    // --- Homepage Slider Logic ---
    const slider = document.querySelector('.hero-slider');
    if (slider) {
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        let currentSlideIndex = 0;
        const slideInterval = 5000;

        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            slides[index].classList.add('active');
            dots[index].classList.add('active');
        }

        function nextSlide() {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            showSlide(currentSlideIndex);
        }
        
        window.currentSlide = function(index) {
            currentSlideIndex = index;
            showSlide(currentSlideIndex);
        }
        
        // Auto-play
        setInterval(nextSlide, slideInterval);
        showSlide(0); // Show first slide initially
    }

    // --- Product Detail Page Interactivity ---
    if (document.getElementById('mainImage')) {

        // Image Gallery
        window.changeImage = function(thumbnailElement) {
            const mainImage = document.getElementById('mainImage');
            mainImage.src = thumbnailElement.src; // Simple src change is enough

            document.querySelectorAll('.thumbnail-item').forEach(thumb => thumb.classList.remove('active'));
            thumbnailElement.classList.add('active');
        }

        // Quantity Selector
        const decreaseBtn = document.getElementById('decrease-qty');
        const increaseBtn = document.getElementById('increase-qty');
        const quantityInput = document.getElementById('quantity-input');

        increaseBtn.addEventListener('click', () => {
            quantityInput.value = parseInt(quantityInput.value) + 1;
        });

        decreaseBtn.addEventListener('click', () => {
            let val = parseInt(quantityInput.value);
            if (val > 1) {
                quantityInput.value = val - 1;
            }
        });

        // Tab Switching
        window.openTab = function(evt, tabName) {
            document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
            document.querySelectorAll('.tab-link').forEach(link => link.classList.remove('active'));
            document.getElementById(tabName).style.display = 'block';
            evt.currentTarget.classList.add('active');
        }
        
        // Click the first tab by default
        if(document.querySelector('.tab-link')) {
            document.querySelector('.tab-link').click();
        }
    }
});