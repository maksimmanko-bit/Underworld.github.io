/* ============================================
   UNDERWORLD SCUBA & SPORT — Main JavaScript
   Interactions, Animations, UX Enhancements
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initScrollReveal();
  initAccordion();
  initTestimonialCarousel();
  initCounterAnimation();
  initSmoothScroll();
  initScrollProgress();
  initBubbles();
  initFormHandling();
  initDropdownMobile();
  initDynamicImages();
  initRippleEffect();
  initTiltEffect();
  initParallax();
  initPageTransitions();
  initSkillTreeAnimation();
  initWeatherWidgets();
  initQuiz();
  initStickyBar();
  initBeforeAfterSlider();
});

/* --- 1. Sticky Header --- */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  let lastScroll = 0;
  const threshold = 50;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > threshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });
}

/* --- 2. Mobile Menu --- */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const overlay = document.getElementById('navOverlay');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    nav.classList.toggle('open');
    if (overlay) overlay.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });

  if (overlay) {
    overlay.addEventListener('click', () => {
      toggle.classList.remove('active');
      nav.classList.remove('open');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Close on nav link click
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        toggle.classList.remove('active');
        nav.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
}

/* --- 3. Dropdown for Mobile --- */
function initDropdownMobile() {
  if (window.innerWidth > 768) return;

  document.querySelectorAll('.nav-item.dropdown > a').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const parent = link.parentElement;
        parent.classList.toggle('dropdown-open');
      }
    });
  });
}

/* --- 4. Scroll Reveal Animations --- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');

  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve — keep for re-entry if needed
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* --- 5. FAQ Accordion --- */
function initAccordion() {
  const items = document.querySelectorAll('.accordion-item');

  items.forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    const content = item.querySelector('.accordion-content');

    if (!trigger || !content) return;

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all others in same accordion
      const accordion = item.closest('.accordion');
      if (accordion) {
        accordion.querySelectorAll('.accordion-item.active').forEach(activeItem => {
          if (activeItem !== item) {
            activeItem.classList.remove('active');
            const activeContent = activeItem.querySelector('.accordion-content');
            if (activeContent) activeContent.style.maxHeight = '0';
          }
        });
      }

      // Toggle current
      item.classList.toggle('active');
      if (item.classList.contains('active')) {
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        content.style.maxHeight = '0';
      }
    });
  });
}

/* --- 6. Testimonial Carousel --- */
function initTestimonialCarousel() {
  const carousels = document.querySelectorAll('.testimonial-carousel');

  carousels.forEach(carousel => {
    const track = carousel.querySelector('.testimonial-track');
    const slides = carousel.querySelectorAll('.testimonial-slide');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const dotsContainer = carousel.querySelector('.carousel-dots');

    if (!track || slides.length === 0) return;

    let currentIndex = 0;
    let slidesPerView = getSlidesPerView();
    const totalSlides = slides.length;

    function getSlidesPerView() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768) return 2;
      return 1;
    }

    function updateCarousel() {
      const maxIndex = Math.max(0, totalSlides - slidesPerView);
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      
      const slideWidth = 100 / slidesPerView;
      track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;

      // Update dots
      if (dotsContainer) {
        dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
          dot.classList.toggle('active', i === currentIndex);
        });
      }
    }

    function createDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      const maxIndex = Math.max(0, totalSlides - slidesPerView);
      for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
          currentIndex = i;
          updateCarousel();
        });
        dotsContainer.appendChild(dot);
      }
    }

    // Set slide widths
    slides.forEach(slide => {
      slide.style.minWidth = `${100 / slidesPerView}%`;
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentIndex = Math.max(0, currentIndex - 1);
        updateCarousel();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const maxIndex = Math.max(0, totalSlides - slidesPerView);
        currentIndex = Math.min(maxIndex, currentIndex + 1);
        updateCarousel();
      });
    }

    createDots();

    // Auto-play
    let autoplay = setInterval(() => {
      const maxIndex = Math.max(0, totalSlides - slidesPerView);
      currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      updateCarousel();
    }, 5000);

    carousel.addEventListener('mouseenter', () => clearInterval(autoplay));
    carousel.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => {
        const maxIndex = Math.max(0, totalSlides - slidesPerView);
        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
        updateCarousel();
      }, 5000);
    });

    // Responsive
    window.addEventListener('resize', () => {
      slidesPerView = getSlidesPerView();
      slides.forEach(slide => {
        slide.style.minWidth = `${100 / slidesPerView}%`;
      });
      createDots();
      updateCarousel();
    });
  });
}

