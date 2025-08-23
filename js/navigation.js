// Navigation functionality module
export class Navigation {
  constructor() {
    this.navLinks = document.querySelectorAll('.nav-link');
    this.sections = document.querySelectorAll('.section');
    this.mobileMenuBtn = document.getElementById('mobileMenuBtn');
    this.mobileNav = document.getElementById('mobileNav');
    this.header = document.querySelector('header');
    
    this.init();
  }

  init() {
    this.setupNavigation();
    this.setupMobileMenu();
    this.setupScrollEffects();
  }

  setupNavigation() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => this.handleNavClick(e));
    });
  }

  handleNavClick(e) {
    e.preventDefault();
    const targetSection = e.target.getAttribute('href').substring(1);
    
    // Remove active class from all nav links and sections
    this.navLinks.forEach(link => link.classList.remove('active'));
    this.sections.forEach(section => section.classList.remove('active'));
    
    // Add active class to clicked nav link and target section
    e.target.classList.add('active');
    const targetElement = document.getElementById(targetSection);
    if (targetElement) {
      targetElement.classList.add('active');
      targetElement.classList.add('fade-in');
    }
    
    // Close mobile menu if open
    this.mobileNav.classList.remove('active');
    
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  setupMobileMenu() {
    this.mobileMenuBtn.addEventListener('click', () => {
      this.mobileNav.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.header.contains(e.target)) {
        this.mobileNav.classList.remove('active');
      }
    });
  }

  setupScrollEffects() {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        this.header.style.background = 'rgba(15, 52, 96, 0.98)';
        this.header.style.backdropFilter = 'blur(15px)';
      } else {
        this.header.style.background = 'linear-gradient(135deg, rgba(15, 52, 96, 0.95), rgba(25, 42, 86, 0.95))';
        this.header.style.backdropFilter = 'blur(10px)';
      }
    });
  }
}
