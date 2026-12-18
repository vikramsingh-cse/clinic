# Max Esthetics — Advanced Hair, Skin, Laser & Dental Clinic Website

A luxury, editorial front-end website for **Max Esthetics**, Jaipur, India. Built with plain semantic HTML5, modern CSS custom properties, and vanilla JavaScript (no frontend frameworks required).

---

## 1. Project Directory Structure

```
kezza app/
├── index.html              # Homepage (Hero, Marquee, Disciplines, Signatures, Doctors, Why Us, Reviews, FAQ, CTA)
├── about.html              # Clinic Story, 4 Pillars, 5-Step Patient Journey, Promises, Facility
├── services.html           # Full catalog of 39 services, live instant search, sticky sub-nav, deep links
├── doctors.html            # Detailed profiles for Dr. Ankit Bhalothia & Dr. Preeti, clinical approach
├── gallery.html            # Category-filtered visual showcase (All, Hair, Skin, Laser, PMU, Dental, Clinic) + Lightbox
├── contact.html            # Contact cards, WhatsApp-integrated consultation form, Google Map embed
├── sitemap.xml             # XML sitemap for search engine indexing
├── robots.txt              # Search engine crawler directives
├── README.md               # Architecture documentation, editing guidelines & deployment guide
├── TODO.md                 # Owner deliverables & pre-launch checklist
├── IMAGE_PROMPTS.md        # Comprehensive AI prompt book & standards for all imagery
├── data/
│   └── services.json       # Canonical data source for all 39 clinical services
├── tools/
│   ├── build_site.js       # Core components, header, footer, meta & icon generator
│   ├── build_all_pages.js  # Main compiler script for generating all static HTML pages
│   └── generate_placeholders.js # Generates 100 brand-green gradient + gold ring SVG placeholders
└── assets/
    ├── css/
    │   └── style.css       # Unified design system, tokens, layout & responsive queries
    ├── js/
    │   └── main.js         # Header scroll, mega menu, search filter, deep-linking, carousel, lightbox, form
    ├── logo/
    │   ├── logo.jpg        # Original master logo
    │   ├── logo-wordmark.png # High-resolution cropped wordmark
    │   ├── logo-badge.png  # Cream badge for dark backgrounds (footer, banners)
    │   └── favicon.svg     # Face-profile swoosh SVG favicon
    └── images/
        ├── hero/           # Hero visual banners (hero-main.webp, etc.)
        ├── about/          # Clinic architecture & clinical team photographs
        ├── clinic/         # Real clinic suites (reception, sterile suite, laser, dental, lounge)
        ├── doctors/        # Real photo of Dr. Ankit (dr-ankit.webp), placeholder for Dr. Preeti (dr-preeti.webp)
        └── services/       # 39 treatment subdirectories with 2–3 shots per service (<slug>-1.webp, -2.webp, -3.webp)
```

---

## 2. How to Edit Services & Content

All 39 treatments are managed centrally in `data/services.json`.

### Adding or Modifying a Service:
1. Open `data/services.json`.
2. Locate the relevant category (`hair`, `skin`, `laser`, `permanent-makeup`, or `dental`).
3. Update or add a service entry with the following structure:
   ```json
   {
     "id": "new-service-slug",
     "name": "New Service Name",
     "slug": "new-service-slug",
     "overview": "A 2-3 sentence clinical overview describing the procedure and benefits.",
     "ideal_for": ["Indication 1", "Indication 2", "Indication 3"],
     "what_to_expect": [
       "Initial consultation and diagnosis",
       "Comfort-focused procedure execution",
       "Personalized post-treatment aftercare"
     ],
     "images": [
       "assets/images/services/category/new-service-slug-1.webp",
       "assets/images/services/category/new-service-slug-2.webp"
     ],
     "category": "hair",
     "is_flagship": false,
     "is_inferred": false
   }
   ```
4. Rebuild the static HTML files:
   ```bash
   node tools/build_all_pages.js
   ```
   *This automatically regenerates `index.html`, `about.html`, `services.html`, `doctors.html`, `gallery.html`, `contact.html`, `sitemap.xml`, and `robots.txt`.*

---

## 3. How to Update Images

1. Place WebP images (1200 × 800 px for services/clinic, 1600 × 900 px for heroes, 4:5 for doctors) into their respective directories under `assets/images/`.
2. Ensure file naming matches the paths defined in `data/services.json`.
3. If new placeholder visuals are needed, regenerate them using:
   ```bash
   node tools/generate_placeholders.js
   ```

---

## 4. How to Run Locally

Because the project is written in pure vanilla HTML, CSS, and JS with relative paths:
1. Simply double-click `index.html` to open it in any web browser, or:
2. Start a local HTTP server:
   ```bash
   # Using Python 3:
   python3 -m http.server 8000

   # Using Node:
   npx serve .
   ```
3. Open `http://localhost:8000` in your browser.

---

## 5. How to Deploy to Production

The committed output in the project root is 100% static and ready to host on any platform:

### Option A: Static Web Host (Netlify / Vercel / GitHub Pages / Cloudflare Pages)
- Connect this repository or upload the folder contents directly.
- **Publish directory**: root (`.`)
- **Build command**: `node tools/build_all_pages.js` (or leave empty if hosting pre-built files).

### Option B: Traditional Apache / Nginx Web Server
- Copy all files (`*.html`, `*.xml`, `robots.txt`, `assets/`, `data/`) to the web server's document root (e.g. `/var/www/html/` or `public_html/`).
- Ensure HTTPS/SSL certificates are enabled.

---

## 6. Brand & Design Tokens Reference

| Token | Value | Description |
|---|---|---|
| `--primary-green` | `#547A55` | Brand sage green for accents, tags, and highlights |
| `--deep-green` | `#2F4A38` | Deep forest green for dark sections, primary buttons, headers |
| `--green-tint` | `#E6EEE3` | Soft pastel green for pill chips and icon backgrounds |
| `--cream` | `#FAF3DE` | Warm heritage cream sampled directly from the logo artwork |
| `--ivory-bg` | `#FDFAF1` | Clean, airy page canvas background |
| `--gold` | `#C5A15E` | Warm gold accent for borders, hairlines, and icons |
| `--light-gold` | `#E3CB93` | Soft champagne gold for star ratings and secondary text |
| `--ink` | `#1E2B22` | Deep charcoal-green ink for maximum reading contrast |
| `--soft-ink` | `#55625A` | Balanced neutral for body paragraphs and micro-copy |

---

## 7. Compliance & Content Governance

- **DHI Completely Removed**: Conforming to clinic policy, all references to DHI have been systematically excluded. Hair transplantation is represented strictly as **Hair Transplant (HT)** and **FUE Hair Transplant**.
- **No Rhinoplasty**: In alignment with current clinic offerings, rhinoplasty has been removed from all menus and marquee tracks.
- **Zero Fake Reviews**: In adherence to medical advertising ethics, no fictitious patient names or fabricated reviews are used. A verified Google review invitation card directs patients to authentic reviews.
- **Medical Disclaimer**: The following mandatory disclaimer appears on every page and service card:
  > *"Results vary from person to person. Treatment suitability is decided by the doctor after consultation."*