/* --- 7. Counter Animation --- */
function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-counter]');

  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-counter'));
  const suffix = element.getAttribute('data-suffix') || '';
  const prefix = element.getAttribute('data-prefix') || '';
  const duration = 2000;
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const current = Math.round(start + (target - start) * eased);

    element.textContent = prefix + current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

/* --- 8. Smooth Scroll --- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offsetTop = target.offsetTop - 100;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* --- 9. Scroll Progress Bar --- */
function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    bar.style.width = scrollPercent + '%';
  }, { passive: true });
}

/* --- 10. Bubbles Generation --- */
function initBubbles() {
  const containers = document.querySelectorAll('.bubbles');

  containers.forEach(container => {
    // Bubbles are created via CSS — this adds dynamic ones
    if (container.children.length === 0) {
      for (let i = 0; i < 10; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        container.appendChild(bubble);
      }
    }
  });
}

/* --- 11. Form Handling --- */
function initFormHandling() {
  const forms = document.querySelectorAll('.contact-form, .booking-form');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get form data
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);

      // Simple validation
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = 'var(--danger)';
          valid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      if (!valid) return;

      // Show success
      const successEl = form.closest('.form-wrapper')?.querySelector('.form-success') 
                        || form.parentElement.querySelector('.form-success');
      
      if (successEl) {
        form.style.display = 'none';
        successEl.classList.add('show');
      } else {
        // Fallback: show inline message
        const msg = document.createElement('div');
        msg.className = 'form-success show';
        msg.innerHTML = `
          <div class="icon">✅</div>
          <h3>Message Sent!</h3>
          <p class="text-muted">We'll get back to you within 24 hours.</p>
        `;
        form.style.display = 'none';
        form.parentElement.appendChild(msg);
      }
    });
  });
}

/* --- 12. Utility: Debounce --- */
function debounce(func, wait = 100) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

/* --- 13. Active Nav Highlighting --- */
(function highlightActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  document.querySelectorAll('.nav-item > a, .dropdown-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || 
        (currentPage === '' && href === 'index.html') ||
        (currentPage === 'index.html' && href === 'index.html')) {
      link.closest('.nav-item')?.classList.add('active');
    }
  });
})();

