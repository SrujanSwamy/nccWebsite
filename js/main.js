// Main application entry point
import { Navigation } from './navigation.js';
import { FormHandler } from './forms.js';
import { Gallery } from './gallery.js';
import { Animations } from './animations.js';
import { addRequiredStyles } from './utils.js';

class NCCApp {
  constructor() {
    this.init();
  }

  init() {
    // Add required CSS styles
    addRequiredStyles();
    
    // Initialize all modules
    this.navigation = new Navigation();
    this.formHandler = new FormHandler();
    this.gallery = new Gallery();
    this.animations = new Animations();
    
    console.log('NCC Website initialized successfully!');
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new NCCApp();
});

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
