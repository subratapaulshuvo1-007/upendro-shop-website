document.addEventListener('DOMContentLoaded', function() {

    // ===================================================================
    // Function to dynamically load the footer on every page
    // ===================================================================
    function loadFooter() {
        const footerHTML = `
            <div class="container footer-content">
                <div class="footer-col">
                    <h4>যোগাযোগ ও ঠিকানা</h4>
                    <p><i class="fa-solid fa-location-dot"></i> উত্তরা, ঢাকা, বাংলাদেশ।</p>
                    <p><i class="fa-solid fa-phone"></i> +৮৮০ ১২৩৪ ৫৬৭৮৯</p>
                    <p><i class="fa-solid fa-envelope"></i> contact@organicbazar.com</p>
                </div>
                <div class="footer-col">
                    <h4>পেইজ সমূহ</h4>
                    <ul>
                        <li><a href="index.html">হোম পেইজ</a></li>
                        <li><a href="shop.html">সকল পণ্য</a></li>
                        <li><a href="#">আমাদের সম্পর্কে</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>গ্রাহক সেবা</h4>
                    <ul>
                        <li><a href="#">প্রাইভেসি পলিসি</a></li>
                        <li><a href="#">শর্তাবলী</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>পেমেন্ট পার্টনার</h4>
                    <img src="https://via.placeholder.com/250x50.png?text=SSLCommerz+bKash" alt="Payment Methods">
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2025 Organic Bazar - সর্বস্বত্ব সংরক্ষিত।</p>
            </div>
        `;
        // Check if a footer container exists on the page
        const footerSection = document.querySelector('footer'); 
        if (footerSection) {
            footerSection.innerHTML = footerHTML;
        }
    }
    // Call the function to load the footer
    loadFooter();


    // ===================================================================
    // Homepage Specific Logic (Hero Slider)
    // ===================================================================
    const slider = document.querySelector('.hero-slider');
    if (slider) {
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        let currentSlideIndex = 0;
        const slideInterval = 5000; // 5 seconds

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
        let autoPlay = setInterval(nextSlide, slideInterval);
        showSlide(0); // Show first slide initially
    }


    // ===================================================================
    // Product Detail Page Specific Logic
    // ===================================================================
    if (document.querySelector('.product-detail-section')) {

        // Image Gallery
        const mainImage = document.getElementById('mainImage');
        const thumbnails = document.querySelectorAll('.thumbnail-item');
        if(mainImage && thumbnails.length > 0) {
            thumbnails.forEach(thumbnail => {
                thumbnail.addEventListener('click', function() {
                    mainImage.src = this.src;
                    thumbnails.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                });
            });
        }

        // Quantity Selector
        const decreaseBtn = document.getElementById('decrease-qty');
        const increaseBtn = document.getElementById('increase-qty');
        const quantityInput = document.getElementById('quantity-input');
        if(increaseBtn && decreaseBtn && quantityInput) {
            increaseBtn.addEventListener('click', () => { 
                quantityInput.value = parseInt(quantityInput.value) + 1; 
            });
            decreaseBtn.addEventListener('click', () => { 
                if (parseInt(quantityInput.value) > 1) {
                    quantityInput.value = parseInt(quantityInput.value) - 1;
                }
            });
        }

        // Tab Switching Logic
        const tabLinks = document.querySelectorAll('.tab-link');
        const tabContents = document.querySelectorAll('.tab-content');
        if(tabLinks.length > 0 && tabContents.length > 0) {
            tabLinks.forEach(link => {
                link.addEventListener('click', function() {
                    const tabId = this.getAttribute('data-tab');
                    
                    tabLinks.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                    
                    tabContents.forEach(content => {
                        content.classList.remove('active');
                        if (content.id === tabId) {
                            content.classList.add('active');
                        }
                    });
                });
            });
        }
    }

    // No specific JavaScript needed for Shop, Login, or Signup pages from your current design.
    // The footer will be loaded automatically on all pages.
    // Form submissions would be handled by the backend.

});