/* --- 14. Dynamic Image Loader --- */
function initDynamicImages() {
  // Select cards that should support dynamic images
  const cards = document.querySelectorAll('.course-card, .site-card, .travel-card');
  
  cards.forEach(card => {
    const titleEl = card.querySelector('h3');
    if (!titleEl) return;
    
    // Clean title for filename (e.g., "Advanced Open Water" -> "Advanced Open Water.jpg")
    // Replace characters that are invalid in Windows filenames
    const cleanName = titleEl.textContent.trim().replace(/[\\/:*?"<>|]/g, '').trim();
    const imgSrc = `pictures/${cleanName}.jpg`;
    
    // Try to load the image
    const tempImg = new Image();
    
    tempImg.onload = () => {
      // Image exists! Find the image container
      let imgContainer = card.querySelector('.course-card-image, .site-card-image, .travel-card-image');
      
      // If no container exists (e.g., specialty courses), create one and prepend it
      if (!imgContainer) {
        imgContainer = document.createElement('div');
        imgContainer.className = 'course-card-image';
        card.insertBefore(imgContainer, card.firstChild);
      }
      
      // Remove any emoji/placeholder content inside the container
      imgContainer.innerHTML = '';
      
      // Set the background
      imgContainer.style.backgroundImage = `url('${imgSrc}')`;
      imgContainer.style.backgroundSize = 'cover';
      imgContainer.style.backgroundPosition = 'center';
    };
    
    // If it fails to load, do nothing (keep default CSS gradients/emojis)
    tempImg.src = imgSrc;
  });
}

/* --- 16. Button Ripple Effect --- */
function initRippleEffect() {
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* --- 17. 3D Tilt Effect on Cards --- */
function initTiltEffect() {
  if (window.innerWidth <= 768) return; // Disable on touch devices
  
  const cards = document.querySelectorAll('.course-card, .site-card, .travel-card, .testimonial-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      // Temporarily remove transform to get true bounds without 3D distortion
      card.style.transition = 'none';
      const currentTransform = card.style.transform;
      card.style.transform = 'none';
      
      // Store bounds and scroll
      const rect = card.getBoundingClientRect();
      card.dataset.boundsLeft = rect.left;
      card.dataset.boundsTop = rect.top;
      card.dataset.boundsWidth = rect.width;
      card.dataset.boundsHeight = rect.height;
      card.dataset.scrollX = window.scrollX;
      card.dataset.scrollY = window.scrollY;
      
      // Restore original transform temporarily to avoid reflow glitches
      card.style.transform = currentTransform;
      void card.offsetWidth; // Force reflow
      
      // CRITICAL FIX: Disable all CSS transitions and delays during active hover.
      // The .stagger-children CSS adds transition-delays (0.1s, 0.2s, etc) to siblings.
      // This caused 2nd and 3rd cards to severely lag/jitter behind the mouse!
      card.style.transition = 'none';
      card.style.transitionDelay = '0s';
    });
    
    card.addEventListener('mousemove', (e) => {
      if (!card.dataset.boundsWidth) return;
      
      // Adjust bounds if user scrolled while hovering
      const scrollDiffX = window.scrollX - parseFloat(card.dataset.scrollX);
      const scrollDiffY = window.scrollY - parseFloat(card.dataset.scrollY);
      
      const left = parseFloat(card.dataset.boundsLeft) - scrollDiffX;
      const top = parseFloat(card.dataset.boundsTop) - scrollDiffY;
      const width = parseFloat(card.dataset.boundsWidth);
      const height = parseFloat(card.dataset.boundsHeight);
      
      const x = e.clientX - left;
      const y = e.clientY - top;
      
      const centerX = width / 2;
      const centerY = height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -5; 
      const rotateY = ((x - centerX) / centerX) * 5;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      // Smoothly animate back to resting state
      card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
      card.style.transitionDelay = '0s';
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      card.dataset.boundsWidth = '';
    });
  });
}

/* --- 18. Subtle Parallax for Hero Backgrounds --- */
function initParallax() {
  if (window.innerWidth <= 768) return; // Disable on touch devices for performance
  
  const heroBgs = document.querySelectorAll('.hero-bg');
  if (!heroBgs.length) return;
  
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    // Only animate if hero is in viewport
    if (scrollY < window.innerHeight) {
      heroBgs.forEach(bg => {
        bg.style.transform = `translateY(${scrollY * 0.4}px)`;
      });
    }
  }, { passive: true });
}

/* --- 19. Page Transitions --- */
function initPageTransitions() {
  // Safari/Firefox back button cache fix (pageshow)
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      document.body.classList.remove('page-exit');
    }
  });

  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('target');
      const href = link.getAttribute('href');
      
      // Ignore new tabs, external links, hashes, emails, phones
      if (
        target === '_blank' || 
        !href || 
        href.startsWith('#') || 
        href.startsWith('mailto:') || 
        href.startsWith('tel:') || 
        (href.startsWith('http') && !href.includes(window.location.host)) ||
        (window.location.pathname === new URL(link.href, window.location.origin).pathname && link.hash)
      ) {
        return;
      }
      
      // Prevent default and animate out
      e.preventDefault();
      document.body.classList.add('page-exit');
      
      setTimeout(() => {
        window.location.href = href;
      }, 300); // match CSS transition duration
    });
  });
}

/* --- 21. Skill Tree Animation --- */
function initSkillTreeAnimation() {
  const container = document.querySelector('.skill-tree-container');
  if (!container) return;
  
  const lineFill = container.querySelector('.skill-tree-line-fill');
  const nodes = container.querySelectorAll('.skill-node');
  
  function updateSkillTree() {
    const windowTrigger = window.innerHeight * 0.75; // Trigger point (75% down the screen)
    const containerRect = container.getBoundingClientRect();
    
    // Calculate how far we've scrolled into the container
    let progress = 0;
    if (containerRect.top < windowTrigger) {
      const distance = windowTrigger - containerRect.top;
      progress = Math.min(100, Math.max(0, (distance / containerRect.height) * 100));
    }
    
    if (lineFill) {
      lineFill.style.height = `${progress}%`;
    }
    
    // Activate nodes
    nodes.forEach(node => {
      const nodeRect = node.getBoundingClientRect();
      if (nodeRect.top + (nodeRect.height / 2) < windowTrigger) {
        node.classList.add('active');
      } else {
        node.classList.remove('active');
      }
    });
  }
  
  window.addEventListener('scroll', updateSkillTree, { passive: true });
  updateSkillTree();
}

