// Form handling module
export class FormHandler {
  constructor() {
    this.contactForm = document.getElementById('contactForm');
    this.init();
  }

  init() {
    if (this.contactForm) {
      this.setupFormSubmission();
      this.setupFormValidation();
    }
  }

  setupFormSubmission() {
    this.contactForm.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  handleSubmit(e) {
    e.preventDefault();
    
    if (!this.validateForm(this.contactForm)) {
      this.showNotification('Please fill in all required fields correctly.', 'error');
      return;
    }

    // Show loading state
    const submitBtn = this.contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    this.contactForm.classList.add('loading');
    
    // Get form data
    const formData = new FormData(this.contactForm);
    const formObject = {};
    formData.forEach((value, key) => {
      formObject[key] = value;
    });
    
    // Simulate API call delay
    setTimeout(() => {
      this.showNotification('Thank you for your application! We will contact you soon.', 'success');
      
      // Reset form
      this.contactForm.reset();
      
      // Reset button state
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      this.contactForm.classList.remove('loading');
      
      // Log form data (in real implementation, this would be sent to server)
      console.log('Form submitted:', formObject);
    }, 2000);
  }

  validateForm(form) {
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

  setupFormValidation() {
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

  showNotification(message, type = 'info') {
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
}
