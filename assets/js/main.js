/**
 * Max Esthetics — Main JavaScript Controller
 * Advanced Hair, Skin, Laser & Dental Clinic · Jaipur, India
 */

(function () {
  'use strict';

  // Master clinic constants
  const CLINIC_PHONE = '+91 63753 20733';
  const CLINIC_PHONE_TEL = '+916375320733';
  const CLINIC_WA_BASE = 'https://wa.me/916375320733';
  const CLINIC_EMAIL = 'clinicmaxesthetics@gmail.com';

  /* ── 1. HEADER SCROLL STATE ────────────────────────────────────────────── */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 30) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── 2. MEGA DROPDOWN (DESKTOP & ACCESSIBILITY) ────────────────────────── */
  function initMegaDropdown() {
    const servicesNavItem = document.querySelector('.nav-item-services');
    if (!servicesNavItem) return;

    const toggleBtn = servicesNavItem.querySelector('.services-toggle-btn') || servicesNavItem.querySelector('.nav-link');
    const dropdown = servicesNavItem.querySelector('.mega-dropdown');
    if (!toggleBtn || !dropdown) return;

    // Toggle on click for touch screens
    toggleBtn.addEventListener('click', function (e) {
      // If clicked on desktop link itself, allow navigation to services.html,
      // but if touch or keyboard Enter on toggle button, toggle dropdown
      if (window.innerWidth <= 1024) {
        e.preventDefault();
        const isOpen = dropdown.classList.toggle('open');
        toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      }
    });

    // Close immediately when any service or category link inside the mega menu is clicked
    dropdown.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function () {
        servicesNavItem.classList.add('mega-dismissed');
        dropdown.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        if (document.activeElement && servicesNavItem.contains(document.activeElement)) {
          document.activeElement.blur();
        }
      });
    });

    // Re-enable hover opening once pointer leaves or re-enters the Services trigger
    servicesNavItem.addEventListener('mouseleave', function () {
      servicesNavItem.classList.remove('mega-dismissed');
    });
    toggleBtn.addEventListener('mouseenter', function () {
      servicesNavItem.classList.remove('mega-dismissed');
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!servicesNavItem.contains(e.target)) {
        dropdown.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && dropdown.classList.contains('open')) {
        dropdown.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.focus();
      }
    });
  }

  /* ── 3. MOBILE DRAWER NAVIGATION ───────────────────────────────────────── */
  function initMobileDrawer() {
    const hamburger = document.querySelector('.hamburger-btn');
    const drawer = document.querySelector('.mobile-drawer');
    const backdrop = document.querySelector('.mobile-drawer-backdrop');
    const closeBtn = document.querySelector('.drawer-close-btn');

    if (!hamburger || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add('open');
      backdrop.classList.add('open');
      hamburger.classList.add('active');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('open');
      backdrop.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', function () {
      if (drawer.classList.contains('open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    // Mobile Accordion inside drawer
    const accordionToggles = drawer.querySelectorAll('.mobile-accordion-toggle');
    accordionToggles.forEach(toggle => {
      toggle.addEventListener('click', function () {
        const targetId = this.getAttribute('data-target');
        const targetContent = drawer.querySelector(targetId);
        if (!targetContent) return;

        const isOpen = targetContent.classList.toggle('open');
        this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        const arrow = this.querySelector('.accordion-arrow');
        if (arrow) arrow.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
      });
    });
  }

  /* ── 4. FAQ ACCORDION ──────────────────────────────────────────────────── */
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
      const questionBtn = item.querySelector('.faq-question');
      if (!questionBtn) return;

      questionBtn.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');

        // Close others
        faqItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('open');
            const otherBtn = other.querySelector('.faq-question');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle current
        if (isOpen) {
          item.classList.remove('open');
          questionBtn.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('open');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ── 5. SERVICES PAGE (SEARCH, STICKY NAV, SCROLL-SPY, HASH DEEP LINKS) ── */
  function initServicesPage() {
    const subnav = document.querySelector('.services-subnav-sticky');
    if (!subnav) return;

    const tabs = subnav.querySelectorAll('.subnav-tab');
    const sections = document.querySelectorAll('.category-catalog-section');
    const searchInput = document.getElementById('servicesSearch');
    const serviceCards = document.querySelectorAll('.service-card');

    // Scroll-Spy
    function updateScrollSpy() {
      const scrollPos = window.scrollY + 180;
      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
          tabs.forEach(tab => {
            if (tab.getAttribute('href') === '#' + id) {
              tab.classList.add('active');
            } else {
              tab.classList.remove('active');
            }
          });
        }
      });
    }

    window.addEventListener('scroll', updateScrollSpy, { passive: true });
    updateScrollSpy();

    // Live Search Filter
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const query = this.value.toLowerCase().trim();

        serviceCards.forEach(card => {
          const title = (card.getAttribute('data-name') || '').toLowerCase();
          const category = (card.getAttribute('data-category') || '').toLowerCase();
          const overview = (card.getAttribute('data-overview') || '').toLowerCase();
          const ideal = (card.getAttribute('data-ideal') || '').toLowerCase();

          const matches =
            !query ||
            title.includes(query) ||
            category.includes(query) ||
            overview.includes(query) ||
            ideal.includes(query);

          card.style.display = matches ? '' : 'none';
        });

        // Update section visibility if all cards inside are hidden
        sections.forEach(section => {
          const visibleCards = section.querySelectorAll('.service-card:not([style*="display: none"])');
          const noMatchMsg = section.querySelector('.no-match-msg');
          if (visibleCards.length === 0) {
            if (!noMatchMsg) {
              const msg = document.createElement('p');
              msg.className = 'no-match-msg';
              msg.style.padding = '20px';
              msg.style.color = 'var(--soft-ink)';
              msg.style.fontStyle = 'italic';
              msg.textContent = 'No matching treatments found in this category.';
              const grid = section.querySelector('.services-cards-grid');
              if (grid) grid.parentNode.insertBefore(msg, grid.nextSibling);
            }
          } else if (noMatchMsg) {
            noMatchMsg.remove();
          }
        });
      });
    }

    // Hash Deep-Linking with Highlight & Expand
    function handleHashDeepLink() {
      const hash = window.location.hash;
      if (!hash) return;

      const slug = hash.replace('#', '');
      const targetCard = document.getElementById(slug) || document.querySelector(`[data-slug="${slug}"]`);

      if (targetCard) {
        // Expand card
        targetCard.classList.add('expanded');
        const toggleBtn = targetCard.querySelector('.toggle-details-btn');
        if (toggleBtn) toggleBtn.textContent = 'Hide Details –';

        // Smooth scroll with offset for sticky header and subnav
        setTimeout(() => {
          const headerOffset = 140;
          const cardPos = targetCard.getBoundingClientRect().top + window.pageYOffset - headerOffset;
          window.scrollTo({ top: cardPos, behavior: 'smooth' });

          // Brief highlight pulse
          targetCard.classList.remove('target-highlight');
          void targetCard.offsetWidth; // trigger reflow
          targetCard.classList.add('target-highlight');
        }, 150);
      }
    }

    window.addEventListener('hashchange', handleHashDeepLink);
    handleHashDeepLink();

    // Card Details Toggle Buttons
    document.querySelectorAll('.toggle-details-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const card = this.closest('.service-card');
        if (!card) return;

        const isExpanded = card.classList.toggle('expanded');
        this.textContent = isExpanded ? 'Hide Details –' : 'View Details & Plan +';
        this.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
      });
    });

    // Initialize Card Carousels
    initCardCarousels();
  }

  /* ── 6. SERVICE CARD CAROUSELS ─────────────────────────────────────────── */
  function initCardCarousels() {
    const carousels = document.querySelectorAll('.card-carousel-wrap');

    carousels.forEach(carousel => {
      const track = carousel.querySelector('.card-carousel-track');
      const prevBtn = carousel.querySelector('.carousel-arrow.prev');
      const nextBtn = carousel.querySelector('.carousel-arrow.next');
      const dots = carousel.querySelectorAll('.carousel-dot');
      const slides = carousel.querySelectorAll('.carousel-slide');

      if (!track || slides.length <= 1) return;

      if (prevBtn) {
        prevBtn.addEventListener('click', e => {
          e.stopPropagation();
          track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', e => {
          e.stopPropagation();
          track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
        });
      }

      // Update dots on scroll
      track.addEventListener('scroll', () => {
        const index = Math.round(track.scrollLeft / track.clientWidth);
        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === index);
        });
      }, { passive: true });

      // Clicking any slide opens the global lightbox
      slides.forEach(slide => {
        slide.addEventListener('click', () => {
          const img = slide.querySelector('img');
          const title = slide.getAttribute('data-caption') || (img ? img.alt : 'Max Esthetics');
          const src = img ? img.currentSrc || img.src : '';
          if (src) {
            openLightbox(src, title);
          }
        });
      });
    });
  }

  /* ── 7. GALLERY PAGE FILTER & LIGHTBOX ─────────────────────────────────── */
  function initGalleryPage() {
    const filterChips = document.querySelectorAll('.gallery-chip');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (!filterChips.length || !galleryItems.length) return;

    filterChips.forEach(chip => {
      chip.addEventListener('click', function () {
        filterChips.forEach(c => c.classList.remove('active'));
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');

        galleryItems.forEach(item => {
          const itemCat = item.getAttribute('data-category');
          if (filter === 'all' || itemCat === filter) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });

    // Clicking gallery item opens lightbox
    galleryItems.forEach(item => {
      item.addEventListener('click', function () {
        const img = item.querySelector('img');
        const caption = item.getAttribute('data-caption') || (img ? img.alt : 'Max Esthetics');
        const src = img ? img.currentSrc || img.src : '';
        if (src) {
          openLightbox(src, caption);
        }
      });
    });
  }

  /* ── 8. GLOBAL LIGHTBOX MODAL ──────────────────────────────────────────── */
  let currentLightboxImg = null;

  function initLightbox() {
    // If modal does not exist, create it dynamically
    if (document.querySelector('.lightbox-modal')) return;

    const modal = document.createElement('div');
    modal.className = 'lightbox-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Image Lightbox');
    modal.innerHTML = `
      <div class="lightbox-content">
        <button class="lightbox-close-btn" aria-label="Close Lightbox">&times;</button>
        <button class="lightbox-nav-btn prev" aria-label="Previous Image">&#10094;</button>
        <div class="lightbox-img-wrap">
          <img src="" alt="Enlarged view" />
        </div>
        <div class="lightbox-caption"></div>
        <button class="lightbox-nav-btn next" aria-label="Next Image">&#10095;</button>
      </div>
    `;

    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.lightbox-close-btn');
    closeBtn.addEventListener('click', closeLightbox);

    modal.addEventListener('click', e => {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener('keydown', e => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
    });

    const prevBtn = modal.querySelector('.lightbox-nav-btn.prev');
    const nextBtn = modal.querySelector('.lightbox-nav-btn.next');
    prevBtn.addEventListener('click', e => { e.stopPropagation(); navigateLightbox(-1); });
    nextBtn.addEventListener('click', e => { e.stopPropagation(); navigateLightbox(1); });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    modal.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    modal.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) {
        navigateLightbox(1); // swipe left -> next
      } else if (touchEndX - touchStartX > 50) {
        navigateLightbox(-1); // swipe right -> prev
      }
    }, { passive: true });
  }

  function openLightbox(src, caption) {
    initLightbox();
    const modal = document.querySelector('.lightbox-modal');
    if (!modal) return;

    const img = modal.querySelector('img');
    const cap = modal.querySelector('.lightbox-caption');

    img.src = src;
    img.alt = caption;
    cap.textContent = caption;
    currentLightboxImg = src;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const modal = document.querySelector('.lightbox-modal');
    if (!modal) return;

    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function navigateLightbox(dir) {
    // Gather all visible images from gallery or current page
    const visibleImgs = Array.from(document.querySelectorAll('.gallery-item:not([style*="display: none"]) img, .service-card img'));
    if (!visibleImgs.length) return;

    let currentIndex = visibleImgs.findIndex(img => (img.currentSrc || img.src) === currentLightboxImg);
    if (currentIndex === -1) currentIndex = 0;

    let nextIndex = currentIndex + dir;
    if (nextIndex < 0) nextIndex = visibleImgs.length - 1;
    if (nextIndex >= visibleImgs.length) nextIndex = 0;

    const nextImg = visibleImgs[nextIndex];
    const caption = nextImg.closest('[data-caption]')?.getAttribute('data-caption') || nextImg.alt;
    openLightbox(nextImg.currentSrc || nextImg.src, caption);
  }

  /* ── 9. CONTACT FORM (VALIDATION & WHATSAPP ROUTING) ───────────────────── */
  function initContactForm() {
    const form = document.getElementById('consultationForm');
    if (!form) return;

    const nameInput = form.querySelector('#userName');
    const phoneInput = form.querySelector('#userPhone');
    const emailInput = form.querySelector('#userEmail');
    const serviceSelect = form.querySelector('#userService');
    const dateInput = form.querySelector('#userDate');
    const messageInput = form.querySelector('#userMessage');
    const mailtoBtn = document.getElementById('mailtoFallbackBtn');

    function validate() {
      let isValid = true;

      // Validate name
      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        showError(nameInput, 'Please enter your full name (minimum 2 characters).');
        isValid = false;
      } else {
        clearError(nameInput);
      }

      // Validate phone
      const phoneVal = phoneInput.value.replace(/[\s\-\(\)]/g, '');
      if (!phoneVal || phoneVal.length < 10 || !/^\+?[0-9]{10,15}$/.test(phoneVal)) {
        showError(phoneInput, 'Please enter a valid 10-digit phone number.');
        isValid = false;
      } else {
        clearError(phoneInput);
      }

      return isValid;
    }

    function showError(input, msg) {
      const err = input.parentElement.querySelector('.form-error');
      if (err) {
        err.textContent = msg;
        err.classList.add('visible');
      }
      input.classList.add('has-error');
    }

    function clearError(input) {
      const err = input.parentElement.querySelector('.form-error');
      if (err) {
        err.classList.remove('visible');
      }
      input.classList.remove('has-error');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!validate()) return;

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const email = emailInput ? emailInput.value.trim() : '';
      const service = serviceSelect ? serviceSelect.options[serviceSelect.selectedIndex].text : '';
      const date = dateInput ? dateInput.value.trim() : '';
      const msg = messageInput ? messageInput.value.trim() : '';

      // Construct prefilled WhatsApp text
      let text = `Hello Max Esthetics,\nI would like to book a consultation.\n\n`;
      text += `• Name: ${name}\n`;
      text += `• Phone: ${phone}\n`;
      if (email) text += `• Email: ${email}\n`;
      if (service && service !== 'Select a Treatment') text += `• Interested In: ${service}\n`;
      if (date) text += `• Preferred Date: ${date}\n`;
      if (msg) text += `• Notes: ${msg}\n`;

      const waUrl = `${CLINIC_WA_BASE}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    // Fallback mailto button
    if (mailtoBtn) {
      mailtoBtn.addEventListener('click', function (e) {
        e.preventDefault();

        const name = nameInput.value.trim() || 'Website Visitor';
        const phone = phoneInput.value.trim() || 'Not specified';
        const service = serviceSelect ? serviceSelect.options[serviceSelect.selectedIndex].text : 'General Inquiry';
        const date = dateInput ? dateInput.value.trim() : 'Anytime';
        const msg = messageInput ? messageInput.value.trim() : 'None';

        const subject = encodeURIComponent(`Consultation Inquiry: ${name} (${service})`);
        const body = encodeURIComponent(
          `Dear Max Esthetics Clinic Team,\n\nI would like to schedule a consultation with your doctors.\n\nName: ${name}\nPhone: ${phone}\nService of Interest: ${service}\nPreferred Date: ${date}\nMessage: ${msg}\n\nThank you!`
        );

        window.location.href = `mailto:${CLINIC_EMAIL}?subject=${subject}&body=${body}`;
      });
    }
  }

  /* ── 9B. HERO ARCH SLIDESHOW & EXPANDABLE REVIEWS ─────────────────────── */
  function initHeroSlideshow() {
    const slides = document.querySelectorAll('.hero-arch-frame .hero-arch-slide');
    if (slides.length <= 1) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let current = 0;
    setInterval(function () {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 3000);
  }

  function initReviewsToggle() {
    const grid = document.getElementById('reviewsGrid');
    const toggleBtn = document.getElementById('toggleReviewsBtn');
    if (!grid || !toggleBtn) return;

    toggleBtn.addEventListener('click', function () {
      const isExpanded = grid.classList.toggle('expanded');
      toggleBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
      toggleBtn.innerHTML = isExpanded ? 'Show fewer reviews &uarr;' : 'Read more reviews &darr;';
    });
  }

  /* ── 10. INITIALIZE EVERYTHING ON DOMContentLoaded ─────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initMegaDropdown();
    initMobileDrawer();
    initFaqAccordion();
    initServicesPage();
    initGalleryPage();
    initLightbox();
    initContactForm();
    initHeroSlideshow();
    initReviewsToggle();
  });

})();
