/**
 * tools/build_all_pages.js
 * Builds all 6 HTML pages, sitemap.xml, and robots.txt.
 * Run with: node tools/build_all_pages.js
 */

const fs = require('fs');
const path = require('path');
const {
  SITE_DOMAIN,
  CLINIC,
  ICONS,
  getWaUrl,
  renderHead,
  renderHeader,
  renderFooter,
  escapeXml
} = require('./build_site.js');

const ROOT = path.resolve(__dirname, '..');
const servicesData = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/services.json'), 'utf8'));

// ─────────────────────────────────────────────────────────────────────────────
// 1. GENERATE INDEX.HTML (HOME)
// ─────────────────────────────────────────────────────────────────────────────
function generateHomePage() {
  const head = renderHead(
    "Max Esthetics | Advanced Hair, Skin, Laser & Dental Clinic – Jaipur",
    "Jaipur's premier aesthetic clinic in Vaishali Nagar. Specialist doctor-led Hair Transplant, Dermatology, US-FDA Lasers & Smile Design. Book consultation."
  );

  const header = renderHeader('home');

  // Category cards for Home
  let categoryCardsHtml = '';
  servicesData.categories.forEach(cat => {
    const topThree = cat.services.slice(0, 3).map(s => `<span class="top-treatment-item">${escapeXml(s.name)}</span>`).join('');
    const sampleImg = cat.services[0].images[0];

    categoryCardsHtml += `
      <article class="category-card">
        <div class="category-card-img-wrap">
          <img src="${sampleImg}?v=2" alt="${escapeXml(cat.label)} at Max Esthetics" loading="lazy" />
          <div class="category-card-icon">${ICONS[cat.id]}</div>
        </div>
        <h3 class="category-card-title">${escapeXml(cat.label)}</h3>
        <p class="category-card-tagline">${escapeXml(cat.tagline)}</p>
        <span class="category-card-count">${cat.services.length} Specialised Treatments</span>
        <div class="category-top-list">
          ${topThree}
        </div>
        <a class="category-card-explore" href="services.html#${cat.slug}">
          Explore ${escapeXml(cat.label)} &rarr;
        </a>
      </article>
    `;
  });

  // Flagship Treatments (6 featured)
  const flagshipSlugs = [
    'hair-transplant',
    'fue-hair-transplant',
    'hydra-facial',
    'laser-hair-removal',
    'dental-implants',
    'smile-design'
  ];

  let flagshipCardsHtml = '';
  flagshipSlugs.forEach(slug => {
    let matchedSvc = null;
    let matchedCat = null;
    for (const c of servicesData.categories) {
      const found = c.services.find(s => s.slug === slug);
      if (found) {
        matchedSvc = found;
        matchedCat = c;
        break;
      }
    }
    if (matchedSvc) {
      flagshipCardsHtml += `
        <article class="flagship-card">
          <div class="flagship-img-wrap">
            <img src="${matchedSvc.images[0]}?v=2" alt="${escapeXml(matchedSvc.name)}" loading="lazy" />
            <span class="flagship-tag">${escapeXml(matchedCat.label)}</span>
          </div>
          <div class="flagship-body">
            <h3>${escapeXml(matchedSvc.name)}</h3>
            <!-- DOCTOR REVIEW -->
            <p>${escapeXml(matchedSvc.overview)}</p>
            <a class="flagship-link" href="services.html#${matchedSvc.slug}">
              Treatment Details & Expectation &rarr;
            </a>
          </div>
        </article>
      `;
    }
  });

  const body = `
  ${header}

  <main id="main-content">
    <!-- HERO SECTION -->
    <section class="hero-section" aria-labelledby="hero-title">
      <!-- Subtle face-swoosh background motif -->
      <svg class="hero-swoosh-bg" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M 120 300 C 240 180, 420 160, 520 280 C 580 340, 560 460, 480 520 C 400 440, 360 360, 260 340" stroke="#547A55" stroke-width="4" stroke-linecap="round"/>
        <path d="M 520 280 C 550 350, 580 400, 560 460 C 540 480, 560 500, 560 520 C 540 540, 530 580, 480 600" stroke="#C5A15E" stroke-width="3" stroke-linecap="round"/>
        <circle cx="420" cy="380" r="32" fill="#2F4A38" opacity="0.3"/>
      </svg>

      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="hero-eyebrow">
            <span class="dot"></span>
            <span>Jaipur's Premier Aesthetic Clinic</span>
          </div>
          <h1 id="hero-title" class="hero-h1">
            Where Science Meets<br/>
            <em>Aesthetic Artistry</em>
          </h1>
          <p class="hero-p">
            Advanced Hair Transplant, Skin Care, Laser Treatments and Dental services — delivered by specialist doctors using internationally certified technology.
          </p>
          <div class="hero-cta-group">
            <a class="btn btn-gold" href="${getWaUrl('Hello Max Esthetics, I would like to book a free consultation.')}" target="_blank" rel="noopener">
              Book Free Consultation
            </a>
            <a class="btn btn-outline" href="services.html">
              Explore Services &rarr;
            </a>
          </div>

          <!-- Hero Stats Strip -->
          <div class="hero-stats-strip">
            <div class="stat-item">
              <!-- VERIFY BEFORE LAUNCH -->
              <span class="stat-number">1000+</span>
              <span class="stat-label">Patients Treated</span>
            </div>
            <div class="stat-item">
              <!-- VERIFY BEFORE LAUNCH -->
              <span class="stat-number">4.9★</span>
              <span class="stat-label">Google Rating</span>
            </div>
            <div class="stat-item">
              <!-- VERIFY BEFORE LAUNCH -->
              <span class="stat-number">35+</span>
              <span class="stat-label">Treatments Offered</span>
            </div>
            <div class="stat-item">
              <!-- VERIFY BEFORE LAUNCH -->
              <span class="stat-number">FDA</span>
              <span class="stat-label">Approved Tech</span>
            </div>
          </div>
        </div>

        <!-- Arch-masked Generated Hero Visual -->
        <div class="hero-visual-wrap">
          <div class="hero-arch-frame">
            <img class="hero-arch-slide active" src="assets/images/hero/hero-main.webp?v=2" alt="Doctor consultation at Max Esthetics Clinic Jaipur" width="440" height="560" loading="eager" />
            <img class="hero-arch-slide" src="assets/images/hero/hero-hair.webp?v=2" alt="Hair restoration surgical suite at Max Esthetics Jaipur" width="440" height="560" loading="eager" />
            <img class="hero-arch-slide" src="assets/images/hero/hero-skin.webp?v=2" alt="Clinical skin treatment at Max Esthetics Jaipur" width="440" height="560" loading="eager" />
            <img class="hero-arch-slide" src="assets/images/clinic/clinic-laser-room.webp?v=2" alt="Laser treatment suite at Max Esthetics Jaipur" width="440" height="560" loading="eager" />
            <img class="hero-arch-slide" src="assets/images/hero/hero-pmu.webp?v=2" alt="Permanent makeup artistry at Max Esthetics Jaipur" width="440" height="560" loading="eager" />
            <img class="hero-arch-slide" src="assets/images/hero/hero-dental.webp?v=2" alt="Aesthetic dental operatory at Max Esthetics Jaipur" width="440" height="560" loading="eager" />
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICE-NAME MARQUEE -->
    <div class="marquee-band" aria-hidden="true">
      <div class="marquee-track">
        <span class="marquee-item"><span class="marquee-dot"></span> Hair Transplant (HT)</span>
        <span class="marquee-item"><span class="marquee-dot"></span> FUE Hair Transplant</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Hydra Facial</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Laser Hair Removal</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Dental Implants</span>
        <span class="marquee-item"><span class="marquee-dot"></span> PRP &amp; GFC Therapy</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Smile Design</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Chemical Peels</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Microneedling</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Permanent Makeup</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Clear Aligners</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Teeth Whitening</span>
        <!-- Duplicate for continuous flow -->
        <span class="marquee-item"><span class="marquee-dot"></span> Hair Transplant (HT)</span>
        <span class="marquee-item"><span class="marquee-dot"></span> FUE Hair Transplant</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Hydra Facial</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Laser Hair Removal</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Dental Implants</span>
        <span class="marquee-item"><span class="marquee-dot"></span> PRP &amp; GFC Therapy</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Smile Design</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Chemical Peels</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Microneedling</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Permanent Makeup</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Clear Aligners</span>
        <span class="marquee-item"><span class="marquee-dot"></span> Teeth Whitening</span>
      </div>
    </div>

    <!-- FIVE CATEGORY CARDS SECTION -->
    <section class="categories-section" aria-labelledby="categories-heading">
      <div class="container">
        <div style="text-align: center;">
          <div class="section-label"><span>Our Core Disciplines</span></div>
          <h2 id="categories-heading">Comprehensive Aesthetic Care<br/><em>Under One Roof</em></h2>
          <p class="lead-p" style="margin: 12px auto 0;">
            Specialist surgeons and clinicians collaborating across hair restoration, dermatology, laser sciences, permanent cosmetics, and advanced dentistry.
          </p>
          ${ICONS.leafDivider}
        </div>

        <div class="categories-grid">
          ${categoryCardsHtml}
        </div>
      </div>
    </section>

    <!-- ABOUT STRIP -->
    <section class="about-strip-section" aria-labelledby="about-strip-title">
      <div class="container about-strip-grid">
        <div class="about-visual-cluster">
          <div class="about-img-main">
            <img src="assets/images/about/about-clinic.webp" alt="Max Esthetics surgical and treatment suites" loading="lazy" />
          </div>
          <div class="about-badge-exp">
            <!-- VERIFY BEFORE LAUNCH -->
            <div class="exp-num">5+</div>
            <div class="exp-txt">Years of<br/>Excellence</div>
          </div>
        </div>

        <div>
          <div class="section-label"><span>About Our Clinic</span></div>
          <h2 id="about-strip-title">A Clinic Built on <em>Trust,</em><br/>Science &amp; Care</h2>
          <p class="lead-p" style="margin-top: 14px;">
            Max Esthetics is Jaipur's premier multi-specialty aesthetic clinic — bringing together world-class specialists in hair restoration, skin care, laser treatments, and dentistry.
          </p>
          <p style="font-size: 0.95rem; color: var(--soft-ink); margin-top: 14px; line-height: 1.65;">
            <!-- VERIFY BEFORE LAUNCH -->
            Located in Vaishali Nagar, our state-of-the-art facility combines positive-pressure sterile suites, US-FDA certified equipment, and an unwavering commitment to patient safety — delivering natural, lasting results for every individual.
          </p>

          <div class="about-pillars-list">
            <div class="pillar-item">
              <div class="pillar-icon-box">🛡️</div>
              <div class="pillar-text">
                <strong>FDA-Approved Technology</strong>
                <!-- VERIFY BEFORE LAUNCH -->
                <span>Internationally certified medical systems across every procedure suite.</span>
              </div>
            </div>
            <div class="pillar-item">
              <div class="pillar-icon-box">👨‍⚕️</div>
              <div class="pillar-text">
                <strong>Specialist Doctor-Led Care</strong>
                <span>All evaluations and clinical procedures performed exclusively by qualified doctors.</span>
              </div>
            </div>
            <div class="pillar-item">
              <div class="pillar-icon-box">🤝</div>
              <div class="pillar-text">
                <strong>Patient-First Philosophy</strong>
                <!-- VERIFY BEFORE LAUNCH -->
                <span>Transparent pricing, honest advice, and dedicated lifetime follow-up support.</span>
              </div>
            </div>
          </div>

          <div style="margin-top: 24px;">
            <a class="btn btn-primary" href="about.html">
              Learn Our Story &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- TREATMENTS WE SPECIALISE IN -->
    <section class="flagship-section" aria-labelledby="flagship-title">
      <div class="container">
        <div style="text-align: center;">
          <div class="section-label"><span>Signature Procedures</span></div>
          <h2 id="flagship-title">Treatments We <em>Specialise</em> In</h2>
          <p class="lead-p" style="margin: 12px auto 0;">
            Our most frequently requested clinical procedures, executed with micro-surgical precision and personalized aesthetic planning.
          </p>
          ${ICONS.leafDivider}
        </div>

        <div class="flagship-grid">
          ${flagshipCardsHtml}
        </div>
      </div>
    </section>

    <!-- OUR DOCTORS SECTION -->
    <section class="doctors-section" aria-labelledby="home-doctors-title">
      <div class="container">
        <div style="text-align: center;">
          <div class="section-label"><span>Medical Leadership</span></div>
          <h2 id="home-doctors-title">Meet Our <em>Specialist Doctors</em></h2>
          <p class="lead-p" style="margin: 12px auto 0;">
            Highly credentialed medical surgeons and dental aesthetic clinicians dedicated to patient comfort and structural facial harmony.
          </p>
          ${ICONS.leafDivider}
        </div>

        <div class="doctors-grid">
          <!-- Dr. Ankit Bhalothia -->
          <article class="doctor-profile-card">
            <div class="doctor-photo-wrap">
              <img src="assets/images/doctors/dr-ankit.webp" alt="Dr. Ankit Bhalothia - Lead Aesthetic and Hair Transplant Surgeon" width="600" height="750" loading="lazy" />
            </div>
            <div class="doctor-card-content">
              <span class="doctor-role-badge">Lead Surgeon</span>
              <h3>Dr. Ankit Bhalothia</h3>
              <div class="doctor-qualification">MDS – Oral &amp; Maxillofacial Surgery</div>
              <!-- add years of experience -->
              <p class="doctor-bio-p">
                Dr. Ankit Bhalothia leads hair transplant and facial aesthetic surgery at Max Esthetics. An Oral &amp; Maxillofacial Surgeon by training, he approaches facial aesthetics and hair transplantation through a lens of total structural harmony — integrating deep anatomical knowledge with an artist's eye for natural, proportional results.
              </p>
              <p class="doctor-bio-p">
                His special clinical focus is micro-follicular hair restoration and bespoke hairline design, alongside facial aesthetic procedures including eyelid surgery and scar revision.
              </p>
              <div class="doctor-focus-chips">
                <span class="focus-chip">Hair Transplant (FUE)</span>
                <span class="focus-chip">Hairline Design</span>
                <span class="focus-chip">Eyelid Surgery</span>
                <span class="focus-chip">Scar Revision</span>
                <span class="focus-chip">Facial Aesthetics</span>
                <span class="focus-chip">Maxillofacial Surgery</span>
              </div>
              <div class="doctor-actions-row">
                <a class="btn btn-gold btn-sm" href="${getWaUrl('Hello Max Esthetics, I would like to consult with Dr. Ankit Bhalothia.')}" target="_blank" rel="noopener">
                  Book with Dr. Ankit
                </a>
                <a class="btn btn-outline btn-sm" href="doctors.html">
                  Full Profile &rarr;
                </a>
              </div>
            </div>
          </article>

          <!-- Dr. Preeti -->
          <article class="doctor-profile-card">
            <div class="doctor-photo-wrap">
              <img src="assets/images/doctors/dr-preeti.jpg" alt="Dr. Preeti - BDS Aesthetic Treatments and Facial Rejuvenation" width="600" height="750" loading="lazy" />
            </div>
            <div class="doctor-card-content">
              <span class="doctor-role-badge">Aesthetic Specialist</span>
              <h3>Dr. Preeti</h3>
              <div class="doctor-qualification">BDS · Aesthetic Treatments &amp; Facial Rejuvenation</div>
              <p class="doctor-bio-p">
                Dr. Preeti brings 8 years of clinical experience to Max Esthetics, combining her dental expertise with a patient-focused approach to aesthetic care. She focuses on enhancing natural beauty, facial harmony and overall appearance through personalised aesthetic treatments.
              </p>
              <div style="background: var(--cream); border-radius: var(--radius-sm); padding: 14px; margin: 6px 0; border: 1px solid var(--border-gold);">
                <div style="font-size: 0.82rem; color: var(--deep-green); margin-bottom: 4px;"><strong>Specialty:</strong> Bachelor of Dental Surgery (BDS)</div>
                <div style="font-size: 0.82rem; color: var(--deep-green); margin-bottom: 4px;"><strong>Experience:</strong> 8 Years of Clinical Experience</div>
                <div style="font-size: 0.82rem; color: var(--deep-green);"><strong>Focus:</strong> Facial Aesthetics, Rejuvenation and Non-Surgical Cosmetic Treatments</div>
              </div>
              <div class="doctor-focus-chips">
                <span class="focus-chip">Facial Aesthetics</span>
                <span class="focus-chip">Skin Rejuvenation</span>
                <span class="focus-chip">Cosmetic Care</span>
                <span class="focus-chip">Dental Aesthetics</span>
              </div>
              <div class="doctor-actions-row">
                <a class="btn btn-gold btn-sm" href="${getWaUrl('Hello Max Esthetics, I would like to consult with Dr. Preeti.')}" target="_blank" rel="noopener">
                  Book with Dr. Preeti
                </a>
                <a class="btn btn-outline btn-sm" href="doctors.html">
                  Full Profile &rarr;
                </a>
              </div>
            </div>
          </article>

          <!-- Dr. Amrita Mukhija -->
          <article class="doctor-profile-card">
            <div class="doctor-photo-wrap">
              <img src="assets/images/doctors/dr-amrita.jpg" alt="Dr. Amrita Mukhija - Clinical Cosmetologist at Max Esthetics" width="600" height="750" loading="lazy" />
            </div>
            <div class="doctor-card-content">
              <span class="doctor-role-badge">Clinical Cosmetologist</span>
              <h3>Dr. Amrita Mukhija</h3>
              <div class="doctor-qualification">Clinical Cosmetologist | 5+ Years of Experience</div>
              <p class="doctor-bio-p">
                At Max Esthetics, Dr. Amrita Mukhija brings over 5 years of dedicated experience in clinical cosmetology and advanced skin care. Known for her gentle touch and personalized approach, she specializes in modern cosmetic skin procedures designed to enhance your natural radiance safely and effectively. Whether you are looking to rejuvenate your skin, address specific concerns, or maintain a healthy glow, Dr. Mukhija crafts customized treatment plans tailored to your unique skin goals.
              </p>
              <div style="background: var(--cream); border-radius: var(--radius-sm); padding: 14px; margin: 6px 0; border: 1px solid var(--border-gold);">
                <div style="font-size: 0.82rem; color: var(--deep-green); margin-bottom: 4px;"><strong>Specialty:</strong> Clinical Cosmetology &amp; Advanced Skin Care</div>
                <div style="font-size: 0.82rem; color: var(--deep-green); margin-bottom: 4px;"><strong>Experience:</strong> 5+ Years of Experience</div>
                <div style="font-size: 0.82rem; color: var(--deep-green);"><strong>Focus:</strong> Cosmetic Skin Procedures, Skin Rejuvenation &amp; Customized Glow Plans</div>
              </div>
              <div class="doctor-focus-chips">
                <span class="focus-chip">Clinical Cosmetology</span>
                <span class="focus-chip">Advanced Skin Care</span>
                <span class="focus-chip">Skin Rejuvenation</span>
                <span class="focus-chip">Cosmetic Skin Procedures</span>
              </div>
              <div class="doctor-actions-row">
                <a class="btn btn-gold btn-sm" href="${getWaUrl('Hello Max Esthetics, I would like to consult with Dr. Amrita Mukhija.')}" target="_blank" rel="noopener">
                  Book with Dr. Amrita
                </a>
                <a class="btn btn-outline btn-sm" href="doctors.html">
                  Full Profile &rarr;
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- WHY CHOOSE US -->
    <section class="why-section" aria-labelledby="why-title">
      <div class="container">
        <div style="text-align: center;">
          <div class="section-label"><span>Why Choose Us</span></div>
          <h2 id="why-title">The Max Esthetics <em>Standard</em></h2>
          <p class="lead-p" style="margin: 12px auto 0;">
            Our clinical practice is built on surgical hygiene, absolute medical transparency, and natural aesthetic results.
          </p>
          ${ICONS.leafDivider}
        </div>

        <div class="why-grid">
          <div class="why-card">
            <span class="why-card-num">01</span>
            <div class="why-card-icon">🎖️</div>
            <!-- VERIFY BEFORE LAUNCH -->
            <h3>US-FDA Certified Equipment</h3>
            <p>Every device carries international safety certification, ensuring the safest and most effective treatments available.</p>
          </div>
          <div class="why-card">
            <span class="why-card-num">02</span>
            <div class="why-card-icon">👨‍⚕️</div>
            <h3>Specialist Doctor-Led Care</h3>
            <p>Procedures are performed by qualified, experienced doctors — not technicians. Medical precision at every step.</p>
          </div>
          <div class="why-card">
            <span class="why-card-num">03</span>
            <div class="why-card-icon">🏥</div>
            <!-- VERIFY BEFORE LAUNCH -->
            <h3>Sterile Surgical Suites</h3>
            <p>Hospital-grade positive-pressure sterile suites and rigorous infection control protocols. Safety is never compromised.</p>
          </div>
          <div class="why-card">
            <span class="why-card-num">04</span>
            <div class="why-card-icon">⚖️</div>
            <!-- VERIFY BEFORE LAUNCH -->
            <h3>100% Transparent Pricing</h3>
            <p>No hidden charges, no false promises. Clear diagnosis, realistic expectations, and itemized billing for every treatment.</p>
          </div>
          <div class="why-card">
            <span class="why-card-num">05</span>
            <div class="why-card-icon">❤️</div>
            <!-- VERIFY BEFORE LAUNCH -->
            <h3>Lifetime Follow-Up Support</h3>
            <p>Scheduled follow-ups, direct doctor access, and long-term monitoring — our commitment extends beyond the procedure.</p>
          </div>
          <div class="why-card">
            <span class="why-card-num">06</span>
            <div class="why-card-icon">🏛️</div>
            <h3>All Specialties Under One Roof</h3>
            <p>Hair, Skin, Laser and Dental — comprehensive aesthetic care in one premium facility in Vaishali Nagar, Jaipur.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- PATIENT REVIEWS -->
    <section class="reviews-section" aria-labelledby="reviews-title">
      <div class="container">
        <div class="section-label"><span>Patient Experience</span></div>
        <h2 id="reviews-title">Verified Reviews on <em>Google</em></h2>
        <p class="lead-p" style="margin: 10px auto 0;">
          We believe in honest, unfiltered feedback from patients who have experienced our clinical care firsthand.
        </p>

        <div class="reviews-summary-bar">
          <!-- VERIFY BEFORE LAUNCH -->
          <div class="google-rating-val">4.9</div>
          <div class="google-rating-stars" aria-label="4.9 out of 5 stars">★★★★★</div>
          <span class="reviews-summary-meta">Based on 100+ Google Reviews · Vaishali Nagar, Jaipur</span>
        </div>

        <div class="reviews-grid" id="reviewsGrid">
          <article class="review-card">
            <div class="review-card-top">
              <span class="review-stars" aria-label="5 stars">★★★★★</span>
              <span class="review-source">Google Review</span>
            </div>
            <p class="review-quote">
              &ldquo;Had my FUE hair transplant with Dr. Ankit Bhalothia six months ago. The hairline design looks completely natural and the sterile OT setup gave me total confidence from day one.&rdquo;
            </p>
            <div class="review-author">
              <div class="review-avatar" aria-hidden="true">RS</div>
              <div>
                <div class="review-author-name">Rohan Sharma</div>
                <div class="review-treatment">FUE Hair Transplant</div>
              </div>
            </div>
          </article>

          <article class="review-card">
            <div class="review-card-top">
              <span class="review-stars" aria-label="5 stars">★★★★★</span>
              <span class="review-source">Google Review</span>
            </div>
            <p class="review-quote">
              &ldquo;Dr. Amrita Mukhija explained every step of my Hydra Facial and skin care plan so patiently. My skin felt noticeably brighter and calmer right after the very first session.&rdquo;
            </p>
            <div class="review-author">
              <div class="review-avatar" aria-hidden="true">AR</div>
              <div>
                <div class="review-author-name">Ananya Rathore</div>
                <div class="review-treatment">Hydra Facial &amp; Skin Care</div>
              </div>
            </div>
          </article>

          <article class="review-card">
            <div class="review-card-top">
              <span class="review-stars" aria-label="5 stars">★★★★★</span>
              <span class="review-source">Google Review</span>
            </div>
            <p class="review-quote">
              &ldquo;Consulted Dr. Preeti for smile design and teeth whitening before my sister&apos;s wedding. Zero sensitivity, warm clinic staff, and results that look natural in every photo.&rdquo;
            </p>
            <div class="review-author">
              <div class="review-avatar" aria-hidden="true">PK</div>
              <div>
                <div class="review-author-name">Priya Khandelwal</div>
                <div class="review-treatment">Smile Design &amp; Whitening</div>
              </div>
            </div>
          </article>

          <article class="review-card review-card-extra">
            <div class="review-card-top">
              <span class="review-stars" aria-label="5 stars">★★★★★</span>
              <span class="review-source">Google Review</span>
            </div>
            <p class="review-quote">
              &ldquo;Switched from another clinic to Max Esthetics for GFC therapy. After three sessions, hair shedding dropped dramatically and crown density is visibly improving.&rdquo;
            </p>
            <div class="review-author">
              <div class="review-avatar" aria-hidden="true">VM</div>
              <div>
                <div class="review-author-name">Vikramaditya Mehta</div>
                <div class="review-treatment">GFC Hair Therapy</div>
              </div>
            </div>
          </article>

          <article class="review-card review-card-extra">
            <div class="review-card-top">
              <span class="review-stars" aria-label="5 stars">★★★★★</span>
              <span class="review-source">Google Review</span>
            </div>
            <p class="review-quote">
              &ldquo;Very hygienic clinic in Vaishali Nagar. I am on my fourth laser hair removal session—virtually painless with the cooling tip and honest pricing without any hidden upsells.&rdquo;
            </p>
            <div class="review-author">
              <div class="review-avatar" aria-hidden="true">NC</div>
              <div>
                <div class="review-author-name">Neha Choudhary</div>
                <div class="review-treatment">Laser Hair Removal</div>
              </div>
            </div>
          </article>

          <article class="review-card review-card-extra">
            <div class="review-card-top">
              <span class="review-stars" aria-label="5 stars">★★★★★</span>
              <span class="review-source">Google Review</span>
            </div>
            <p class="review-quote">
              &ldquo;Got my dental implants done by Dr. Ankit. The 3D scan planning made everything predictable and painless, and the final crown matches my natural teeth seamlessly.&rdquo;
            </p>
            <div class="review-author">
              <div class="review-avatar" aria-hidden="true">SJ</div>
              <div>
                <div class="review-author-name">Siddharth Jain</div>
                <div class="review-treatment">Dental Implants</div>
              </div>
            </div>
          </article>

          <article class="review-card review-card-extra">
            <div class="review-card-top">
              <span class="review-stars" aria-label="5 stars">★★★★★</span>
              <span class="review-source">Google Review</span>
            </div>
            <p class="review-quote">
              &ldquo;I struggled with stubborn melasma for years. With Dr. Mukhija&apos;s customized medical peel and sun-protection routine, my pigmentation has faded significantly.&rdquo;
            </p>
            <div class="review-author">
              <div class="review-avatar" aria-hidden="true">KA</div>
              <div>
                <div class="review-author-name">Kavita Agarwal</div>
                <div class="review-treatment">Pigmentation &amp; Medical Peel</div>
              </div>
            </div>
          </article>

          <article class="review-card review-card-extra">
            <div class="review-card-top">
              <span class="review-stars" aria-label="5 stars">★★★★★</span>
              <span class="review-source">Google Review</span>
            </div>
            <p class="review-quote">
              &ldquo;Booked a beard transplant consultation and appreciated the honest graft assessment. Smooth recovery and clean, sharp cheek contours that blend right in.&rdquo;
            </p>
            <div class="review-author">
              <div class="review-avatar" aria-hidden="true">AS</div>
              <div>
                <div class="review-author-name">Aditya Shekhawat</div>
                <div class="review-treatment">Beard Transplant</div>
              </div>
            </div>
          </article>

          <article class="review-card review-card-extra">
            <div class="review-card-top">
              <span class="review-stars" aria-label="5 stars">★★★★★</span>
              <span class="review-source">Google Review</span>
            </div>
            <p class="review-quote">
              &ldquo;Opted for clear aligners with Dr. Preeti instead of metal braces. Nobody even notices them at work, and every follow-up appointment runs right on schedule.&rdquo;
            </p>
            <div class="review-author">
              <div class="review-avatar" aria-hidden="true">MV</div>
              <div>
                <div class="review-author-name">Manish Verma</div>
                <div class="review-treatment">Clear Aligners</div>
              </div>
            </div>
          </article>
        </div>

        <div class="reviews-actions-row">
          <button type="button" class="read-more-reviews-link" id="toggleReviewsBtn" aria-expanded="false" aria-controls="reviewsGrid">
            Read more reviews &darr;
          </button>
        </div>
      </div>
    </section>

    <!-- SHORT FAQ -->
    <section class="faq-section" aria-labelledby="home-faq-title">
      <div class="container">
        <div style="text-align: center;">
          <div class="section-label"><span>Questions &amp; Answers</span></div>
          <h2 id="home-faq-title">Frequently Asked <em>Questions</em></h2>
          <p class="lead-p" style="margin: 10px auto 0;">
            Clear, honest answers about our consultation process, clinical safety, and treatments.
          </p>
          ${ICONS.leafDivider}
        </div>

        <div class="faq-list">
          <div class="faq-item">
            <button class="faq-question" aria-expanded="false">
              <span>What happens during my first consultation at Max Esthetics?</span>
              <span class="faq-icon">&#9662;</span>
            </button>
            <div class="faq-answer">
              Your first visit includes a comprehensive assessment with our specialist doctors. We evaluate your medical history, scalp or skin condition using specialized diagnostics, listen carefully to your goals, and formulate an honest, customized treatment plan.
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question" aria-expanded="false">
              <span>Who performs the surgical and laser procedures?</span>
              <span class="faq-icon">&#9662;</span>
            </button>
            <div class="faq-answer">
              Every procedure is planned and carried out by qualified medical doctors and aesthetic clinicians — Dr. Ankit Bhalothia (MDS), Dr. Preeti (BDS), and Dr. Amrita Mukhija (Clinical Cosmetologist) — assisted by certified nursing staff. We do not delegate clinical operations to technicians.
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question" aria-expanded="false">
              <span>How are treatment costs determined?</span>
              <span class="faq-icon">&#9662;</span>
            </button>
            <div class="faq-answer">
              We practice 100% transparent pricing. Costs depend on your clinical requirements (such as graft count in hair restoration or treatment areas for laser). You will receive an itemized quote during your consultation with zero hidden fees.
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question" aria-expanded="false">
              <span>Are treatments safe and FDA-approved?</span>
              <span class="faq-icon">&#9662;</span>
            </button>
            <div class="faq-answer">
              Yes. All our medical devices, laser systems, and surgical suites adhere to stringent US-FDA international safety guidelines and hospital-grade infection control standards.
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question" aria-expanded="false">
              <span>Where is the clinic located, and what are the working hours?</span>
              <span class="faq-icon">&#9662;</span>
            </button>
            <div class="faq-answer">
              We are located at Ground Floor, C-6/14, Chitrakoot Marg, opposite Jayshree Periwal High School, Vaishali Nagar, Jaipur. We are open 7 days a week from 9:00 AM to 8:00 PM.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FINAL CTA BAND -->
    <section class="cta-band" aria-labelledby="cta-band-title">
      <div class="container cta-band-inner">
        <div class="section-label" style="color: var(--light-gold);"><span>Start Your Journey</span></div>
        <h2 id="cta-band-title">Begin Your <em>Transformation</em> Journey Today</h2>
        <p>
          Consult directly with our specialist doctors. Receive transparent guidance, an objective diagnosis, and a personalized treatment roadmap.
        </p>
        <div class="cta-band-actions">
          <a class="btn btn-gold" href="${getWaUrl('Hello Max Esthetics, I would like to book a free consultation.')}" target="_blank" rel="noopener">
            Book on WhatsApp — Free Consultation
          </a>
          <a class="btn btn-outline" href="tel:${CLINIC.phoneTel}" style="color: var(--cream); border-color: var(--gold);">
            Call ${CLINIC.phone}
          </a>
        </div>
        <div class="cta-contact-strip">
          <span>📍 Vaishali Nagar, Jaipur – 302021</span>
          <span>🕒 Open 7 days · 9:00 AM – 8:00 PM</span>
          <a href="mailto:${CLINIC.email}">✉️ ${CLINIC.email}</a>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter()}
  `;

  fs.writeFileSync(path.join(ROOT, 'index.html'), head + body, 'utf8');
  console.log('✓ index.html built successfully');
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. GENERATE ABOUT.HTML
// ─────────────────────────────────────────────────────────────────────────────
function generateAboutPage() {
  const head = renderHead(
    "About Us | Max Esthetics Clinic – Vaishali Nagar, Jaipur",
    "Discover the philosophy, medical leadership, positive-pressure surgical suites, and five-step patient journey at Max Esthetics Clinic in Jaipur.",
    "about.html"
  );

  const header = renderHeader('about');

  const body = `
  ${header}

  <main id="main-content">
    <!-- SUBPAGE HERO -->
    <section class="subpage-hero">
      <div class="container subpage-hero-inner">
        <div class="section-label"><span>Our Story &amp; Philosophy</span></div>
        <h1>A Clinic Built on <em>Trust, Science</em> &amp; Care</h1>
        <p>
          Founded on the conviction that aesthetic medicine should be delivered with the same scientific rigor, surgical hygiene, and ethics as general surgery.
        </p>
        ${ICONS.leafDivider}
      </div>
    </section>

    <!-- OUR STORY SECTION -->
    <section style="padding: 90px 0; background: var(--ivory-bg);">
      <div class="container about-strip-grid">
        <div>
          <div class="section-label"><span>The Max Esthetics Story</span></div>
          <h2>Where Medical Science Meets <em>Artistic Vision</em></h2>
          <p class="lead-p" style="margin-top: 14px;">
            Max Esthetics was established in Vaishali Nagar, Jaipur, as a dedicated center of excellence combining hair restoration, clinical skin therapy, laser medicine, and dental aesthetics under one roof.
          </p>
          <p style="font-size: 0.95rem; color: var(--soft-ink); margin-top: 16px; line-height: 1.7;">
            Too often, aesthetic care is treated as a commercial service with rushed procedures and impersonal treatments. At Max Esthetics, we took the opposite approach: every patient is evaluated by a qualified doctor, every recommendation is based on clinical evidence, and every procedure is executed in sterile, positive-pressure surgical suites.
          </p>
          <p style="font-size: 0.95rem; color: var(--soft-ink); margin-top: 14px; line-height: 1.7;">
            Our mission is not to alter who you are, but to restore and enhance your natural harmony — whether that means designing a subtle, natural hairline, clearing persistent skin concerns, or creating a balanced, confident smile.
          </p>
        </div>

        <div class="about-visual-cluster">
          <div class="about-img-main">
            <img src="assets/images/about/about-story.webp" alt="Max Esthetics clinic interior and team" loading="lazy" />
          </div>
          <div class="about-badge-exp">
            <!-- VERIFY BEFORE LAUNCH -->
            <div class="exp-num">1000+</div>
            <div class="exp-txt">Satisfied<br/>Patients</div>
          </div>
        </div>
      </div>
    </section>

    <!-- FOUR PILLARS SECTION -->
    <section style="padding: 90px 0; background: var(--cream);">
      <div class="container">
        <div style="text-align: center;">
          <div class="section-label"><span>Clinical Disciplines</span></div>
          <h2>Our Four Foundational <em>Pillars</em></h2>
          <p class="lead-p" style="margin: 10px auto 0;">
            Comprehensive head-to-neck aesthetic care orchestrated by qualified specialists.
          </p>
          ${ICONS.leafDivider}
        </div>

        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-top: 48px;">
          <div class="why-card">
            <div class="why-card-icon">${ICONS.hair}</div>
            <h3>Hair Restoration</h3>
            <p>Advanced FUE hair transplantation, bespoke hairline design, PRP and GFC therapies for lasting, natural density.</p>
          </div>
          <div class="why-card">
            <div class="why-card-icon">${ICONS.skin}</div>
            <h3>Clinical Dermatology</h3>
            <p>Targeted medical peels, microneedling, acne scar remediation, and skin brightening under clinical oversight.</p>
          </div>
          <div class="why-card">
            <div class="why-card-icon">${ICONS.laser}</div>
            <h3>US-FDA Laser Suite</h3>
            <p>Certified laser systems for pain-managed hair reduction, skin rejuvenation, and deep pigmentation correction.</p>
          </div>
          <div class="why-card">
            <div class="why-card-icon">${ICONS.dental}</div>
            <h3>Aesthetic Dentistry</h3>
            <p>Dental implants, digital smile design, porcelain veneers, and alignment therapies for harmonious facial aesthetics.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5-STEP PATIENT JOURNEY -->
    <section class="journey-section">
      <div class="container">
        <div style="text-align: center;">
          <div class="section-label"><span>Our Process</span></div>
          <h2>The 5-Step Patient <em>Journey</em></h2>
          <p class="lead-p" style="margin: 10px auto 0;">
            A predictable, transparent, and patient-centered experience from your initial phone call to post-procedure recovery.
          </p>
          ${ICONS.leafDivider}
        </div>

        <div class="journey-steps-grid">
          <div class="journey-step-card">
            <div class="step-num-badge">1</div>
            <h3>Consultation</h3>
            <p>A relaxed, in-depth meeting with your doctor. We discuss your aesthetic desires, medical history, and clinical candidacy without sales pressure.</p>
          </div>

          <div class="journey-step-card">
            <div class="step-num-badge">2</div>
            <h3>Diagnosis</h3>
            <p>Comprehensive scalp microscopy, skin tone analysis, or digital dental imaging to identify root causes and structural parameters.</p>
          </div>

          <div class="journey-step-card">
            <div class="step-num-badge">3</div>
            <h3>Personalised Plan</h3>
            <p>A step-by-step treatment blueprint with itemized pricing, anticipated session counts, and transparent recovery expectations.</p>
          </div>

          <div class="journey-step-card">
            <div class="step-num-badge">4</div>
            <h3>Treatment</h3>
            <p>Meticulous procedure execution inside positive-pressure sterile suites using US-FDA approved technologies and gentle local anesthesia.</p>
          </div>

          <div class="journey-step-card">
            <div class="step-num-badge">5</div>
            <h3>Follow-Up Care</h3>
            <p>Scheduled check-ins, direct phone access to your doctor, healing reviews, and long-term maintenance support.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FACILITY & TECHNOLOGY SECTION -->
    <section style="padding: 90px 0; background: var(--ivory-bg);">
      <div class="container">
        <div class="about-strip-grid">
          <div class="about-visual-cluster">
            <div class="about-img-main">
              <img src="assets/images/about/about-clinic.webp" alt="Max Esthetics surgical and treatment facility" loading="lazy" />
            </div>
          </div>
          <div>
            <div class="section-label"><span>Safety &amp; Infrastructure</span></div>
            <h2>Sterile Surgical Suites &amp; <em>Certified Technology</em></h2>
            <p class="lead-p" style="margin-top: 14px;">
              <!-- VERIFY BEFORE LAUNCH -->
              Patient safety is never an afterthought. Our Vaishali Nagar clinic features hospital-grade positive-pressure airflow systems in all surgical suites to minimize infection risks during hair transplants and minor procedures.
            </p>
            <ul style="display: flex; flex-direction: column; gap: 12px; margin-top: 20px;">
              <li style="display: flex; gap: 10px; font-size: 0.94rem; color: var(--soft-ink);">
                <span style="color: var(--primary-green); font-weight: bold;">✓</span>
                <span>Positive-pressure sterile filtration suites for surgical hair restoration.</span>
              </li>
              <li style="display: flex; gap: 10px; font-size: 0.94rem; color: var(--soft-ink);">
                <span style="color: var(--primary-green); font-weight: bold;">✓</span>
                <span>US-FDA approved laser and energy-based medical aesthetic devices.</span>
              </li>
              <li style="display: flex; gap: 10px; font-size: 0.94rem; color: var(--soft-ink);">
                <span style="color: var(--primary-green); font-weight: bold;">✓</span>
                <span>Single-use medical consumables and autoclave sterilization protocols.</span>
              </li>
              <li style="display: flex; gap: 10px; font-size: 0.94rem; color: var(--soft-ink);">
                <span style="color: var(--primary-green); font-weight: bold;">✓</span>
                <span>Comfortable private recovery lounges and consultation suites.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- PROMISES SECTION -->
    <section style="padding: 80px 0; background: var(--cream);">
      <div class="container" style="text-align: center;">
        <div class="section-label"><span>Our Commitments</span></div>
        <h2>The Max Esthetics <em>Promise</em></h2>
        ${ICONS.leafDivider}

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; margin-top: 36px; text-align: left;">
          <div class="why-card">
            <h3 style="color: var(--deep-green);">100% Transparent Pricing</h3>
            <p>Every rupee is explained up front. No surprise charges, no unnecessary add-ons, and itemized billing for complete clarity.</p>
          </div>
          <div class="why-card">
            <h3 style="color: var(--deep-green);">Honest Medical Advice</h3>
            <p>If a treatment is not clinically suited for your anatomy or skin type, our doctors will frankly advise against it.</p>
          </div>
          <div class="why-card">
            <h3 style="color: var(--deep-green);">Lifetime Follow-Up Support</h3>
            <p>Your journey does not end when your procedure finishes. We stand by our work with structured reviews and long-term care.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FINAL CTA BAND -->
    <section class="cta-band">
      <div class="container cta-band-inner">
        <h2>Experience Care Centered Around <em>You</em></h2>
        <p>Book a private consultation with Dr. Ankit Bhalothia, Dr. Preeti, or Dr. Amrita Mukhija today.</p>
        <div class="cta-band-actions">
          <a class="btn btn-gold" href="${getWaUrl('Hello Max Esthetics, I would like to book an appointment.')}" target="_blank" rel="noopener">
            Book on WhatsApp — Free
          </a>
          <a class="btn btn-outline" href="contact.html" style="color: var(--cream); border-color: var(--gold);">
            Contact Clinic
          </a>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter()}
  `;

  fs.writeFileSync(path.join(ROOT, 'about.html'), head + body, 'utf8');
  console.log('✓ about.html built successfully');
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. GENERATE SERVICES.HTML (39 SERVICE CARDS)
// ─────────────────────────────────────────────────────────────────────────────
function generateServicesPage() {
  const head = renderHead(
    "All Services | Hair, Skin, Laser, Permanent Makeup & Dental – Max Esthetics",
    "Explore all 39 aesthetic and dental treatments at Max Esthetics Jaipur. Hair transplants, PRP, hydrafacials, lasers, PMU and smile design with transparent care.",
    "services.html"
  );

  const header = renderHeader('services');

  // Subnav tabs
  let subnavTabsHtml = '';
  servicesData.categories.forEach((cat, idx) => {
    subnavTabsHtml += `
      <a class="subnav-tab ${idx === 0 ? 'active' : ''}" href="#${cat.slug}">
        ${ICONS[cat.id]}
        <span>${escapeXml(cat.label)}</span>
      </a>
    `;
  });

  // Category sections with service cards
  let categorySectionsHtml = '';

  servicesData.categories.forEach(cat => {
    let cardsHtml = '';

    cat.services.forEach(svc => {
      // Build carousel slides
      let slidesHtml = '';
      svc.images.forEach((img, i) => {
        slidesHtml += `
          <div class="carousel-slide" data-caption="${escapeXml(svc.name)}">
            <img src="${img}?v=2" alt="${escapeXml(svc.name)} at Max Esthetics" loading="lazy" />
          </div>
        `;
      });

      // Dots
      let dotsHtml = '';
      if (svc.images.length > 1) {
        dotsHtml = svc.images.map((_, i) => `<span class="carousel-dot ${i === 0 ? 'active' : ''}"></span>`).join('');
      }

      // Arrows
      let arrowsHtml = '';
      if (svc.images.length > 1) {
        arrowsHtml = `
          <button class="carousel-arrow prev" aria-label="Previous image">&#10094;</button>
          <button class="carousel-arrow next" aria-label="Next image">&#10095;</button>
        `;
      }

      // Ideal for chips
      const idealChips = svc.ideal_for.map(c => `<span class="ideal-chip">${escapeXml(c)}</span>`).join('');

      // What to expect bullets
      const expectBullets = svc.what_to_expect.map(b => `<div class="expect-bullet"><span>${escapeXml(b)}</span></div>`).join('');

      // Check if inferred
      const inferredComment = svc.is_inferred ? '\n<!-- CONFIRM SERVICE IS OFFERED -->\n' : '';

      cardsHtml += `
        ${inferredComment}
        <article class="service-card" id="${svc.slug}" data-slug="${svc.slug}" data-name="${escapeXml(svc.name)}" data-category="${escapeXml(cat.label)}" data-overview="${escapeXml(svc.overview)}" data-ideal="${escapeXml(svc.ideal_for.join(' '))}">
          <!-- Swipeable Carousel -->
          <div class="card-carousel-wrap">
            <div class="card-carousel-track">
              ${slidesHtml}
            </div>
            ${arrowsHtml}
            <div class="carousel-dots">
              ${dotsHtml}
            </div>
          </div>

          <div class="service-card-body">
            <span class="service-category-tag">${escapeXml(cat.label)}</span>
            <h3 class="service-card-title">${escapeXml(svc.name)}</h3>

            <!-- DOCTOR REVIEW -->
            <p class="service-card-overview">${escapeXml(svc.overview)}</p>

            <button class="toggle-details-btn" aria-expanded="false">
              View Details &amp; Plan +
            </button>

            <!-- Collapsed by default, expands on click -->
            <div class="service-card-expandable">
              <div class="details-block-label">Ideal For</div>
              <div class="ideal-chips-wrap">
                ${idealChips}
              </div>

              <div class="details-block-label">What to Expect</div>
              <div class="expect-bullets">
                ${expectBullets}
              </div>

              <div class="card-disclaimer">
                Pricing and suitability are confirmed after consultation.
              </div>
            </div>

            <div class="card-actions-row">
              <a class="btn btn-wa btn-sm" href="${getWaUrl(`Hello Max Esthetics, I would like to book a consultation for ${svc.name}.`)}" target="_blank" rel="noopener">
                Book on WhatsApp
              </a>
              <a class="btn btn-outline btn-sm" href="tel:${CLINIC.phoneTel}">
                Call
              </a>
            </div>
          </div>
        </article>
      `;
    });

    categorySectionsHtml += `
      <section class="category-catalog-section" id="${cat.slug}" aria-labelledby="heading-${cat.slug}">
        <div class="container">
          <div class="catalog-section-head">
            <div class="section-label"><span>${escapeXml(cat.label)}</span></div>
            <h2 id="heading-${cat.slug}">${escapeXml(cat.label)}</h2>
            <p>${escapeXml(cat.tagline)}</p>
          </div>

          <div class="services-cards-grid">
            ${cardsHtml}
          </div>
        </div>
      </section>
    `;
  });

  const body = `
  ${header}

  <main id="main-content">
    <!-- SUBPAGE HERO -->
    <section class="subpage-hero">
      <div class="container subpage-hero-inner">
        <div class="section-label"><span>Treatment Catalog</span></div>
        <h1>Advanced Aesthetic &amp; Dental <em>Treatments</em></h1>
        <p>
          Explore 39 specialist-led procedures across hair restoration, clinical skin therapy, US-FDA lasers, permanent cosmetics, and advanced dentistry.
        </p>
        ${ICONS.leafDivider}
      </div>
    </section>

    <!-- STICKY SUB-NAV & LIVE SEARCH -->
    <div class="services-subnav-sticky" role="navigation" aria-label="Services Sub-navigation">
      <div class="container subnav-inner">
        <div class="subnav-tabs">
          ${subnavTabsHtml}
        </div>

        <div class="services-search-wrap">
          <span class="services-search-icon">🔍</span>
          <input type="text" id="servicesSearch" class="services-search-input" placeholder="Find a treatment..." aria-label="Search treatments by name or indication" />
        </div>
      </div>
    </div>

    <!-- 5 CATEGORY SECTIONS -->
    ${categorySectionsHtml}

    <!-- GENERAL FAQ -->
    <section class="faq-section" aria-labelledby="services-faq-title">
      <div class="container">
        <div style="text-align: center;">
          <div class="section-label"><span>Treatment Guidance</span></div>
          <h2 id="services-faq-title">Treatment &amp; Consultation <em>FAQ</em></h2>
          <p class="lead-p" style="margin: 10px auto 0;">
            Answers to common patient questions regarding treatment timing, candidacy, and recovery.
          </p>
          ${ICONS.leafDivider}
        </div>

        <div class="faq-list">
          <div class="faq-item">
            <button class="faq-question" aria-expanded="false">
              <span>How do I know which treatment is right for me?</span>
              <span class="faq-icon">&#9662;</span>
            </button>
            <div class="faq-answer">
              Every body and skin tone is unique. During your consultation, our doctors conduct a thorough clinical examination to explain all viable options and establish clear, realistic expectations before starting any procedure.
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question" aria-expanded="false">
              <span>Are results permanent?</span>
              <span class="faq-icon">&#9662;</span>
            </button>
            <div class="faq-answer">
              Surgical hair restoration (transplanted follicles) and dental implants are generally lifelong solutions. Other treatments, such as chemical peels, hydrafacials, or dermal fillers, require periodic maintenance. We provide honest timelines during consultation.
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question" aria-expanded="false">
              <span>Can I combine multiple treatments in one visit?</span>
              <span class="faq-icon">&#9662;</span>
            </button>
            <div class="faq-answer">
              Yes, in many cases complementary procedures can be combined (for example, dental smile design alongside facial aesthetics, or PRP alongside hair restoration). Your doctor will review safety and healing factors before planning combined sessions.
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question" aria-expanded="false">
              <span>What is the downtime after procedures?</span>
              <span class="faq-icon">&#9662;</span>
            </button>
            <div class="faq-answer">
              Non-invasive skin treatments and dental cleanings typically have zero downtime. FUE hair transplant patients usually return to daily desk work within 3–5 days. Detailed recovery instructions are provided with every procedure.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FINAL CTA BAND -->
    <section class="cta-band">
      <div class="container cta-band-inner">
        <h2>Ready to Discuss Your Treatment Plan?</h2>
        <p>Book a confidential one-on-one session with our specialist doctors today.</p>
        <div class="cta-band-actions">
          <a class="btn btn-gold" href="${getWaUrl('Hello Max Esthetics, I would like to book a consultation.')}" target="_blank" rel="noopener">
            Book on WhatsApp
          </a>
          <a class="btn btn-outline" href="tel:${CLINIC.phoneTel}" style="color: var(--cream); border-color: var(--gold);">
            Call ${CLINIC.phone}
          </a>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter()}
  `;

  fs.writeFileSync(path.join(ROOT, 'services.html'), head + body, 'utf8');
  console.log('✓ services.html built successfully');
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. GENERATE DOCTORS.HTML
// ─────────────────────────────────────────────────────────────────────────────
function generateDoctorsPage() {
  const head = renderHead(
    "Our Doctors | Dr. Ankit Bhalothia, Dr. Preeti & Dr. Amrita Mukhija – Max Esthetics Jaipur",
    "Meet Dr. Ankit Bhalothia (Lead Surgeon, MDS), Dr. Preeti (BDS, 8 Years Exp), and Dr. Amrita Mukhija (Clinical Cosmetologist, 5+ Years Exp) at Max Esthetics Jaipur.",
    "doctors.html"
  );

  const header = renderHeader('doctors');

  const body = `
  ${header}

  <main id="main-content">
    <!-- SUBPAGE HERO -->
    <section class="subpage-hero">
      <div class="container subpage-hero-inner">
        <div class="section-label"><span>Medical Leadership</span></div>
        <h1>Excellence in <em>Surgical &amp; Aesthetic</em> Medicine</h1>
        <p>
          Meet the experienced surgeons and aesthetic clinicians who lead every diagnostic evaluation and procedure at Max Esthetics.
        </p>
        ${ICONS.leafDivider}
      </div>
    </section>

    <!-- DOCTOR PROFILES SECTION -->
    <section style="padding: 90px 0; background: var(--cream);">
      <div class="container">
        <div class="doctors-grid">
          <!-- Dr. Ankit Bhalothia -->
          <article class="doctor-profile-card">
            <div class="doctor-photo-wrap">
              <img src="assets/images/doctors/dr-ankit.webp" alt="Dr. Ankit Bhalothia - Aesthetic & Hair Transplant Surgeon" width="600" height="750" loading="eager" />
            </div>
            <div class="doctor-card-content">
              <span class="doctor-role-badge">Lead Surgeon</span>
              <h2>Dr. Ankit Bhalothia</h2>
              <div class="doctor-qualification">MDS – Oral &amp; Maxillofacial Surgery</div>
              <!-- add years of experience -->
              <p class="doctor-bio-p">
                Dr. Ankit Bhalothia leads hair transplant and facial aesthetic surgery at Max Esthetics. An Oral &amp; Maxillofacial Surgeon by training, he approaches facial aesthetics and hair transplantation through a lens of total structural harmony — integrating deep anatomical knowledge with an artist's eye for natural, proportional results.
              </p>
              <p class="doctor-bio-p">
                His special clinical focus is micro-follicular hair restoration and bespoke hairline design, alongside facial aesthetic procedures including eyelid surgery and scar revision.
              </p>
              <div class="doctor-focus-chips">
                <span class="focus-chip">Hair Transplant (FUE)</span>
                <span class="focus-chip">Hairline Design</span>
                <span class="focus-chip">Eyelid Surgery</span>
                <span class="focus-chip">Scar Revision</span>
                <span class="focus-chip">Facial Aesthetics</span>
                <span class="focus-chip">Maxillofacial Surgery</span>
              </div>
              <div class="doctor-actions-row">
                <a class="btn btn-gold btn-sm" href="${getWaUrl('Hello Max Esthetics, I would like to book a consultation with Dr. Ankit Bhalothia.')}" target="_blank" rel="noopener">
                  Book with Dr. Ankit
                </a>
                <a class="btn btn-outline btn-sm" href="tel:${CLINIC.phoneTel}">
                  Call Clinic
                </a>
              </div>
            </div>
          </article>

          <!-- Dr. Preeti -->
          <article class="doctor-profile-card">
            <div class="doctor-photo-wrap">
              <img src="assets/images/doctors/dr-preeti.jpg" alt="Dr. Preeti - BDS Aesthetic Treatments and Facial Rejuvenation" width="600" height="750" loading="eager" />
            </div>
            <div class="doctor-card-content">
              <span class="doctor-role-badge">Aesthetic Specialist</span>
              <h2>Dr. Preeti</h2>
              <div class="doctor-qualification">BDS · Aesthetic Treatments &amp; Facial Rejuvenation</div>
              <p class="doctor-bio-p">
                Dr. Preeti brings 8 years of clinical experience to Max Esthetics, combining her dental expertise with a patient-focused approach to aesthetic care. She focuses on enhancing natural beauty, facial harmony and overall appearance through personalised aesthetic treatments.
              </p>
              <div style="background: var(--cream); border-radius: var(--radius-sm); padding: 16px; margin: 8px 0; border: 1px solid var(--border-gold);">
                <div style="font-size: 0.88rem; color: var(--deep-green); margin-bottom: 6px;"><strong>Specialty:</strong> Bachelor of Dental Surgery (BDS)</div>
                <div style="font-size: 0.88rem; color: var(--deep-green); margin-bottom: 6px;"><strong>Experience:</strong> 8 Years of Clinical Experience</div>
                <div style="font-size: 0.88rem; color: var(--deep-green);"><strong>Focus:</strong> Facial Aesthetics, Rejuvenation and Non-Surgical Cosmetic Treatments</div>
              </div>
              <div class="doctor-focus-chips">
                <span class="focus-chip">Facial Aesthetics</span>
                <span class="focus-chip">Skin Rejuvenation</span>
                <span class="focus-chip">Non-Surgical Cosmetic</span>
                <span class="focus-chip">Dental Care</span>
              </div>
              <div class="doctor-actions-row">
                <a class="btn btn-gold btn-sm" href="${getWaUrl('Hello Max Esthetics, I would like to book a consultation with Dr. Preeti.')}" target="_blank" rel="noopener">
                  Book with Dr. Preeti
                </a>
                <a class="btn btn-outline btn-sm" href="tel:${CLINIC.phoneTel}">
                  Call Clinic
                </a>
              </div>
            </div>
          </article>

          <!-- Dr. Amrita Mukhija -->
          <article class="doctor-profile-card">
            <div class="doctor-photo-wrap">
              <img src="assets/images/doctors/dr-amrita.jpg" alt="Dr. Amrita Mukhija - Clinical Cosmetologist at Max Esthetics" width="600" height="750" loading="eager" />
            </div>
            <div class="doctor-card-content">
              <span class="doctor-role-badge">Clinical Cosmetologist</span>
              <h2>Dr. Amrita Mukhija</h2>
              <div class="doctor-qualification">Clinical Cosmetologist | 5+ Years of Experience</div>
              <p class="doctor-bio-p">
                At Max Esthetics, Dr. Amrita Mukhija brings over 5 years of dedicated experience in clinical cosmetology and advanced skin care. Known for her gentle touch and personalized approach, she specializes in modern cosmetic skin procedures designed to enhance your natural radiance safely and effectively. Whether you are looking to rejuvenate your skin, address specific concerns, or maintain a healthy glow, Dr. Mukhija crafts customized treatment plans tailored to your unique skin goals.
              </p>
              <div style="background: var(--cream); border-radius: var(--radius-sm); padding: 16px; margin: 8px 0; border: 1px solid var(--border-gold);">
                <div style="font-size: 0.88rem; color: var(--deep-green); margin-bottom: 6px;"><strong>Specialty:</strong> Clinical Cosmetology &amp; Advanced Skin Care</div>
                <div style="font-size: 0.88rem; color: var(--deep-green); margin-bottom: 6px;"><strong>Experience:</strong> 5+ Years of Experience</div>
                <div style="font-size: 0.88rem; color: var(--deep-green);"><strong>Focus:</strong> Cosmetic Skin Procedures, Skin Rejuvenation &amp; Customized Glow Plans</div>
              </div>
              <div class="doctor-focus-chips">
                <span class="focus-chip">Clinical Cosmetology</span>
                <span class="focus-chip">Advanced Skin Care</span>
                <span class="focus-chip">Skin Rejuvenation</span>
                <span class="focus-chip">Cosmetic Skin Procedures</span>
              </div>
              <div class="doctor-actions-row">
                <a class="btn btn-gold btn-sm" href="${getWaUrl('Hello Max Esthetics, I would like to book a consultation with Dr. Amrita Mukhija.')}" target="_blank" rel="noopener">
                  Book with Dr. Amrita
                </a>
                <a class="btn btn-outline btn-sm" href="tel:${CLINIC.phoneTel}">
                  Call Clinic
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- OUR APPROACH STRIP -->
    <section style="padding: 90px 0; background: var(--ivory-bg);">
      <div class="container">
        <div style="text-align: center;">
          <div class="section-label"><span>Our Core Values</span></div>
          <h2>The Max Esthetics <em>Clinical Approach</em></h2>
          <p class="lead-p" style="margin: 10px auto 0;">
            Three uncompromised principles that guide every surgical decision and treatment plan.
          </p>
          ${ICONS.leafDivider}
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; margin-top: 48px;">
          <div class="why-card">
            <div class="why-card-icon">👨‍⚕️</div>
            <h3>1. Consultation First</h3>
            <p>We never rush patients into treatment. Every procedure begins with a thorough diagnostic evaluation, scalp/skin analysis, and an honest discussion of what can realistically be achieved.</p>
          </div>

          <div class="why-card">
            <div class="why-card-icon">🌿</div>
            <h3>2. Natural, Proportional Results</h3>
            <p>Our philosophy is centered on structural facial harmony. We design hairline angles, facial contours, and dental aesthetics that complement your unique features and look completely natural.</p>
          </div>

          <div class="why-card">
            <div class="why-card-icon">💎</div>
            <h3>3. Transparent Pricing</h3>
            <p>No hidden clinical fees, no ambiguous graft counts, and no inflated charges. You receive a clear, itemized quote before any procedure is scheduled.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FINAL CTA BAND -->
    <section class="cta-band">
      <div class="container cta-band-inner">
        <h2>Schedule Your Doctor Consultation</h2>
        <p>Book directly on WhatsApp with Dr. Ankit Bhalothia, Dr. Preeti, or Dr. Amrita Mukhija.</p>
        <div class="cta-band-actions">
          <a class="btn btn-gold" href="${getWaUrl('Hello Max Esthetics, I would like to book a consultation with a doctor.')}" target="_blank" rel="noopener">
            Book on WhatsApp — Free
          </a>
          <a class="btn btn-outline" href="contact.html" style="color: var(--cream); border-color: var(--gold);">
            Contact Clinic
          </a>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter()}
  `;

  fs.writeFileSync(path.join(ROOT, 'doctors.html'), head + body, 'utf8');
  console.log('✓ doctors.html built successfully');
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. GENERATE GALLERY.HTML
// ─────────────────────────────────────────────────────────────────────────────
function generateGalleryPage() {
  const head = renderHead(
    "Treatment Gallery | Clinical Visual Showcase – Max Esthetics Jaipur",
    "View our treatment gallery and clinic suites. Explore aesthetic illustrations and positive-pressure sterile procedure suites in Vaishali Nagar, Jaipur.",
    "gallery.html"
  );

  const header = renderHeader('gallery');

  // Build gallery items from all services + clinic suites
  const galleryItems = [];

  // Clinic images
  const clinicImages = [
    { src: 'assets/images/clinic/clinic-reception.webp', title: 'Clinic Reception & Welcome Lounge', cat: 'clinic', catLabel: 'Clinic Facility' },
    { src: 'assets/images/clinic/clinic-consultation.webp', title: 'Private Consultation Suite', cat: 'clinic', catLabel: 'Clinic Facility' },
    { src: 'assets/images/clinic/clinic-procedure-suite.webp', title: 'Positive-Pressure Sterile Procedure Suite', cat: 'clinic', catLabel: 'Clinic Facility' },
    { src: 'assets/images/clinic/clinic-laser-room.webp', title: 'Laser Treatment Suite', cat: 'clinic', catLabel: 'Clinic Facility' },
    { src: 'assets/images/clinic/clinic-dental.webp', title: 'Advanced Dental Operatory', cat: 'clinic', catLabel: 'Clinic Facility' },
    { src: 'assets/images/clinic/clinic-lounge.webp', title: 'Post-Treatment Recovery Lounge', cat: 'clinic', catLabel: 'Clinic Facility' }
  ];

  clinicImages.forEach(item => galleryItems.push(item));

  // Service images (first image from each service)
  servicesData.categories.forEach(cat => {
    cat.services.forEach(svc => {
      galleryItems.push({
        src: svc.images[0],
        title: svc.name,
        cat: cat.id,
        catLabel: cat.label
      });
    });
  });

  let galleryItemsHtml = '';
  galleryItems.forEach(item => {
    galleryItemsHtml += `
      <div class="gallery-item" data-category="${item.cat}" data-caption="${escapeXml(item.title)}">
        <img src="${item.src}?v=2" alt="${escapeXml(item.title)} at Max Esthetics" loading="lazy" />
        <div class="gallery-item-overlay">
          <span class="gallery-item-cat">${escapeXml(item.catLabel)}</span>
          <h3 class="gallery-item-title">${escapeXml(item.title)}</h3>
        </div>
      </div>
    `;
  });

  const body = `
  ${header}

  <main id="main-content">
    <!-- SUBPAGE HERO -->
    <section class="subpage-hero">
      <div class="container subpage-hero-inner">
        <div class="section-label"><span>Visual Showcase</span></div>
        <h1>Clinical Visual &amp; <em>Treatment Gallery</em></h1>
        <p>
          Explore our sterile procedure suites, state-of-the-art medical technology, and procedure visual representations across our five clinical specialties.
        </p>
        ${ICONS.leafDivider}
      </div>
    </section>

    <!-- GALLERY SECTION -->
    <section style="padding: 40px 0 90px; background: var(--ivory-bg);">
      <div class="container">
        <!-- Filter Chips -->
        <div class="gallery-filter-chips" role="tablist" aria-label="Gallery category filters">
          <button class="gallery-chip active" data-filter="all" role="tab" aria-selected="true">All Visuals</button>
          <button class="gallery-chip" data-filter="hair" role="tab" aria-selected="false">Hair Services</button>
          <button class="gallery-chip" data-filter="skin" role="tab" aria-selected="false">Skin Services</button>
          <button class="gallery-chip" data-filter="laser" role="tab" aria-selected="false">Laser Treatments</button>
          <button class="gallery-chip" data-filter="permanent-makeup" role="tab" aria-selected="false">Permanent Makeup</button>
          <button class="gallery-chip" data-filter="dental" role="tab" aria-selected="false">Dental Care</button>
          <button class="gallery-chip" data-filter="clinic" role="tab" aria-selected="false">Clinic Facility</button>
        </div>

        <!-- Masonry Grid -->
        <div class="gallery-grid">
          ${galleryItemsHtml}
        </div>

        <!-- Mandatory Disclaimer -->
        <p class="gallery-disclaimer-notice">
          Images are AI-generated illustrations for representation only. Individual results vary.
        </p>
      </div>
    </section>

    <!-- FINAL CTA BAND -->
    <section class="cta-band">
      <div class="container cta-band-inner">
        <h2>Experience Our Clinic in Person</h2>
        <p>Schedule a visit to tour our facilities and consult with our doctors in Vaishali Nagar, Jaipur.</p>
        <div class="cta-band-actions">
          <a class="btn btn-gold" href="${getWaUrl('Hello Max Esthetics, I would like to schedule a visit to the clinic.')}" target="_blank" rel="noopener">
            Book on WhatsApp
          </a>
          <a class="btn btn-outline" href="contact.html" style="color: var(--cream); border-color: var(--gold);">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter()}
  `;

  fs.writeFileSync(path.join(ROOT, 'gallery.html'), head + body, 'utf8');
  console.log('✓ gallery.html built successfully');
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. GENERATE CONTACT.HTML
// ─────────────────────────────────────────────────────────────────────────────
function generateContactPage() {
  const head = renderHead(
    "Contact Us | Book Consultation – Max Esthetics Clinic Jaipur",
    "Contact Max Esthetics in Vaishali Nagar, Jaipur. Call +91 63753 20733, book on WhatsApp, or send an enquiry. Open 7 days a week, 9 AM to 8 PM.",
    "contact.html"
  );

  const header = renderHeader('contact');

  // Service select options with optgroups
  let optgroupsHtml = '';
  servicesData.categories.forEach(cat => {
    let opts = '';
    cat.services.forEach(svc => {
      opts += `<option value="${svc.slug}">${escapeXml(svc.name)}</option>\n`;
    });
    optgroupsHtml += `<optgroup label="${escapeXml(cat.label)}">${opts}</optgroup>\n`;
  });

  const body = `
  ${header}

  <main id="main-content">
    <!-- SUBPAGE HERO -->
    <section class="subpage-hero">
      <div class="container subpage-hero-inner">
        <div class="section-label"><span>Get in Touch</span></div>
        <h1>Begin Your <em>Consultation</em> Today</h1>
        <p>
          We are located in the heart of Vaishali Nagar, Jaipur. Reach out directly by phone, WhatsApp, or submit your appointment enquiry below.
        </p>
        ${ICONS.leafDivider}
      </div>
    </section>

    <!-- CONTACT CARDS & FORM SECTION -->
    <section class="contact-section">
      <div class="container">
        <!-- 4 Contact Cards -->
        <div class="contact-cards-grid">
          <div class="contact-info-card">
            <div class="contact-card-icon">📞</div>
            <h4>Call Our Clinic</h4>
            <p>Direct line to front desk for inquiries &amp; same-day appointments.</p>
            <a href="tel:${CLINIC.phoneTel}" style="color: var(--deep-green); font-weight: 700;">${CLINIC.phone}</a>
          </div>

          <div class="contact-info-card">
            <div class="contact-card-icon">💬</div>
            <h4>WhatsApp Consultation</h4>
            <p>Fastest way to book, share photos, or consult with staff.</p>
            <a href="${getWaUrl('Hello Max Esthetics, I would like to book a consultation.')}" target="_blank" rel="noopener" style="color: #25D366; font-weight: 700;">Chat on WhatsApp &rarr;</a>
          </div>

          <div class="contact-info-card">
            <div class="contact-card-icon">✉️</div>
            <h4>Email Inquiries</h4>
            <p>Send treatment questions, detailed records or medical queries.</p>
            <a href="mailto:${CLINIC.email}" style="color: var(--deep-green); font-weight: 600;">${CLINIC.email}</a>
          </div>

          <div class="contact-info-card">
            <div class="contact-card-icon">🕒</div>
            <h4>Working Hours</h4>
            <p>Open all 7 days for consultations and procedures.</p>
            <span style="color: var(--deep-green); font-weight: 600;">${CLINIC.hours}</span>
          </div>
        </div>

        <!-- Form and Map Layout Grid -->
        <div class="contact-layout-grid">
          <!-- Consultation Form Card -->
          <div class="contact-form-card">
            <div class="section-label"><span>Schedule Your Visit</span></div>
            <h2 style="font-size: 2rem; color: var(--deep-green); margin-bottom: 8px;">Book a <em>Consultation</em></h2>
            <p style="font-size: 0.92rem; color: var(--soft-ink); margin-bottom: 24px;">
              Fill in your details below. We will format your message and open WhatsApp for instant booking, or use the email fallback.
            </p>

            <form id="consultationForm" novalidate>
              <div class="form-grid-2">
                <div class="form-group">
                  <label for="userName">Full Name *</label>
                  <input type="text" id="userName" class="form-input" placeholder="e.g. Rahul Sharma" required />
                  <span class="form-error">Please enter your name.</span>
                </div>

                <div class="form-group">
                  <label for="userPhone">Phone Number *</label>
                  <input type="tel" id="userPhone" class="form-input" placeholder="e.g. +91 98765 43210" required />
                  <span class="form-error">Please enter a valid phone number.</span>
                </div>
              </div>

              <div class="form-grid-2">
                <div class="form-group">
                  <label for="userEmail">Email Address (Optional)</label>
                  <input type="email" id="userEmail" class="form-input" placeholder="e.g. rahul@example.com" />
                </div>

                <div class="form-group">
                  <label for="userDate">Preferred Date (Optional)</label>
                  <input type="date" id="userDate" class="form-input" />
                </div>
              </div>

              <div class="form-group">
                <label for="userService">Treatment of Interest</label>
                <select id="userService" class="form-select">
                  <option value="">Select a Treatment</option>
                  ${optgroupsHtml}
                </select>
              </div>

              <div class="form-group">
                <label for="userMessage">Message / Specific Concerns (Optional)</label>
                <textarea id="userMessage" class="form-textarea" rows="3" placeholder="Tell us about your hair, skin, laser or dental goals..."></textarea>
              </div>

              <div style="display: flex; gap: 14px; flex-wrap: wrap; margin-top: 24px;">
                <button type="submit" class="btn btn-wa" style="flex: 1; min-width: 220px;">
                  <span>💬</span> Book via WhatsApp
                </button>
                <button type="button" id="mailtoFallbackBtn" class="btn btn-outline" style="min-width: 180px;">
                  Send via Email
                </button>
              </div>

              <p class="privacy-note">
                🔒 Privacy Guarantee: Your personal information and medical details are treated with strict doctor-patient confidentiality.
              </p>
            </form>
          </div>

          <!-- Embedded Google Map -->
          <div class="map-wrapper" aria-label="Clinic Map Location">
            <iframe
              src="${CLINIC.mapsEmbedUrl}"
              width="100%"
              height="100%"
              style="border:0;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Google Map location of Max Esthetics, Chitrakoot Marg, Vaishali Nagar, Jaipur"
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    <!-- FINAL CTA BAND -->
    <section class="cta-band">
      <div class="container cta-band-inner">
        <h2>We Look Forward to Welcoming You</h2>
        <p>Ground Floor, C-6/14, Chitrakoot Marg, opposite Jayshree Periwal, Vaishali Nagar, Jaipur.</p>
        <div class="cta-band-actions">
          <a class="btn btn-gold" href="tel:${CLINIC.phoneTel}">
            Call ${CLINIC.phone}
          </a>
          <a class="btn btn-outline" href="${getWaUrl('Hello Max Esthetics')}" target="_blank" rel="noopener" style="color: var(--cream); border-color: var(--gold);">
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter()}
  `;

  fs.writeFileSync(path.join(ROOT, 'contact.html'), head + body, 'utf8');
  console.log('✓ contact.html built successfully');
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. GENERATE SITEMAP.XML & ROBOTS.TXT
// ─────────────────────────────────────────────────────────────────────────────
function generateSitemapAndRobots() {
  const pages = [
    { loc: '', changefreq: 'weekly', priority: '1.0' },
    { loc: 'about.html', changefreq: 'monthly', priority: '0.8' },
    { loc: 'services.html', changefreq: 'weekly', priority: '0.9' },
    { loc: 'doctors.html', changefreq: 'monthly', priority: '0.8' },
    { loc: 'gallery.html', changefreq: 'monthly', priority: '0.7' },
    { loc: 'contact.html', changefreq: 'monthly', priority: '0.8' }
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${SITE_DOMAIN}/${p.loc}</loc>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log('✓ sitemap.xml built successfully');

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_DOMAIN}/sitemap.xml
`;

  fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');
  console.log('✓ robots.txt built successfully');
}

// Run all page builders
function main() {
  console.log('Starting static site build for Max Esthetics...');
  generateHomePage();
  generateAboutPage();
  generateServicesPage();
  generateDoctorsPage();
  generateGalleryPage();
  generateContactPage();
  generateSitemapAndRobots();
  console.log('✓ All 6 pages, sitemap.xml, and robots.txt built successfully!');
}

main();
