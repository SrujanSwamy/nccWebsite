// Hero Carousel Functionality
class HeroSlider {
  constructor() {
    this.currentSlide = 0;
    this.slides = document.querySelectorAll('.hero-slide');
    this.indicators = document.querySelectorAll('.indicator');
    this.totalSlides = this.slides.length;
    this.autoSlideInterval = null;
    
    this.init();
  }
  
  init() {
    // Start auto-slide
    this.startAutoSlide();
    
    // Pause auto-slide on hover
    const carousel = document.querySelector('.hero-carousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', () => this.stopAutoSlide());
      carousel.addEventListener('mouseleave', () => this.startAutoSlide());
    }
    
    // Touch/swipe support for mobile
    this.addTouchSupport();
  }
  
  goToSlide(slideIndex) {
    // Remove active class from current slide and indicator
    this.slides[this.currentSlide].classList.remove('active');
    this.indicators[this.currentSlide].classList.remove('active');
    
    // Update current slide index
    this.currentSlide = slideIndex;
    
    // Add active class to new slide and indicator
    this.slides[this.currentSlide].classList.add('active');
    this.indicators[this.currentSlide].classList.add('active');
  }
  
  nextSlide() {
    const nextIndex = (this.currentSlide + 1) % this.totalSlides;
    this.goToSlide(nextIndex);
  }
  
  prevSlide() {
    const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
    this.goToSlide(prevIndex);
  }
  
  startAutoSlide() {
    this.stopAutoSlide(); // Clear any existing interval
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000); // Change slide every 5 seconds
  }
  
  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      this.autoSlideInterval = null;
    }
  }
  
  addTouchSupport() {
    const carousel = document.querySelector('.hero-carousel');
    if (!carousel) return;
    
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    
    carousel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    });
    
    carousel.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      endY = e.changedTouches[0].clientY;
      
      const deltaX = endX - startX;
      const deltaY = endY - startY;
      
      // Only trigger swipe if horizontal movement is greater than vertical
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
          this.prevSlide(); // Swipe right - go to previous
        } else {
          this.nextSlide(); // Swipe left - go to next
        }
      }
    });
  }
}

// Initialize the hero slider when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  window.heroSlider = new HeroSlider();
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
  if (window.heroSlider) {
    if (e.key === 'ArrowLeft') {
      window.heroSlider.prevSlide();
    } else if (e.key === 'ArrowRight') {
      window.heroSlider.nextSlide();
    }
  }
});
