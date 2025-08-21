// Gallery functionality module
export class Gallery {
  constructor() {
    this.galleryItems = document.querySelectorAll('.gallery-item');
    this.init();
  }

  init() {
    this.setupGalleryItems();
  }

  setupGalleryItems() {
    this.galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        const title = item.querySelector('span').textContent;
        this.showGalleryModal(title, index);
      });
    });
  }

  showGalleryModal(title, index) {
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
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
    
    modalContent.querySelector('.close-modal').addEventListener('click', () => {
      modal.remove();
    });
    
    // ESC key to close
    const escHandler = (e) => {
      if (e.key === 'Escape') {
        modal.remove();
        document.removeEventListener('keydown', escHandler);
      }
    };
    document.addEventListener('keydown', escHandler);
  }
}
