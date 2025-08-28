// Training Photo Carousel JavaScript
let currentSlide = 0;
let totalSlides = 0;
let currentTrainingType = '';

// Training image data - You can add more images for each training type
const trainingImages = {
  drill: [
    {
      src: 'images/training/drill/1.jpg',
      alt: 'Drill Training - Parade Formation',
      caption: 'Cadets practicing parade formation'
    },
    {
      src: 'images/training/drill/2.png',
      alt: 'Drill Training - Ceremonial Drill',
      caption: 'Ceremonial drill practice session'
    },
    {
      src: 'images/training/drill/3.jpg',
      alt: 'Drill Training - Precision Movements',
      caption: 'Precision drill movements'
    },
    {
      src: 'images/training/drill/4.jpg',
      alt: 'Drill Training - Group Formation',
      caption: 'Group formation and coordination'
    },
    {
      src: 'images/training/drill/5.jpg',
      alt: 'Drill Training - Group Formation',
      caption: 'Group formation and coordination'
    },
    
  ],
  field: [
    {
      src: 'images/training/field/1.jpg',
      alt: 'Field Training - Outdoor Exercise',
      caption: 'Field training exercises'
    },
    {
      src: 'images/training/field/2.jpg',
      alt: 'Field Training - Map Reading',
      caption: 'Map reading and navigation training'
    },
    {
      src: 'images/training/field/3.jpg',
      alt: 'Field Training - Tactical Movement',
      caption: 'Tactical movement practice'
    },
    {
      src: 'images/training/field/4.jpg',
      alt: 'Field Training - Survival Skills',
      caption: 'Survival skills training session'
    }
  ],
  weapon: [
    {
      src: 'images/training/weapon training/1.jpg',
      alt: 'Weapon Training - Rifle Drill',
      caption: 'Rifle drill and weapon handling'
    },
    {
      src: 'images/training/weapon training/2.jpg',
      alt: 'Weapon Training - Marksmanship',
      caption: 'Marksmanship training session'
    },
    {
      src: 'images/training/weapon training/3.jpg',
      alt: 'Weapon Training - Safety Protocol',
      caption: 'Weapon safety and maintenance'
    },
    {
      src: 'images/training/weapon training/4.jpg',
      alt: 'Weapon Training - Target Practice',
      caption: 'Target practice and accuracy training'
    },
    {
      src: 'images/training/weapon training/5.jpg',
      alt: 'Weapon Training - Target Practice',
      caption: 'Target practice and accuracy training'
    },
    {
      src: 'images/training/weapon training/6.jpg',
      alt: 'Weapon Training - Target Practice',
      caption: 'Target practice and accuracy training'
    },
    {
      src: 'images/training/weapon training/7.jpg',
      alt: 'Weapon Training - Target Practice',
      caption: 'Target practice and accuracy training'
    }
  ],
  adventure: [
    {
      src: 'images/training/adventure/1.jpg',
      alt: 'Adventure Training - Rock Climbing',
      caption: 'Rock climbing adventure activity'
    },
    {
      src: 'images/training/adventure/2.jpg',
      alt: 'Adventure Training - Trekking',
      caption: 'Mountain trekking expedition'
    },
    {
      src: 'images/training/adventure/3.jpeg',
      alt: 'Adventure Training - River Crossing',
      caption: 'River crossing training'
    },
    {
      src: 'images/training/adventure/4.jpeg',
      alt: 'Adventure Training - Team Building',
      caption: 'Adventure-based team building'
    }
  ],
  camp: [
    {
      src: 'images/training/camp/camp-1.jpg',
      alt: 'Camp Training - CATC',
      caption: 'Combined Annual Training Camp'
    },
    {
      src: 'images/training/camp/camp-2.jpg',
      alt: 'Camp Training - Activities',
      caption: 'Camp training activities'
    },
    {
      src: 'images/training/camp/camp-3.jpg',
      alt: 'Camp Training - Accommodation',
      caption: 'Camp accommodation and facilities'
    },
    {
      src: 'images/training/camp/camp-4.jpg',
      alt: 'Camp Training - Group Photo',
      caption: 'Camp participants group photo'
    }
  ],
  leadership: [
    {
      src: 'images/training/leadership/1.jpg',
      alt: 'Leadership Training - Group Discussion',
      caption: 'Leadership group discussion session'
    },
    {
      src: 'images/training/leadership/2.jpg',
      alt: 'Leadership Training - Command Tasks',
      caption: 'Command task execution'
    },
    {
      src: 'images/training/leadership/3.jpg',
      alt: 'Leadership Training - Decision Making',
      caption: 'Decision making exercises'
    },
    {
      src: 'images/training/leadership/4.jpg',
      alt: 'Leadership Training - Presentation',
      caption: 'Leadership skills presentation'
    }
  ]
};

