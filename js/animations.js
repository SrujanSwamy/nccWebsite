// Animation and UI effects module
export class Animations {
  constructor() {
    this.init();
  }

  init() {
    this.setupScrollAnimations();
    this.setupTimelineEffects();
    this.setupInteractiveFeatures();
    this.initializeFirstSection();
  }

  setupScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Observe all content cards and sections for scroll animations
    const animatedElements = document.querySelectorAll('.about-card, .news-item, .timeline-item, .gallery-item');
    animatedElements.forEach(element => {
      element.classList.add('scroll-fade');
      observer.observe(element);
    });
  }

  setupTimelineEffects() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
      item.addEventListener('mouseenter', function() {
        this.style.borderLeftWidth = '8px';
        this.style.borderLeftColor = '#f7931e';
      });
      
      item.addEventListener('mouseleave', function() {
        this.style.borderLeftWidth = '5px';
        this.style.borderLeftColor = '#ff6b35';
      });
    });
  }

  setupInteractiveFeatures() {
    // CTA button click handler
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
      button.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const targetSection = href.substring(1);
          
          // Find and click the corresponding nav link
          const targetLink = document.querySelector(`[href="#${targetSection}"]`);
          if (targetLink && targetLink.classList.contains('nav-link')) {
            targetLink.click();
          }
        }
      });
    });

    // Footer links
    const footerLinks = document.querySelectorAll('.footer-links a');
    footerLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const targetLink = document.querySelector(`nav [href="${href}"]`);
          if (targetLink) {
            targetLink.click();
          }
        }
      });
    });

    // Add ripple effects to buttons
    this.addRippleEffects();
  }

  addRippleEffects() {
    const buttons = document.querySelectorAll('.cta-button, .submit-btn');
    buttons.forEach(button => {
      button.addEventListener('click', function(e) {
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.style.cssText = `
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
          transform: scale(0);
          animation: ripple 0.6s linear;
          pointer-events: none;
        `;
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
          ripple.remove();
        }, 600);
      });
    });
  }

  initializeFirstSection() {
    setTimeout(() => {
      const activeSection = document.querySelector('.section.active');
      if (activeSection) {
        activeSection.classList.add('fade-in');
      }
    }, 100);
  }
}
