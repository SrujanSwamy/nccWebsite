// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const header = document.querySelector('header');

  // Navigation click handler
  function handleNavClick(e) {
    e.preventDefault();
    const targetSection = e.target.getAttribute('href').substring(1);
    
    // Remove active class from all nav links and sections
    navLinks.forEach(link => link.classList.remove('active'));
    sections.forEach(section => section.classList.remove('active'));
    
    // Add active class to clicked nav link and target section
    e.target.classList.add('active');
    const targetElement = document.getElementById(targetSection);
    if (targetElement) {
      targetElement.classList.add('active');
      // Add fade-in animation to the active section
      targetElement.classList.add('fade-in');
    }
    
    // Close mobile menu if open
    mobileNav.classList.remove('active');
    
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Add click event listeners to all nav links
  navLinks.forEach(link => {
    link.addEventListener('click', handleNavClick);
  });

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

  // Form submission handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Show loading state
      const submitBtn = contactForm.querySelector('.submit-btn');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Submitting...';
      submitBtn.disabled = true;
      contactForm.classList.add('loading');
      
      // Get form data
      const formData = new FormData(contactForm);
      const formObject = {};
      formData.forEach((value, key) => {
        formObject[key] = value;
      });
      
      // Simulate API call delay
      setTimeout(() => {
        // Show success message
        showNotification('Thank you for your application! We will contact you soon.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Reset button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        contactForm.classList.remove('loading');
        
        // Log form data (in real implementation, this would be sent to server)
        console.log('Form submitted:', formObject);
      }, 2000);
    });
  }

  // Gallery item click handler
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', function() {
      const title = this.querySelector('span').textContent;
      showGalleryModal(title, index);
    });
  });

  // Timeline item hover effect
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
  const animatedElements = document.querySelectorAll('.about-card, .news-item, .timeline-item, .gallery-item');
  animatedElements.forEach(element => {
    element.classList.add('scroll-fade');
    observer.observe(element);
  });

  // Initialize first section
  setTimeout(() => {
    const activeSection = document.querySelector('.section.active');
    if (activeSection) {
      activeSection.classList.add('fade-in');
    }
  }, 100);

  // Smooth scroll for footer links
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
});

// Utility Functions
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll('.notification');
  existingNotifications.forEach(notif => notif.remove());
  
  // Create notification element
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    z-index: 10000;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    animation: slideInRight 0.3s ease;
    max-width: 300px;
    font-weight: 500;
  `;
  notification.textContent = message;
  
  // Add animation keyframes if not already added
  if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      @keyframes slideInRight {
        from {
          opacity: 0;
          transform: translateX(100%);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      @keyframes slideOutRight {
        from {
          opacity: 1;
          transform: translateX(0);
        }
        to {
          opacity: 0;
          transform: translateX(100%);
        }
      }
    `;
    document.head.appendChild(style);
  }
  
  // Add to page
  document.body.appendChild(notification);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 300);
  }, 5000);
}

function showGalleryModal(title, index) {
  // Create modal overlay
  const modal = document.createElement('div');
  modal.className = 'gallery-modal';
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    animation: fadeIn 0.3s ease;
  `;
  
  // Create modal content
  const modalContent = document.createElement('div');
  modalContent.style.cssText = `
    background: white;
    padding: 30px;
    border-radius: 12px;
    max-width: 500px;
    width: 90%;
    text-align: center;
    position: relative;
    animation: slideUp 0.3s ease;
  `;
  
  modalContent.innerHTML = `
    <button class="close-modal" style="
      position: absolute;
      top: 15px;
      right: 20px;
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: #666;
    ">&times;</button>
    <h3 style="color: #1e293b; margin-bottom: 20px;">${title}</h3>
    <div style="
      height: 200px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.2rem;
      margin-bottom: 20px;
    ">
      Image ${index + 1}
    </div>
    <p style="color: #64748b; margin-bottom: 20px;">
      This would display the full-size image in a real implementation. 
      You can add image galleries, carousels, or lightbox functionality here.
    </p>
    <button class="cta-button" onclick="this.closest('.gallery-modal').remove()">
      Close
    </button>
  `;
  
  modal.appendChild(modalContent);
  document.body.appendChild(modal);
  
  // Close modal handlers
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.remove();
    }
  });
  
  modalContent.querySelector('.close-modal').addEventListener('click', function() {
    modal.remove();
  });
  
  // ESC key to close
  const escHandler = function(e) {
    if (e.key === 'Escape') {
      modal.remove();
      document.removeEventListener('keydown', escHandler);
    }
  };
  document.addEventListener('keydown', escHandler);
}

// Form validation
function validateForm(form) {
  const requiredFields = form.querySelectorAll('[required]');
  let isValid = true;
  
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = '#ef4444';
      isValid = false;
    } else {
      field.style.borderColor = '#e2e8f0';
    }
  });
  
  // Email validation
  const emailField = form.querySelector('input[type="email"]');
  if (emailField && emailField.value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailField.value)) {
      emailField.style.borderColor = '#ef4444';
      isValid = false;
    }
  }
  
  // Phone validation
  const phoneField = form.querySelector('input[type="tel"]');
  if (phoneField && phoneField.value) {
    const phoneRegex = /^[+]?[\d\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(phoneField.value)) {
      phoneField.style.borderColor = '#ef4444';
      isValid = false;
    }
  }
  
  return isValid;
}

// Initialize tooltips or help text
function initializeHelpText() {
  const formFields = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
  
  formFields.forEach(field => {
    field.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    
    field.addEventListener('blur', function() {
      this.parentElement.classList.remove('focused');
      if (this.hasAttribute('required') && !this.value.trim()) {
        this.style.borderColor = '#ef4444';
      } else {
        this.style.borderColor = '#e2e8f0';
      }
    });
  });
}

// Call initialization functions
document.addEventListener('DOMContentLoaded', function() {
  initializeHelpText();
});

// Add some interactive features for better UX
function addInteractiveFeatures() {
  // Add loading states to buttons
  const buttons = document.querySelectorAll('.cta-button, .submit-btn');
  buttons.forEach(button => {
    button.addEventListener('click', function() {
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
      ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';
      
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
  
  // Add ripple animation if not already added
  if (!document.querySelector('#ripple-styles')) {
    const style = document.createElement('style');
    style.id = 'ripple-styles';
    style.textContent = `
      @keyframes ripple {
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// Initialize interactive features
document.addEventListener('DOMContentLoaded', addInteractiveFeatures);

// Service worker registration for PWA (optional)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    // Uncomment the following lines if you want to add service worker
    // navigator.serviceWorker.register('/sw.js')
    //   .then(function(registration) {
    //     console.log('SW registered: ', registration);
    //   })
    //   .catch(function(registrationError) {
    //     console.log('SW registration failed: ', registrationError);
    //   });
  });
}