// Training titles for carousel header
const trainingTitles = {
  drill: 'Drill Training Gallery',
  field: 'Field Training Gallery',
  weapon: 'Weapon Training Gallery',
  adventure: 'Adventure Training Gallery',
  camp: 'Camp Training Gallery',
  leadership: 'Leadership Training Gallery'
};

// Open carousel for specific training type
function openCarousel(trainingType) {
  currentTrainingType = trainingType;
  currentSlide = 0;
  
  const modal = document.getElementById('trainingCarousel');
  const title = document.getElementById('carouselTitle');
  const slidesContainer = document.getElementById('carouselSlides');
  const indicatorsContainer = document.getElementById('carouselIndicators');
  
  // Set title
  title.textContent = trainingTitles[trainingType] || 'Training Gallery';
  
  // Get images for this training type
  const images = trainingImages[trainingType] || [];
  totalSlides = images.length;
  
  // Clear previous content
  slidesContainer.innerHTML = '';
  indicatorsContainer.innerHTML = '';
  
  // Create slides
  images.forEach((image, index) => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';
    
    const img = document.createElement('img');
    img.src = image.src;
    img.alt = image.alt;
    img.title = image.caption;
    
    // Handle image load error
    img.onerror = function() {
      this.style.display = 'none';
      const placeholder = document.createElement('div');
      placeholder.className = 'image-placeholder';
      placeholder.innerHTML = `
        <div>
          <div>${image.alt}</div>
          <small style="opacity: 0.8; margin-top: 10px; display: block;">${image.caption}</small>
        </div>
      `;
      slide.appendChild(placeholder);
    };
    
    img.onload = function() {
      slide.appendChild(img);
    };
    
    // Try to load the image
    slide.appendChild(img);
    slidesContainer.appendChild(slide);
  });
  
  // Create indicators
  for (let i = 0; i < totalSlides; i++) {
    const indicator = document.createElement('div');
    indicator.className = `carousel-indicator ${i === 0 ? 'active' : ''}`;
    indicator.onclick = () => goToSlide(i);
    indicatorsContainer.appendChild(indicator);
  }
  
  // Show modal
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  
  // Update slides position
  updateCarousel();
}

// Close carousel
function closeCarousel() {
  const modal = document.getElementById('trainingCarousel');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Change slide
function changeSlide(direction) {
  currentSlide += direction;
  
  if (currentSlide >= totalSlides) {
    currentSlide = 0;
  } else if (currentSlide < 0) {
    currentSlide = totalSlides - 1;
  }
  
  updateCarousel();
}

// Go to specific slide
function goToSlide(slideIndex) {
  currentSlide = slideIndex;
  updateCarousel();
}

// Update carousel display
function updateCarousel() {
  const slidesContainer = document.getElementById('carouselSlides');
  const indicators = document.querySelectorAll('.carousel-indicator');
  
  // Move slides
  slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
  
  // Update indicators
  indicators.forEach((indicator, index) => {
    indicator.classList.toggle('active', index === currentSlide);
  });
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
  const modal = document.getElementById('trainingCarousel');
  if (modal.style.display === 'flex') {
    switch(e.key) {
      case 'ArrowLeft':
        changeSlide(-1);
        break;
      case 'ArrowRight':
        changeSlide(1);
        break;
      case 'Escape':
        closeCarousel();
        break;
    }
  }
});

// Close modal when clicking outside
document.getElementById('trainingCarousel').addEventListener('click', function(e) {
  if (e.target === this) {
    closeCarousel();
  }
});

// Auto-slide functionality (optional)
let autoSlideInterval;

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    changeSlide(1);
  }, 5000); // Change slide every 5 seconds
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

// Start auto-slide when carousel opens, stop when user interacts
document.getElementById('trainingCarousel').addEventListener('mouseenter', stopAutoSlide);
document.getElementById('trainingCarousel').addEventListener('mouseleave', startAutoSlide);
