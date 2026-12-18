# Max Esthetics — Owner Deliverables & Pre-Launch Verification Checklist

This checklist details all assets, links, and clinical claims that the clinic management/owner must supply and verify before deploying the website to production.

---

## 1. Doctor Profile & Real Photography
- [ ] **Dr. Preeti's Clinical Portrait**:
  - Replace `assets/images/doctors/dr-preeti.webp` with Dr. Preeti's official clinical photograph (recommended ratio: 4:5, e.g. 800 × 1000 px, professional scrubs or doctor's coat on clean background).
- [ ] **Dr. Ankit Bhalothia's Years of Clinical Experience**:
  - In `doctors.html` and `index.html`, locate `<!-- add years of experience -->` and insert his exact verified years of surgical practice.

---

## 2. Social Media & External Channels
In `tools/build_site.js` and all page footers, replace the `#` placeholder links with active clinic profiles:
- [ ] **Instagram**: Add official handle URL (currently `#` with `<!-- TODO: Link to official Instagram account -->`).
- [ ] **Facebook**: Add official clinic page URL (currently `#`).
- [ ] **YouTube**: Add official clinic channel URL (currently `#`).
- [ ] **Google Business Profile Review Link**:
  - In `index.html` (Reviews section), replace the `#` link in `<a class="btn btn-gold" href="#">` with the clinic's direct Google Maps "Write a Review" or "Read Reviews" link.

---

## 3. Clinical Claims & Statistics Verification
All statistical and clinical claims in the website copy are marked with `<!-- VERIFY BEFORE LAUNCH -->`. Please review and confirm the following figures:
- [ ] **1000+ Patients Treated** (confirm current milestone number or update).
- [ ] **4.9★ Google Rating** (confirm current live rating).
- [ ] **35+ Treatments Offered** (site currently showcases 39 services).
- [ ] **5+ Years of Clinical Excellence** (confirm clinic establishment year in Vaishali Nagar).
- [ ] **US-FDA Certified Equipment**: Confirm specific equipment makes/models across Hair, Skin, and Laser suites.
- [ ] **Sterile Surgical Suites**: Confirm positive-pressure filtration specifications for hair transplant suites.

---

## 4. Inferred Services Confirmation
The following 4 treatments were inferred from previous clinic copy and are marked with `<!-- CONFIRM SERVICE IS OFFERED -->` in `services.html` and `data/services.json`. Please confirm whether each service is currently active at the Vaishali Nagar clinic:
- [ ] **Laser Skin Rejuvenation** (`laser-skin-rejuvenation`)
- [ ] **Laser Toning** (`laser-toning`)
- [ ] **Root Canal Treatment** (`root-canal-treatment`)
- [ ] **Scaling & Polishing** (`scaling-and-polishing`)

*(If any are not offered, simply remove them from `data/services.json` and re-run `node tools/build_all_pages.js`.)*

---

## 5. Doctor Review of Treatment Overviews
- [ ] Every service description in `services.html` contains a `<!-- DOCTOR REVIEW -->` tag. Please have Dr. Ankit Bhalothia and Dr. Preeti review the treatment descriptions, "Ideal for" tags, and "What to expect" bullets for medical accuracy.

---

## 6. Real Before & After Case Studies (Optional Post-Launch)
- [ ] If real clinical before-and-after results with signed patient consent become available, add a dedicated "Clinical Case Studies" section. *(Current website uses zero before/after splits and adheres strictly to medical advertising ethics guidelines.)*

---

## 7. Domain Name & SSL Configuration
- [ ] Update `SITE_DOMAIN` in `tools/build_site.js` (currently `https://www.maxestheticsjaipur.com`) to your final registered production domain.
- [ ] Re-run `node tools/build_all_pages.js` to automatically recompile `sitemap.xml`, `robots.txt`, and Open Graph canonical tags.
- [ ] Configure DNS and HTTPS/SSL on your hosting provider (e.g. Cloudflare, Netlify, Vercel, or Apache/Nginx VPS).
