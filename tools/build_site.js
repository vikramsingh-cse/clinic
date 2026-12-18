/**
 * tools/build_site.js
 * Generates the complete, production-ready static HTML website for Max Esthetics.
 * Run with: node tools/build_site.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/services.json'), 'utf8'));

// Domain constant
const SITE_DOMAIN = 'https://www.maxestheticsjaipur.com';

// Clinic Contact Constants
const CLINIC = {
  name: 'Max Esthetics',
  tagline: 'Advanced Hair, Skin, Laser & Dental Clinic',
  phone: '+91 63753 20733',
  phoneTel: '+916375320733',
  whatsappUrl: 'https://wa.me/916375320733',
  email: 'clinicmaxesthetics@gmail.com',
  address: 'Ground Floor, C-6/14, Chitrakoot Marg, opposite Jayshree Periwal, Vaishali Nagar, Jaipur - 302021',
  mapsEmbedUrl: 'https://www.google.com/maps?q=Ground+Floor%2C+C-6%2F14%2C+Chitrakoot+Marg%2C+opposite+Jayshree+Periwal%2C+Vaishali+Nagar%2C+Jaipur+-+302021&output=embed',
  hours: 'Open 7 days · 9:00 AM – 8:00 PM',
  city: 'Jaipur',
  state: 'Rajasthan',
  postalCode: '302021',
  country: 'IN'
};

// Category SVG Icons (Thin Green Line + Gold Ring Style)
const ICONS = {
  hair: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" stroke="#C5A15E" stroke-width="1.2"/>
    <path d="M12 18C10.5 13 8 8 11.5 4C12.5 8 13.5 13 12 18Z" stroke="#2F4A38" stroke-width="1.3" fill="#547A55" fill-opacity="0.15"/>
    <circle cx="12" cy="18.5" r="1.5" fill="#C5A15E"/>
  </svg>`,
  skin: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" stroke="#C5A15E" stroke-width="1.2"/>
    <path d="M8 8.5C10 6 15 8 15 11.5C15 14.5 12 16.5 9 17" stroke="#2F4A38" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M15 7L15.6 9L17.5 9.5L15.6 10L15 12L14.4 10L12.5 9.5L14.4 9Z" fill="#C5A15E"/>
    <circle cx="10" cy="13" r="1" fill="#C5A15E"/>
  </svg>`,
  laser: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" stroke="#C5A15E" stroke-width="1.2"/>
    <path d="M6 7.5L13.5 7.5L16.5 10.5L14 13L11 10.5L8.5 10.5L6.5 14.5" stroke="#2F4A38" stroke-width="1.3" stroke-linejoin="round"/>
    <line x1="16" y1="12" x2="19.5" y2="15.5" stroke="#C5A15E" stroke-width="1.4" stroke-linecap="round"/>
    <line x1="18" y1="11" x2="20" y2="11" stroke="#C5A15E" stroke-width="1"/>
    <line x1="19" y1="13" x2="19" y2="15" stroke="#C5A15E" stroke-width="1"/>
  </svg>`,
  'permanent-makeup': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" stroke="#C5A15E" stroke-width="1.2"/>
    <path d="M7 16L15 8L17 10L9 18L6.5 18.5Z" stroke="#2F4A38" stroke-width="1.3" fill="#547A55" fill-opacity="0.15" stroke-linejoin="round"/>
    <path d="M6.5 18.5L8 17" stroke="#C5A15E" stroke-width="1.3"/>
    <circle cx="16" cy="6.5" r="1.2" fill="#C5A15E"/>
  </svg>`,
  dental: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" stroke="#C5A15E" stroke-width="1.2"/>
    <path d="M8 8.5C8 6 10.5 6 12 7.2C13.5 6 16 6 16 8.5C16 11.5 15.5 14 14 16.5C13 17.2 12.5 17 12 15C11.5 17 11 17.2 10 16.5C8.5 14 8 11.5 8 8.5Z" stroke="#2F4A38" stroke-width="1.3" fill="#547A55" fill-opacity="0.15"/>
    <ellipse cx="12" cy="12" rx="7.5" ry="3.5" stroke="#C5A15E" stroke-width="1.1" transform="rotate(-15 12 12)"/>
  </svg>`,
  leafDivider: `<div class="leaf-divider" aria-hidden="true">
    <svg class="leaf-icon" viewBox="0 0 32 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="16" cy="6" rx="3.5" ry="7" fill="#E3CB93"/>
      <ellipse cx="10" cy="8" rx="3" ry="6" fill="#C5A15E" transform="rotate(-28 10 8)"/>
      <ellipse cx="22" cy="8" rx="3" ry="6" fill="#C5A15E" transform="rotate(28 22 8)"/>
    </svg>
  </div>`
};

function getWaUrl(text) {
  return `${CLINIC.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

// ── HTML HEAD GENERATOR ───────────────────────────────────────────────────
function renderHead(title, description, canonicalPath = '') {
  const fullUrl = `${SITE_DOMAIN}/${canonicalPath}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${escapeXml(title)}</title>
  <meta name="description" content="${escapeXml(description)}"/>
  <link rel="canonical" href="${fullUrl}"/>

  <!-- Open Graph / Meta -->
  <meta property="og:type" content="website"/>
  <meta property="og:url" content="${fullUrl}"/>
  <meta property="og:title" content="${escapeXml(title)}"/>
  <meta property="og:description" content="${escapeXml(description)}"/>
  <meta property="og:image" content="${SITE_DOMAIN}/assets/images/hero/hero-main.webp"/>
  <meta property="og:locale" content="en_IN"/>

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:title" content="${escapeXml(title)}"/>
  <meta name="twitter:description" content="${escapeXml(description)}"/>
  <meta name="twitter:image" content="${SITE_DOMAIN}/assets/images/hero/hero-main.webp"/>

  <!-- Favicon & Icons -->
  <link rel="icon" type="image/svg+xml" href="assets/logo/favicon.svg"/>
  <link rel="apple-touch-icon" href="assets/logo/favicon.svg"/>

  <!-- Google Fonts Preconnect & Display Swap -->
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet"/>

  <!-- Stylesheet -->
  <link rel="stylesheet" href="assets/css/style.css?v=3"/>

  <!-- Structured Data JSON-LD (MedicalBusiness & DentalClinic) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "Dentist"],
    "name": "${CLINIC.name}",
    "description": "${escapeXml(CLINIC.tagline)} in Vaishali Nagar, Jaipur",
    "url": "${SITE_DOMAIN}",
    "telephone": "${CLINIC.phoneTel}",
    "email": "${CLINIC.email}",
    "image": "${SITE_DOMAIN}/assets/logo/logo.jpg",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Ground Floor, C-6/14, Chitrakoot Marg, opposite Jayshree Periwal",
      "addressLocality": "Vaishali Nagar, Jaipur",
      "addressRegion": "Rajasthan",
      "postalCode": "302021",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "26.9038",
      "longitude": "75.7438"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "09:00",
        "closes": "20:00"
      }
    ],
    "medicalSpecialty": [
      "Dermatology",
      "PlasticSurgery",
      "Dentistry"
    ]
  }
  </script>
</head>
<body>
  <!-- Accessibility Skip Link -->
  <a class="skip-link" href="#main-content">Skip to primary content</a>
`;
}

// ── GLOBAL HEADER WITH MEGA MENU ──────────────────────────────────────────
function renderHeader(activePage = 'home') {
  // Build mega dropdown columns
  let megaColsHtml = '';
  data.categories.forEach(cat => {
    let servicesLinksHtml = '';
    cat.services.forEach(svc => {
      servicesLinksHtml += `<li><a class="mega-service-link" href="services.html#${svc.slug}">${escapeXml(svc.name)}</a></li>\n`;
    });

    megaColsHtml += `
      <div class="mega-col">
        <div class="mega-col-head">
          <div class="category-icon-wrap">${ICONS[cat.id]}</div>
          <a class="mega-col-title" href="services.html#${cat.slug}">${escapeXml(cat.label)}</a>
        </div>
        <ul class="mega-services-list">
          ${servicesLinksHtml}
        </ul>
        <a class="mega-view-all" href="services.html#${cat.slug}">View all ${escapeXml(cat.label)} &rarr;</a>
      </div>
    `;
  });

  // Mobile accordion categories
  let mobileAccordionHtml = '';
  data.categories.forEach(cat => {
    let subLinks = '';
    cat.services.forEach(svc => {
      subLinks += `<a class="mobile-subservice-link" href="services.html#${svc.slug}">${escapeXml(svc.name)}</a>\n`;
    });

    mobileAccordionHtml += `
      <div class="mobile-category-item">
        <span class="mobile-cat-title">${escapeXml(cat.label)}</span>
        <div style="padding-left: 8px;">${subLinks}</div>
      </div>
    `;
  });

  return `
  <header class="site-header" role="banner">
    <div class="container header-inner">
      <!-- Brand Logo -->
      <a class="brand-logo-link" href="index.html" aria-label="Max Esthetics Home">
        <img class="brand-logo-img" src="assets/logo/logo-wordmark.png" alt="Max Esthetics - Hair, Skin, Laser, Dental Clinic" style="mix-blend-mode: multiply;" />
      </a>

      <!-- Desktop Nav -->
      <nav class="nav-menu" role="navigation" aria-label="Primary Navigation">
        <div class="nav-item">
          <a class="nav-link ${activePage === 'home' ? 'active' : ''}" href="index.html">Home</a>
        </div>
        <div class="nav-item">
          <a class="nav-link ${activePage === 'about' ? 'active' : ''}" href="about.html">About</a>
        </div>

        <!-- Services with Mega Dropdown -->
        <div class="nav-item nav-item-services">
          <a class="nav-link ${activePage === 'services' ? 'active' : ''}" href="services.html" aria-haspopup="true" aria-expanded="false">
            Services <span class="dropdown-arrow">&#9662;</span>
          </a>
          <div class="mega-dropdown" role="region" aria-label="Services Menu">
            <div class="mega-grid">
              ${megaColsHtml}
            </div>
          </div>
        </div>

        <div class="nav-item">
          <a class="nav-link ${activePage === 'doctors' ? 'active' : ''}" href="doctors.html">Doctors</a>
        </div>
        <div class="nav-item">
          <a class="nav-link ${activePage === 'gallery' ? 'active' : ''}" href="gallery.html">Gallery</a>
        </div>
        <div class="nav-item">
          <a class="nav-link ${activePage === 'contact' ? 'active' : ''}" href="contact.html">Contact</a>
        </div>
      </nav>

      <!-- Right Header Actions -->
      <div class="header-actions">
        <a class="phone-link" href="tel:${CLINIC.phoneTel}" aria-label="Call clinic at ${CLINIC.phone}">
          <span>📞</span> ${CLINIC.phone}
        </a>
        <a class="btn btn-gold btn-sm" href="${getWaUrl('Hello Max Esthetics, I would like to book a consultation.')}" target="_blank" rel="noopener">
          Book Consultation
        </a>
        <button class="hamburger-btn" aria-label="Toggle navigation menu" aria-expanded="false">
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile Navigation Drawer -->
  <div class="mobile-drawer-backdrop" aria-hidden="true"></div>
  <aside class="mobile-drawer" role="dialog" aria-label="Mobile Menu" aria-modal="true">
    <div class="mobile-drawer-head">
      <img src="assets/logo/logo-wordmark.png" alt="Max Esthetics" style="height: 42px; mix-blend-mode: multiply;" />
      <button class="drawer-close-btn" aria-label="Close menu">&times;</button>
    </div>
    <nav class="mobile-nav-list">
      <a class="mobile-nav-link ${activePage === 'home' ? 'active' : ''}" href="index.html">Home</a>
      <a class="mobile-nav-link ${activePage === 'about' ? 'active' : ''}" href="about.html">About</a>

      <!-- Accordion Services -->
      <div>
        <button class="mobile-accordion-toggle" data-target="#mobileServicesPanel" aria-expanded="false">
          <span>Services</span> <span class="accordion-arrow">&#9662;</span>
        </button>
        <div id="mobileServicesPanel" class="mobile-accordion-content">
          <a class="mobile-subservice-link" href="services.html" style="font-weight: 600; color: var(--deep-green);">✦ View All 39 Treatments</a>
          ${mobileAccordionHtml}
        </div>
      </div>

      <a class="mobile-nav-link ${activePage === 'doctors' ? 'active' : ''}" href="doctors.html">Doctors</a>
      <a class="mobile-nav-link ${activePage === 'gallery' ? 'active' : ''}" href="gallery.html">Gallery</a>
      <a class="mobile-nav-link ${activePage === 'contact' ? 'active' : ''}" href="contact.html">Contact</a>

      <div style="margin-top: 24px; display: flex; flex-direction: column; gap: 10px;">
        <a class="btn btn-primary" href="tel:${CLINIC.phoneTel}">Call ${CLINIC.phone}</a>
        <a class="btn btn-wa" href="${getWaUrl('Hello Max Esthetics, I would like to book a consultation.')}" target="_blank" rel="noopener">Book on WhatsApp</a>
      </div>
    </nav>
  </aside>
  `;
}

// ── GLOBAL FOOTER ─────────────────────────────────────────────────────────
function renderFooter() {
  let footerColsHtml = '';
  data.categories.forEach(cat => {
    let linksHtml = '';
    cat.services.slice(0, 6).forEach(svc => {
      linksHtml += `<li><a href="services.html#${svc.slug}">${escapeXml(svc.name)}</a></li>`;
    });
    if (cat.services.length > 6) {
      linksHtml += `<li><a href="services.html#${cat.slug}" style="color: var(--light-gold);">+ More ${escapeXml(cat.label)}</a></li>`;
    }

    footerColsHtml += `
      <div class="footer-col">
        <h4>${escapeXml(cat.label)}</h4>
        <ul>${linksHtml}</ul>
      </div>
    `;
  });

  return `
  <!-- GLOBAL FOOTER -->
  <footer class="site-footer" role="contentinfo">
    <div class="container">
      <div class="footer-top">
        <!-- Brand Column -->
        <div class="footer-brand-col">
          <a class="footer-logo-badge" href="index.html" aria-label="Max Esthetics">
            <img src="assets/logo/logo-wordmark.png" alt="Max Esthetics Logo" />
          </a>
          <p class="footer-blurb">
            Jaipur's premier multi-specialty aesthetic clinic. Specialist doctor-led care in hair restoration, advanced dermatology, US-FDA laser therapies and smile design.
          </p>
          <div class="footer-hours-box">
            <span>🕒</span> <span>${CLINIC.hours}</span>
          </div>
          <!-- Social Icons Placeholder: TODO: Owner to supply verified social links -->
          <div class="footer-social-row">
            <!-- TODO: Link to official Instagram account -->
            <a class="footer-social-btn" href="#" aria-label="Instagram (Coming Soon)"><i aria-hidden="true">IG</i></a>
            <!-- TODO: Link to official Facebook account -->
            <a class="footer-social-btn" href="#" aria-label="Facebook (Coming Soon)"><i aria-hidden="true">FB</i></a>
            <!-- TODO: Link to official YouTube channel -->
            <a class="footer-social-btn" href="#" aria-label="YouTube (Coming Soon)"><i aria-hidden="true">YT</i></a>
            <a class="footer-social-btn" href="${getWaUrl('Hello Max Esthetics')}" target="_blank" rel="noopener" aria-label="WhatsApp"><i aria-hidden="true">WA</i></a>
          </div>
        </div>

        <!-- 5 Category Lists -->
        ${footerColsHtml}

        <!-- Contact & Quick Links Column -->
        <div class="footer-col">
          <h4>Clinic Location</h4>
          <div class="footer-contact-item">
            <span>📍</span>
            <span>${CLINIC.address}</span>
          </div>
          <div class="footer-contact-item">
            <span>📞</span>
            <a href="tel:${CLINIC.phoneTel}">${CLINIC.phone}</a>
          </div>
          <div class="footer-contact-item">
            <span>✉️</span>
            <a href="mailto:${CLINIC.email}">${CLINIC.email}</a>
          </div>
          <div style="margin-top: 14px;">
            <a class="btn btn-gold btn-sm" href="contact.html" style="width: 100%;">Get Directions</a>
          </div>
        </div>
      </div>

      <!-- Mandatory Medical Disclaimer -->
      <div class="footer-disclaimer-band">
        Results vary from person to person. Treatment suitability is decided by the doctor after consultation.
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <div>
          &copy; ${new Date().getFullYear()} Max Esthetics Clinic. All rights reserved. Vaishali Nagar, Jaipur.
        </div>
        <div style="display: flex; gap: 20px;">
          <a href="about.html">About Clinic</a>
          <a href="services.html">All Services</a>
          <a href="doctors.html">Our Doctors</a>
          <a href="gallery.html">Gallery</a>
          <a href="contact.html">Contact Us</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- Floating Elements (Global) -->
  <a class="floating-wa-btn" href="${getWaUrl('Hello Max Esthetics, I would like to book a consultation.')}" target="_blank" rel="noopener" aria-label="Chat with Max Esthetics on WhatsApp">
    💬
  </a>

  <!-- Mobile Persistent Bottom Bar -->
  <div class="mobile-bottom-bar" role="navigation" aria-label="Quick mobile actions">
    <div class="mobile-bottom-grid">
      <a class="mobile-bar-btn call" href="tel:${CLINIC.phoneTel}">
        📞 Call
      </a>
      <a class="mobile-bar-btn wa" href="${getWaUrl('Hello Max Esthetics, I would like to book a consultation.')}" target="_blank" rel="noopener">
        💬 WhatsApp
      </a>
      <a class="mobile-bar-btn book" href="contact.html">
        📅 Book Free
      </a>
    </div>
  </div>

  <!-- Scripts -->
  <script src="assets/js/main.js?v=3"></script>
</body>
</html>
`;
}

function escapeXml(str) {
  return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[m]);
}

// Export for page generators
module.exports = {
  SITE_DOMAIN,
  CLINIC,
  ICONS,
  getWaUrl,
  renderHead,
  renderHeader,
  renderFooter,
  escapeXml
};
