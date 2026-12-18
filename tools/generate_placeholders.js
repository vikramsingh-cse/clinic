/**
 * tools/generate_placeholders.js
 * Generates custom, tailored, aesthetic clinical visual illustrations for each service,
 * clinic suite, and hero banner. Does NOT overwrite real photographic assets.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/services.json'), 'utf8'));

// Real generated AI photos that must NEVER be overwritten:
const PROTECTED_REAL_PHOTOS = new Set([
  'assets/images/hero/hero-main.webp',
  'assets/images/hero/hero-hair.webp',
  'assets/images/hero/hero-skin.webp',
  'assets/images/hero/hero-laser.webp',
  'assets/images/hero/hero-pmu.webp',
  'assets/images/hero/hero-dental.webp',
  'assets/images/clinic/clinic-reception.webp',
  'assets/images/clinic/clinic-procedure-suite.webp',
  'assets/images/clinic/clinic-dental.webp',
  'assets/images/clinic/clinic-consultation.webp',
  'assets/images/about/about-clinic.webp',
  'assets/images/about/about-story.webp',
  'assets/images/doctors/dr-ankit.webp',
  // Hair
  'assets/images/services/hair/hair-transplant-1.webp',
  'assets/images/services/hair/hair-transplant-2.webp',
  'assets/images/services/hair/fue-hair-transplant-1.webp',
  'assets/images/services/hair/fue-hair-transplant-2.webp',
  'assets/images/services/hair/beard-transplant-1.webp',
  'assets/images/services/hair/eyebrow-transplant-1.webp',
  'assets/images/services/hair/prp-therapy-1.webp',
  'assets/images/services/hair/gfc-therapy-1.webp',
  'assets/images/services/hair/hair-loss-consultation-1.webp',
  // Skin
  'assets/images/services/skin/hydra-facial-1.webp',
  'assets/images/services/skin/chemical-peel-1.webp',
  'assets/images/services/skin/medical-peel-1.webp',
  'assets/images/services/skin/skin-brightening-1.webp',
  'assets/images/services/skin/pigmentation-melasma-1.webp',
  'assets/images/services/skin/microneedling-1.webp',
  'assets/images/services/skin/acne-and-acne-scars-1.webp',
  'assets/images/services/skin/stretch-marks-1.webp',
  'assets/images/services/skin/dermal-fillers-1.webp',
  'assets/images/services/skin/dark-circles-1.webp',
  'assets/images/services/skin/skin-consultation-1.webp',
  'assets/images/services/skin/medical-dermatology-1.webp',
  // Laser
  'assets/images/services/laser/laser-hair-removal-1.webp',
  'assets/images/services/laser/laser-hair-removal-2.webp',
  'assets/images/services/laser/full-body-laser-hair-removal-1.webp',
  'assets/images/services/laser/q-switch-laser-1.webp',
  'assets/images/services/laser/laser-toning-1.webp',
  'assets/images/services/laser/laser-skin-rejuvenation-1.webp',
  // PMU
  'assets/images/services/permanent-makeup/microblading-1.webp',
  'assets/images/services/permanent-makeup/lip-blush-pmu-1.webp',
  'assets/images/services/permanent-makeup/lip-neutralization-1.webp',
  'assets/images/services/permanent-makeup/permanent-eyeliner-1.webp',
  // Dental
  'assets/images/services/dental/dental-implants-1.webp',
  'assets/images/services/dental/dental-implants-2.webp',
  'assets/images/services/dental/smile-design-1.webp',
  'assets/images/services/dental/smile-design-2.webp',
  'assets/images/services/dental/porcelain-veneers-1.webp',
  'assets/images/services/dental/teeth-whitening-1.webp',
  'assets/images/services/dental/clear-aligners-1.webp',
  'assets/images/services/dental/braces-1.webp',
  'assets/images/services/dental/root-canal-treatment-1.webp',
  'assets/images/services/dental/scaling-and-polishing-1.webp'
]);

// Service-specific custom vector illustrations
const SERVICE_ILLUSTRATIONS = {
  // Hair
  'hair-transplant': `<path d="M-20 30 C-15 10 -5 -10 0 -35 C5 -10 15 10 20 30" stroke="#FAF3DE" stroke-width="2.5" fill="#547A55" fill-opacity="0.25"/><circle cx="0" cy="32" r="6" fill="#C5A15E"/><path d="M-30 36 Q0 40 30 36" stroke="#E3CB93" stroke-width="1.5"/>`,
  'fue-hair-transplant': `<circle cx="0" cy="0" r="32" stroke="#E3CB93" stroke-width="1.2" stroke-dasharray="3 4"/><path d="M-15 25 C-10 8 -4 -6 0 -28 C4 -6 10 8 15 25" stroke="#FAF3DE" stroke-width="2.2" fill="#547A55" fill-opacity="0.3"/><circle cx="0" cy="28" r="5" fill="#C5A15E"/><circle cx="0" cy="-28" r="3" fill="#E3CB93"/>`,
  'beard-transplant': `<path d="M-35 -15 C-25 15 -10 35 0 40 C10 35 25 15 35 -15" stroke="#E3CB93" stroke-width="1.8" fill="none"/><path d="M-22 5 C-18 20 0 28 0 28 C0 28 18 20 22 5" stroke="#FAF3DE" stroke-width="2.2" fill="#547A55" fill-opacity="0.3"/><circle cx="0" cy="-2" r="4" fill="#C5A15E"/>`,
  'eyebrow-transplant': `<path d="M-40 10 Q -10 -25 35 -5 Q -5 -12 -40 10 Z" fill="#547A55" stroke="#E3CB93" stroke-width="1.5"/><path d="M-30 5 L-25 -5 M-15 0 L-10 -15 M0 0 L5 -12 M15 -2 L20 -8" stroke="#FAF3DE" stroke-width="2" stroke-linecap="round"/>`,
  'prp-therapy': `<path d="M-12 -35 L12 -35 L12 25 C12 32 0 40 0 40 C0 40 -12 32 -12 25 Z" stroke="#E3CB93" stroke-width="1.8" fill="none"/><rect x="-10" y="5" width="20" height="20" rx="3" fill="#C5A15E" fill-opacity="0.6"/><circle cx="0" cy="-10" r="3" fill="#FAF3DE"/><circle cx="-4" cy="12" r="2" fill="#FAF3DE"/><circle cx="4" cy="18" r="2.5" fill="#FAF3DE"/>`,
  'gfc-therapy': `<circle cx="0" cy="0" r="30" stroke="#E3CB93" stroke-width="1.5" stroke-dasharray="4 4"/><circle cx="0" cy="0" r="14" fill="#C5A15E" fill-opacity="0.5"/><path d="M0 -30 L0 -14 M0 14 L0 30 M-30 0 L-14 0 M14 0 L30 0" stroke="#FAF3DE" stroke-width="2"/>`,
  'white-hair-removal': `<line x1="-25" y1="-30" x2="0" y2="10" stroke="#E3CB93" stroke-width="2"/><circle cx="0" cy="10" r="3" fill="#FAF3DE"/><path d="M-8 30 C-4 15 0 10 0 10 C0 10 4 15 8 30" stroke="#FAF3DE" stroke-width="2" stroke-dasharray="2 3"/><circle cx="0" cy="30" r="5" fill="#C5A15E"/>`,
  'electrolysis': `<line x1="-30" y1="-30" x2="-2" y2="-2" stroke="#E3CB93" stroke-width="2.5"/><circle cx="0" cy="0" r="6" fill="#C5A15E"/><path d="M0 0 L0 32" stroke="#FAF3DE" stroke-width="2"/><circle cx="0" cy="32" r="4" fill="#E3CB93"/><path d="M-8 0 L-14 -6 M8 0 L14 6" stroke="#E3CB93" stroke-width="1.5"/>`,
  'hair-replacement': `<path d="M-35 5 Q 0 -35 35 5 Q 0 -15 -35 5 Z" fill="#547A55" fill-opacity="0.4" stroke="#E3CB93" stroke-width="1.5"/><path d="M-25 15 C-20 30 -10 38 0 40 C10 38 20 30 25 15" stroke="#FAF3DE" stroke-width="2" fill="none"/>`,
  'hair-loss-consultation': `<circle cx="-5" cy="-5" r="22" stroke="#E3CB93" stroke-width="2" fill="#547A55" fill-opacity="0.2"/><line x1="11" y1="11" x2="28" y2="28" stroke="#E3CB93" stroke-width="3" stroke-linecap="round"/><circle cx="-5" cy="-5" r="8" fill="#C5A15E"/><circle cx="-9" cy="-12" r="2" fill="#FAF3DE"/><circle cx="2" cy="0" r="2.5" fill="#FAF3DE"/>`,

  // Skin
  'hydra-facial': `<circle cx="0" cy="0" r="28" stroke="#E3CB93" stroke-width="1.5"/><path d="M-15 0 C-15 -12 15 -12 15 0 C15 12 -15 12 -15 0" stroke="#FAF3DE" stroke-width="2.5" fill="none"/><circle cx="0" cy="0" r="6" fill="#C5A15E"/><path d="M0 -28 L0 -16 M0 16 L0 28" stroke="#E3CB93" stroke-width="1.5"/>`,
  'chemical-peel': `<path d="M-14 -28 L14 -28 L18 10 C18 24 0 35 0 35 C0 35 -18 24 -18 10 Z" stroke="#E3CB93" stroke-width="1.8" fill="#547A55" fill-opacity="0.2"/><path d="M-14 8 Q0 15 14 8" stroke="#C5A15E" stroke-width="2"/><circle cx="0" cy="-6" r="3.5" fill="#FAF3DE"/><circle cx="0" cy="-22" r="2" fill="#FAF3DE"/>`,
  'medical-peel': `<path d="M-16 -25 L16 -25 L20 12 C20 26 0 38 0 38 C0 38 -20 26 -20 12 Z" stroke="#E3CB93" stroke-width="2" fill="#2F4A38" fill-opacity="0.3"/><rect x="-10" y="2" width="20" height="18" rx="2" fill="#C5A15E" fill-opacity="0.7"/><circle cx="0" cy="-12" r="4" fill="#FAF3DE"/>`,
  'microneedling': `<rect x="-16" y="-30" width="32" height="40" rx="4" stroke="#E3CB93" stroke-width="1.8" fill="#547A55" fill-opacity="0.2"/><line x1="-10" y1="12" x2="-10" y2="30" stroke="#FAF3DE" stroke-width="2"/><line x1="-3" y1="12" x2="-3" y2="34" stroke="#C5A15E" stroke-width="2"/><line x1="4" y1="12" x2="4" y2="30" stroke="#FAF3DE" stroke-width="2"/><line x1="11" y1="12" x2="11" y2="34" stroke="#C5A15E" stroke-width="2"/>`,
  'skin-brightening': `<path d="M0 -30 L8 -10 L30 0 L8 10 L0 30 L-8 10 L-30 0 L-8 -10 Z" fill="#E3CB93" stroke="#FAF3DE" stroke-width="1.2"/><circle cx="0" cy="0" r="7" fill="#C5A15E"/>`,
  'acne-and-acne-scars': `<circle cx="0" cy="0" r="30" stroke="#E3CB93" stroke-width="1.5"/><circle cx="-8" cy="-8" r="5" fill="#C5A15E"/><circle cx="10" cy="6" r="7" fill="#547A55" fill-opacity="0.7"/><circle cx="-4" cy="14" r="4" fill="#E3CB93"/><path d="M-20 -20 Q0 -25 20 -20" stroke="#FAF3DE" stroke-width="1.5" stroke-linecap="round"/>`,
  'pigmentation-melasma': `<circle cx="0" cy="0" r="30" stroke="#E3CB93" stroke-width="1.5"/><path d="M-18 -10 C-5 -15 15 -5 18 10 C10 18 -10 15 -18 -10 Z" fill="#C5A15E" fill-opacity="0.6"/><circle cx="0" cy="0" r="8" fill="#FAF3DE" fill-opacity="0.8"/>`,
  'dermal-fillers': `<line x1="-28" y1="-28" x2="12" y2="12" stroke="#E3CB93" stroke-width="2.5"/><line x1="12" y1="12" x2="28" y2="28" stroke="#FAF3DE" stroke-width="1.5"/><circle cx="12" cy="12" r="5" fill="#C5A15E"/><circle cx="-16" cy="-16" r="8" fill="#547A55" fill-opacity="0.4"/>`,
  'dark-circles': `<path d="M-30 -5 Q 0 -22 30 -5 Q 0 15 -30 -5 Z" stroke="#E3CB93" stroke-width="1.5" fill="none"/><circle cx="0" cy="-5" r="9" fill="#547A55" fill-opacity="0.4"/><circle cx="0" cy="-5" r="4" fill="#C5A15E"/><path d="M-22 8 Q 0 24 22 8" stroke="#FAF3DE" stroke-width="2" stroke-linecap="round"/>`,
  'stretch-marks': `<path d="M-30 -15 Q 0 -5 30 -20 M-30 0 Q 0 12 30 -5 M-30 15 Q 0 25 30 10" stroke="#E3CB93" stroke-width="2" stroke-linecap="round"/><circle cx="0" cy="4" r="16" stroke="#FAF3DE" stroke-width="1.5" fill="none"/>`,
  'medical-dermatology': `<circle cx="0" cy="0" r="26" stroke="#E3CB93" stroke-width="1.5"/><rect x="-4" y="-18" width="8" height="36" rx="2" fill="#FAF3DE"/><rect x="-18" y="-4" width="36" height="8" rx="2" fill="#FAF3DE"/><circle cx="0" cy="0" r="6" fill="#C5A15E"/>`,
  'skin-consultation': `<path d="M-25 18 C-25 -5 -10 -25 15 -25 C25 -25 30 -15 30 0 C30 18 10 25 -5 25" stroke="#E3CB93" stroke-width="2" fill="none"/><circle cx="18" cy="-10" r="2.5" fill="#FAF3DE"/><circle cx="12" cy="6" r="3" fill="#C5A15E"/>`,

  // Laser
  'laser-hair-removal': `<line x1="-20" y1="-25" x2="0" y2="0" stroke="#E3CB93" stroke-width="3" stroke-linecap="round"/><rect x="-2" y="-2" width="16" height="16" rx="2" fill="#C5A15E"/><line x1="14" y1="14" x2="28" y2="28" stroke="#FAF3DE" stroke-width="2.5" stroke-dasharray="2 2"/><circle cx="28" cy="28" r="3" fill="#E3CB93"/>`,
  'full-body-laser-hair-removal': `<circle cx="0" cy="0" r="32" stroke="#E3CB93" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="-15" y1="-20" x2="15" y2="20" stroke="#FAF3DE" stroke-width="2.5"/><line x1="-20" y1="15" x2="20" y2="-15" stroke="#C5A15E" stroke-width="2"/><circle cx="0" cy="0" r="6" fill="#E3CB93"/>`,
  'q-switch-laser': `<circle cx="0" cy="0" r="30" stroke="#E3CB93" stroke-width="1.5"/><circle cx="0" cy="0" r="18" stroke="#FAF3DE" stroke-width="1.8" stroke-dasharray="3 3"/><circle cx="0" cy="0" r="6" fill="#C5A15E"/><line x1="0" y1="-30" x2="0" y2="30" stroke="#C5A15E" stroke-width="1"/>`,
  'laser-skin-rejuvenation': `<circle cx="0" cy="0" r="28" stroke="#E3CB93" stroke-width="1.5"/><path d="M-18 -18 L18 18 M-18 18 L18 -18" stroke="#FAF3DE" stroke-width="1.5"/><circle cx="0" cy="0" r="10" fill="#547A55" fill-opacity="0.4"/><circle cx="0" cy="0" r="4" fill="#C5A15E"/>`,
  'laser-toning': `<circle cx="0" cy="0" r="30" stroke="#E3CB93" stroke-width="1.2"/><ellipse cx="0" cy="0" rx="24" ry="12" stroke="#FAF3DE" stroke-width="1.5" transform="rotate(-25)"/><circle cx="0" cy="0" r="5" fill="#C5A15E"/>`,

  // PMU
  'microblading': `<line x1="-25" y1="25" x2="15" y2="-15" stroke="#E3CB93" stroke-width="3" stroke-linecap="round"/><path d="M15 -15 L26 -26 L22 -14 Z" fill="#FAF3DE"/><path d="M-15 -10 Q 5 -25 25 -10" stroke="#C5A15E" stroke-width="1.8"/>`,
  'lip-neutralization': `<path d="M-30 0 Q 0 -20 30 0 Q 0 25 -30 0 Z" stroke="#E3CB93" stroke-width="1.8" fill="#547A55" fill-opacity="0.25"/><path d="M-30 0 Q 0 -5 30 0" stroke="#C5A15E" stroke-width="1.5"/><ellipse cx="0" cy="6" rx="14" ry="7" fill="#C5A15E" fill-opacity="0.6"/>`,
  'lip-blush-pmu': `<path d="M-32 0 Q -12 -18 0 -6 Q 12 -18 32 0 Q 0 28 -32 0 Z" stroke="#E3CB93" stroke-width="1.8" fill="#C5A15E" fill-opacity="0.4"/><circle cx="0" cy="4" r="5" fill="#FAF3DE"/>`,
  'permanent-eyeliner': `<path d="M-35 5 Q 0 -20 35 5" stroke="#FAF3DE" stroke-width="3" stroke-linecap="round"/><path d="M-30 8 Q 0 -12 30 8" stroke="#C5A15E" stroke-width="1.5"/><circle cx="0" cy="-2" r="8" fill="#547A55" fill-opacity="0.5"/>`,

  // Dental
  'dental-implants': `<path d="M-12 -25 L12 -25 L10 -5 L-10 -5 Z" fill="#FAF3DE" stroke="#E3CB93" stroke-width="1.5"/><rect x="-8" y="-5" width="16" height="6" fill="#C5A15E"/><path d="M-8 1 L8 1 L6 28 L-6 28 Z" stroke="#FAF3DE" stroke-width="2" fill="#2F4A38" fill-opacity="0.3"/><line x1="-8" y1="7" x2="8" y2="7" stroke="#E3CB93" stroke-width="1.5"/><line x1="-7" y1="14" x2="7" y2="14" stroke="#E3CB93" stroke-width="1.5"/><line x1="-6" y1="21" x2="6" y2="21" stroke="#E3CB93" stroke-width="1.5"/>`,
  'smile-design': `<path d="M-30 -10 Q 0 25 30 -10" stroke="#FAF3DE" stroke-width="2.5" stroke-linecap="round"/><path d="M-24 -4 Q 0 16 24 -4" stroke="#C5A15E" stroke-width="1.5"/><rect x="-18" y="-14" width="7" height="12" rx="2" fill="#FAF3DE" opacity="0.9"/><rect x="-9" y="-15" width="8" height="13" rx="2" fill="#FAF3DE" opacity="0.95"/><rect x="1" y="-15" width="8" height="13" rx="2" fill="#FAF3DE" opacity="0.95"/><rect x="11" y="-14" width="7" height="12" rx="2" fill="#FAF3DE" opacity="0.9"/>`,
  'porcelain-veneers': `<path d="M-16 -20 C-16 -28 -5 -28 0 -22 C5 -28 16 -28 16 -20 C16 -6 14 12 7 24 C3 26 -3 26 -7 24 C-14 12 -16 -6 -16 -20 Z" stroke="#E3CB93" stroke-width="1.8" fill="#547A55" fill-opacity="0.2"/><path d="M-12 -18 C-12 -24 0 -24 0 -18 L0 22 C-5 20 -10 10 -12 -18 Z" fill="#FAF3DE" fill-opacity="0.8"/>`,
  'teeth-whitening': `<path d="M-14 -16 C-14 -24 -4 -24 0 -18 C4 -24 14 -24 14 -16 C14 -4 12 10 6 20 C2 22 -2 22 -6 20 C-12 10 -14 -4 -14 -16 Z" stroke="#E3CB93" stroke-width="1.5" fill="#FAF3DE" fill-opacity="0.7"/><path d="M0 -30 L4 -20 L14 -16 L4 -12 L0 -2 L-4 -12 L-14 -16 L-4 -20 Z" fill="#E3CB93"/><circle cx="0" cy="2" r="3" fill="#C5A15E"/>`,
  'braces': `<path d="M-28 0 Q 0 -10 28 0" stroke="#FAF3DE" stroke-width="2.5"/><rect x="-24" y="-8" width="10" height="16" rx="2" fill="#C5A15E" stroke="#E3CB93" stroke-width="1.2"/><rect x="-5" y="-9" width="10" height="18" rx="2" fill="#C5A15E" stroke="#E3CB93" stroke-width="1.2"/><rect x="14" y="-8" width="10" height="16" rx="2" fill="#C5A15E" stroke="#E3CB93" stroke-width="1.2"/>`,
  'clear-aligners': `<path d="M-30 15 C-28 -15 -14 -25 0 -25 C14 -25 28 -15 30 15 C20 18 10 10 0 10 C-10 10 -20 18 -30 15 Z" stroke="#FAF3DE" stroke-width="2" fill="#547A55" fill-opacity="0.2" stroke-dasharray="4 2"/><circle cx="0" cy="-8" r="4" fill="#C5A15E"/>`,
  'root-canal-treatment': `<path d="M-14 -18 C-14 -26 -4 -26 0 -20 C4 -26 14 -26 14 -18 C14 -6 12 8 6 22 C3 24 0 24 -3 14 C-6 24 -9 24 -12 14 C-14 4 -14 -8 -14 -18 Z" stroke="#E3CB93" stroke-width="1.8" fill="#547A55" fill-opacity="0.2"/><path d="M-1 8 L-1 22 M1 8 L1 22" stroke="#C5A15E" stroke-width="2"/>`,
  'scaling-and-polishing': `<path d="M-16 -18 C-16 -26 -5 -26 0 -20 C5 -26 16 -26 16 -18 C16 -6 14 10 7 22 C3 24 -3 24 -7 22 C-14 10 -16 -6 -16 -18 Z" stroke="#E3CB93" stroke-width="1.5" fill="#547A55" fill-opacity="0.15"/><line x1="10" y1="-26" x2="22" y2="-10" stroke="#FAF3DE" stroke-width="2.5"/><circle cx="10" cy="-26" r="3" fill="#C5A15E"/>`
};

function makeDetailedSvg(title, subtitle, shotLabel, category, slug, w = 1200, h = 800) {
  const ill = SERVICE_ILLUSTRATIONS[slug] || `<circle cx="0" cy="0" r="32" stroke="#E3CB93" stroke-width="2"/><circle cx="0" cy="0" r="8" fill="#C5A15E"/>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bgGrad_${slug}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E2B22"/>
      <stop offset="45%" stop-color="#2F4A38"/>
      <stop offset="100%" stop-color="#547A55"/>
    </linearGradient>
    <radialGradient id="halo_${slug}" cx="50%" cy="45%" r="50%">
      <stop offset="0%" stop-color="#FAF3DE" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#1E2B22" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="goldG_${slug}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E3CB93"/>
      <stop offset="50%" stop-color="#C5A15E"/>
      <stop offset="100%" stop-color="#9C7A39"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="${w}" height="${h}" fill="url(#bgGrad_${slug})"/>
  <rect width="${w}" height="${h}" fill="url(#halo_${slug})"/>

  <!-- Gold Hairline Frame -->
  <rect x="24" y="24" width="${w - 48}" height="${h - 48}" rx="24" fill="none" stroke="url(#goldG_${slug})" stroke-width="1.2" opacity="0.6"/>
  <rect x="34" y="34" width="${w - 68}" height="${h - 68}" rx="18" fill="none" stroke="#FAF3DE" stroke-width="0.6" opacity="0.25"/>

  <!-- Silk corner shapes -->
  <path d="M 44 94 Q 94 94 94 44" fill="none" stroke="url(#goldG_${slug})" stroke-width="1" opacity="0.5"/>
  <path d="M ${w - 44} 94 Q ${w - 94} 94 ${w - 94} 44" fill="none" stroke="url(#goldG_${slug})" stroke-width="1" opacity="0.5"/>
  <path d="M 44 ${h - 94} Q 94 ${h - 94} 94 ${h - 44}" fill="none" stroke="url(#goldG_${slug})" stroke-width="1" opacity="0.5"/>
  <path d="M ${w - 44} ${h - 94} Q ${w - 94} ${h - 94} ${w - 94} ${h - 44}" fill="none" stroke="url(#goldG_${slug})" stroke-width="1" opacity="0.5"/>

  <!-- Halo Ring with Golden Outer Orbit -->
  <circle cx="${w / 2}" cy="${h / 2 - 40}" r="90" fill="none" stroke="url(#goldG_${slug})" stroke-width="1.2" opacity="0.4"/>
  <circle cx="${w / 2}" cy="${h / 2 - 40}" r="102" fill="none" stroke="#FAF3DE" stroke-width="0.8" stroke-dasharray="4 6" opacity="0.25"/>

  <!-- Custom Clinical Illustration Centered -->
  <g transform="translate(${w / 2}, ${h / 2 - 40}) scale(1.65)">
    ${ill}
  </g>

  <!-- Leaf Divider Motif -->
  <g transform="translate(${w / 2}, ${h / 2 + 75}) scale(0.85)">
    <line x1="-80" y1="0" x2="-24" y2="0" stroke="url(#goldG_${slug})" stroke-width="1" opacity="0.7"/>
    <ellipse cx="0" cy="-12" rx="4.5" ry="9" fill="#E3CB93" opacity="0.9"/>
    <ellipse cx="-7" cy="-9" rx="4" ry="7.5" fill="#C5A15E" transform="rotate(-28 -7 -9)" opacity="0.85"/>
    <ellipse cx="7" cy="-9" rx="4" ry="7.5" fill="#C5A15E" transform="rotate(28 7 -9)" opacity="0.85"/>
    <line x1="24" y1="0" x2="80" y2="0" stroke="url(#goldG_${slug})" stroke-width="1" opacity="0.7"/>
  </g>

  <!-- Typography -->
  <text x="${w / 2}" y="${h / 2 + 125}" font-family="'Cormorant Garamond', Georgia, serif" font-size="${Math.min(42, Math.floor(w / 26))}px" font-weight="600" fill="#FAF3DE" text-anchor="middle" letter-spacing="0.5">${escapeXml(title)}</text>
  <text x="${w / 2}" y="${h / 2 + 162}" font-family="'DM Sans', system-ui, sans-serif" font-size="14px" font-weight="600" fill="#E3CB93" text-anchor="middle" letter-spacing="3">${escapeXml(subtitle.toUpperCase())}</text>

  <!-- Shot Type Pill Badge -->
  <g transform="translate(${w / 2}, ${h / 2 + 205})">
    <rect x="-140" y="-14" width="280" height="28" rx="14" fill="rgba(250, 243, 222, 0.08)" stroke="rgba(197, 161, 94, 0.4)" stroke-width="1"/>
    <text x="0" y="4" font-family="'DM Sans', system-ui, sans-serif" font-size="11px" font-weight="500" fill="#E6EEE3" text-anchor="middle" letter-spacing="1.5">${escapeXml(shotLabel.toUpperCase())}</text>
  </g>

  <!-- Bottom Brand Watermark -->
  <text x="${w / 2}" y="${h - 32}" font-family="'DM Sans', system-ui, sans-serif" font-size="11px" fill="#FAF3DE" opacity="0.4" text-anchor="middle" letter-spacing="2">MAX ESTHETICS · JAIPUR · ADVANCED AESTHETIC CLINIC</text>
</svg>`;
}

function escapeXml(str) {
  return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[m]);
}

let generated = 0;

// Generate all service images
data.categories.forEach(cat => {
  cat.services.forEach(svc => {
    svc.images.forEach((imgPath, idx) => {
      // Don't overwrite real AI photos!
      if (PROTECTED_REAL_PHOTOS.has(imgPath)) {
        return;
      }

      let shotDesc = 'Shot 1 · Treatment In Progress';
      if (idx === 1) shotDesc = 'Shot 2 · Medical Device & Technique';
      if (idx === 2) shotDesc = 'Shot 3 · Client Consultation & Portrait';

      const fullPath = path.join(ROOT, imgPath);
      const svg = makeDetailedSvg(svc.name, `${cat.label}`, shotDesc, cat.id, svc.slug, 1200, 800);
      fs.writeFileSync(fullPath, svg, 'utf8');
      generated++;
    });
  });
});

console.log(`✓ Enhanced ${generated} service visuals with tailored procedural illustrations!`);