/* --- 22. Live Weather Widget --- */
async function initWeatherWidgets() {
  const widgets = document.querySelectorAll('.weather-widget');
  if (!widgets.length) return;
  
  for (const widget of widgets) {
    const lat = widget.getAttribute('data-lat');
    const lon = widget.getAttribute('data-lon');
    if (!lat || !lon) continue;
    
    try {
      // Using Open-Meteo free API
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
      if (!res.ok) throw new Error('API request failed');
      
      const data = await res.json();
      const current = data.current_weather;
      
      widget.innerHTML = `
        <div class="weather-item" style="color:var(--aqua)"><i class="fas fa-broadcast-tower"></i> Live:</div>
        <div class="weather-item" title="Air Temperature">
          <i class="fas fa-temperature-half"></i> ${Math.round(current.temperature)}°C
        </div>
        <div class="weather-item" title="Wind Speed">
          <i class="fas fa-wind"></i> ${Math.round(current.windspeed)} km/h
        </div>
      `;
    } catch (err) {
      console.error('Weather fetch error:', err);
      widget.innerHTML = `<div class="weather-item"><i class="fas fa-cloud-sun"></i> Weather offline</div>`;
    }
  }
}





/* --- 25. Interactive Quiz --- */
function initQuiz() {
  const quizApp = document.getElementById('quiz-app');
  if (!quizApp) return;

  const steps = quizApp.querySelectorAll('.quiz-step');
  const btns = quizApp.querySelectorAll('.quiz-btn');
  const backs = quizApp.querySelectorAll('.quiz-back');
  const restarts = quizApp.querySelectorAll('.quiz-restart');

  function showStep(id) {
    steps.forEach(step => {
      step.style.opacity = '0';
      step.style.pointerEvents = 'none';
      step.classList.remove('active');
    });
    const target = document.getElementById(id);
    if (target) {
      target.style.opacity = '1';
      target.style.pointerEvents = 'auto';
      target.classList.add('active');
      quizApp.style.minHeight = target.offsetHeight + 40 + 'px';
    }
  }

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      showStep('quiz-' + btn.getAttribute('data-next'));
    });
  });

  backs.forEach(btn => {
    btn.addEventListener('click', () => {
      showStep('quiz-' + btn.getAttribute('data-prev'));
    });
  });

  restarts.forEach(btn => {
    btn.addEventListener('click', () => {
      showStep('quiz-step-1');
    });
  });
  
  setTimeout(() => {
    const first = document.getElementById('quiz-step-1');
    if (first) quizApp.style.minHeight = first.offsetHeight + 40 + 'px';
  }, 100);
}

/* --- 26. Sticky Booking Bar --- */
function initStickyBar() {
  const stickyBar = document.getElementById('sticky-booking-bar');
  if (!stickyBar) return;
  
  const hero = document.querySelector('.hero');
  if (!hero) {
    stickyBar.classList.add('visible');
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        stickyBar.classList.add('visible');
      } else {
        stickyBar.classList.remove('visible');
      }
    });
  }, { threshold: 0.1 });

  observer.observe(hero);
}

/* --- 27. Before/After Slider --- */
function initBeforeAfterSlider() {
  const slider = document.getElementById('ba-slider');
  const beforeImage = document.getElementById('ba-before-image');
  const line = document.getElementById('ba-slider-line');
  const btn = document.getElementById('ba-slider-btn');
  
  if (!slider || !beforeImage) return;

  slider.addEventListener('input', (e) => {
    const val = e.target.value;
    beforeImage.style.clipPath = `polygon(0 0, ${val}% 0, ${val}% 100%, 0 100%)`;
    if(line) line.style.left = `${val}%`;
    if(btn) btn.style.left = `${val}%`;
  });
}
