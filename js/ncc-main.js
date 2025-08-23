// Simplified JavaScript for NCC Website
document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu functionality
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const header = document.querySelector('header');

  if (mobileMenuBtn && mobileNav) {
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
      mobileNav.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!header.contains(e.target)) {
        mobileNav.classList.remove('active');
      }
    });
  }

  // Header scroll effect
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      header.style.background = 'rgba(15, 52, 96, 0.98)';
      header.style.backdropFilter = 'blur(15px)';
    } else {
      header.style.background = 'linear-gradient(135deg, rgba(15, 52, 96, 0.95), rgba(25, 42, 86, 0.95))';
      header.style.backdropFilter = 'blur(10px)';
    }
  });

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe all content cards and sections for scroll animations
  const animatedElements = document.querySelectorAll('.officer-card, .cadet-card, .training-category, .schedule-card, .event-item, .achiever-card, .story-card, .stat-card');
  animatedElements.forEach(element => {
    element.classList.add('scroll-fade');
    observer.observe(element);
  });

  // Add smooth scrolling for any hash links
  const hashLinks = document.querySelectorAll('a[href^="#"]');
  hashLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Add active navigation highlighting
  function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      const linkPage = link.getAttribute('href');
      if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  updateActiveNav();

  // Add hover effects for cards
  const cards = document.querySelectorAll('.officer-card, .cadet-card, .training-category, .achiever-card, .story-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  // Initialize any fade-in animations for visible elements
  setTimeout(() => {
    const visibleElements = document.querySelectorAll('.hero-content, .section-header');
    visibleElements.forEach(element => {
      element.classList.add('fade-in');
    });
  }, 100);
});
