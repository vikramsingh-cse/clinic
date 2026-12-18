#!/usr/bin/env python3
"""
make_placeholders.py
Generates SVG placeholder images for every image slot in the Max Esthetics
website.  Run from the project root:  python3 tools/make_placeholders.py
"""

import os
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent

# (output_path, label, bg_color, text_color, width, height)
PLACEHOLDERS = [
    # ── Hero ──────────────────────────────────────────────────────────────
    ("assets/images/hero/hero-main.svg",          "Hero – Clinic Interior",    "#2F4A38", "#FAF3DE", 1600, 900),
    ("assets/images/hero/hero-hair.svg",           "Hero – Hair Services",      "#2F4A38", "#FAF3DE", 1600, 900),
    ("assets/images/hero/hero-skin.svg",           "Hero – Skin Services",      "#547A55", "#FAF3DE", 1600, 900),
    ("assets/images/hero/hero-laser.svg",          "Hero – Laser Treatments",   "#2F4A38", "#FAF3DE", 1600, 900),
    ("assets/images/hero/hero-pmu.svg",            "Hero – Permanent Makeup",   "#547A55", "#FAF3DE", 1600, 900),
    ("assets/images/hero/hero-dental.svg",         "Hero – Dental Care",        "#2F4A38", "#FAF3DE", 1600, 900),
    ("assets/images/hero/hero-about.svg",          "Hero – About Us",           "#547A55", "#FAF3DE", 1600, 900),
    ("assets/images/hero/hero-contact.svg",        "Hero – Contact",            "#2F4A38", "#FAF3DE", 1600, 900),
    ("assets/images/hero/hero-doctors.svg",        "Hero – Our Doctors",        "#547A55", "#FAF3DE", 1600, 900),
    ("assets/images/hero/hero-gallery.svg",        "Hero – Gallery",            "#2F4A38", "#FAF3DE", 1600, 900),
    # ── About ─────────────────────────────────────────────────────────────
    ("assets/images/about/about-clinic.svg",       "About – Clinic",            "#E6EEE3", "#2F4A38", 900, 700),
    ("assets/images/about/about-team.svg",         "About – Team",              "#E6EEE3", "#2F4A38", 900, 700),
    ("assets/images/about/about-story.svg",        "About – Our Story",         "#FAF3DE", "#2F4A38", 900, 700),
    # ── Clinic / gallery ──────────────────────────────────────────────────
    ("assets/images/clinic/clinic-reception.svg",  "Clinic – Reception",        "#E6EEE3", "#2F4A38", 900, 600),
    ("assets/images/clinic/clinic-treatment-room.svg","Clinic – Treatment Room","#E6EEE3", "#2F4A38", 900, 600),
    ("assets/images/clinic/clinic-hair-studio.svg","Clinic – Hair Studio",      "#E6EEE3", "#2F4A38", 900, 600),
    ("assets/images/clinic/clinic-skin-lab.svg",   "Clinic – Skin Lab",         "#E6EEE3", "#2F4A38", 900, 600),
    ("assets/images/clinic/clinic-dental.svg",     "Clinic – Dental Suite",     "#E6EEE3", "#2F4A38", 900, 600),
    # ── Hair Services ─────────────────────────────────────────────────────
    ("assets/images/services/hair/hair-transplant.svg",        "Hair Transplant (HT)",          "#E6EEE3", "#2F4A38", 800, 600),
    ("assets/images/services/hair/fue-hair-transplant.svg",    "FUE Hair Transplant",           "#E6EEE3", "#2F4A38", 800, 600),
    ("assets/images/services/hair/beard-transplant.svg",       "Beard Transplant",              "#E6EEE3", "#2F4A38", 800, 600),
    ("assets/images/services/hair/eyebrow-transplant.svg",     "Eyebrow Transplant",            "#E6EEE3", "#2F4A38", 800, 600),
    ("assets/images/services/hair/prp-therapy.svg",            "PRP Therapy",                   "#E6EEE3", "#2F4A38", 800, 600),
    ("assets/images/services/hair/gfc-therapy.svg",            "GFC Therapy",                   "#E6EEE3", "#2F4A38", 800, 600),
    ("assets/images/services/hair/white-hair-removal.svg",     "White Hair Removal",            "#E6EEE3", "#2F4A38", 800, 600),
    ("assets/images/services/hair/electrolysis.svg",           "Electrolysis",                  "#E6EEE3", "#2F4A38", 800, 600),
    ("assets/images/services/hair/hair-replacement.svg",       "Hair Wig / Hair Replacement",   "#E6EEE3", "#2F4A38", 800, 600),
    ("assets/images/services/hair/hair-loss-consultation.svg", "Hair Loss Consultation",        "#E6EEE3", "#2F4A38", 800, 600),
    # ── Skin Services ─────────────────────────────────────────────────────
    ("assets/images/services/skin/hydra-facial.svg",           "Hydra Facial",                  "#FAF3DE", "#547A55", 800, 600),
    ("assets/images/services/skin/chemical-peel.svg",          "Chemical Peel",                 "#FAF3DE", "#547A55", 800, 600),
    ("assets/images/services/skin/medical-peel.svg",           "Medical Peel",                  "#FAF3DE", "#547A55", 800, 600),
    ("assets/images/services/skin/microneedling.svg",          "Microneedling",                 "#FAF3DE", "#547A55", 800, 600),
    ("assets/images/services/skin/skin-brightening.svg",       "Skin Brightening",              "#FAF3DE", "#547A55", 800, 600),
    ("assets/images/services/skin/acne-and-acne-scars.svg",   "Acne & Acne Scars",             "#FAF3DE", "#547A55", 800, 600),
    ("assets/images/services/skin/pigmentation-melasma.svg",   "Pigmentation & Melasma",        "#FAF3DE", "#547A55", 800, 600),
    ("assets/images/services/skin/dermal-fillers.svg",         "Dermal Fillers",                "#FAF3DE", "#547A55", 800, 600),
    ("assets/images/services/skin/dark-circles.svg",           "Dark Circles",                  "#FAF3DE", "#547A55", 800, 600),
    ("assets/images/services/skin/stretch-marks.svg",          "Stretch Marks",                 "#FAF3DE", "#547A55", 800, 600),
    ("assets/images/services/skin/medical-dermatology.svg",    "Medical Dermatology",           "#FAF3DE", "#547A55", 800, 600),
    ("assets/images/services/skin/skin-consultation.svg",      "Skin Consultation",             "#FAF3DE", "#547A55", 800, 600),
    # ── Laser Treatments ──────────────────────────────────────────────────
    ("assets/images/services/laser/laser-hair-removal.svg",          "Laser Hair Removal",         "#2F4A38", "#E6EEE3", 800, 600),
    ("assets/images/services/laser/full-body-laser-hair-removal.svg","Full Body Laser Hair Removal","#2F4A38","#E6EEE3", 800, 600),
    ("assets/images/services/laser/q-switch-laser.svg",              "Q-Switch Laser",             "#2F4A38", "#E6EEE3", 800, 600),
    ("assets/images/services/laser/laser-skin-rejuvenation.svg",     "Laser Skin Rejuvenation",    "#2F4A38", "#E6EEE3", 800, 600),
    ("assets/images/services/laser/laser-toning.svg",                "Laser Toning",               "#2F4A38", "#E6EEE3", 800, 600),
    # ── Permanent Makeup ──────────────────────────────────────────────────
    ("assets/images/services/permanent-makeup/microblading.svg",        "Microblading",           "#C5A15E", "#2F4A38", 800, 600),
    ("assets/images/services/permanent-makeup/lip-neutralization.svg",  "Lip Neutralization",     "#C5A15E", "#2F4A38", 800, 600),
    ("assets/images/services/permanent-makeup/lip-blush-pmu.svg",       "Lip Blush PMU",          "#C5A15E", "#2F4A38", 800, 600),
    ("assets/images/services/permanent-makeup/permanent-eyeliner.svg",  "Permanent Eyeliner",     "#C5A15E", "#2F4A38", 800, 600),
    # ── Dental Care ───────────────────────────────────────────────────────
    ("assets/images/services/dental/dental-implants.svg",          "Dental Implants",         "#FDFAF1", "#2F4A38", 800, 600),
    ("assets/images/services/dental/smile-design.svg",             "Smile Design",            "#FDFAF1", "#2F4A38", 800, 600),
    ("assets/images/services/dental/porcelain-veneers.svg",        "Porcelain Veneers",       "#FDFAF1", "#2F4A38", 800, 600),
    ("assets/images/services/dental/teeth-whitening.svg",          "Teeth Whitening",         "#FDFAF1", "#2F4A38", 800, 600),
    ("assets/images/services/dental/braces.svg",                   "Braces",                  "#FDFAF1", "#2F4A38", 800, 600),
    ("assets/images/services/dental/clear-aligners.svg",           "Clear Aligners",          "#FDFAF1", "#2F4A38", 800, 600),
    ("assets/images/services/dental/root-canal-treatment.svg",     "Root Canal Treatment",    "#FDFAF1", "#2F4A38", 800, 600),
    ("assets/images/services/dental/scaling-and-polishing.svg",    "Scaling & Polishing",     "#FDFAF1", "#2F4A38", 800, 600),
]

LEAF_ORNAMENT = """
  <g opacity="0.18" transform="translate({cx},{cy}) scale(0.6)">
    <ellipse cx="0"   cy="-22" rx="6" ry="13" fill="{tc}" transform="rotate(-20)"/>
    <ellipse cx="0"   cy="-22" rx="6" ry="13" fill="{tc}" transform="rotate(20)"/>
    <ellipse cx="0"   cy="-22" rx="6" ry="13" fill="{tc}"/>
    <line x1="0" y1="0" x2="0" y2="10" stroke="{tc}" stroke-width="1.5"/>
  </g>
"""

def make_svg(label: str, bg: str, tc: str, w: int, h: int) -> str:
    cx, cy = w // 2, h // 2
    ornament = LEAF_ORNAMENT.format(cx=cx, cy=cy + 36, tc=tc)
    # gold hairline divider
    divider_y = cy + 14
    svg = f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">
  <rect width="{w}" height="{h}" fill="{bg}"/>
  <!-- hairline border -->
  <rect x="1" y="1" width="{w-2}" height="{h-2}" fill="none" stroke="#C5A15E" stroke-width="0.75" opacity="0.4"/>
  <!-- label -->
  <text
    x="{cx}" y="{cy - 6}"
    font-family="Georgia, serif"
    font-size="{max(14, min(22, w // 32))}px"
    fill="{tc}"
    text-anchor="middle"
    dominant-baseline="middle"
    opacity="0.85"
  >{label}</text>
  <!-- gold divider -->
  <line x1="{cx - 60}" y1="{divider_y}" x2="{cx + 60}" y2="{divider_y}" stroke="#C5A15E" stroke-width="0.8" opacity="0.6"/>
  <!-- 3-leaf ornament -->
  {ornament}
  <!-- dimension label -->
  <text
    x="{cx}" y="{h - 14}"
    font-family="monospace"
    font-size="11px"
    fill="{tc}"
    text-anchor="middle"
    opacity="0.45"
  >{w} × {h} · Max Esthetics placeholder</text>
</svg>
"""
    return svg


def main() -> None:
    created = 0
    for rel_path, label, bg, tc, w, h in PLACEHOLDERS:
        out = BASE / rel_path
        out.parent.mkdir(parents=True, exist_ok=True)
        if out.exists():
            print(f"  skip  {rel_path}  (exists)")
            continue
        out.write_text(make_svg(label, bg, tc, w, h), encoding="utf-8")
        print(f"  created  {rel_path}")
        created += 1

    print(f"\n✓ {created} placeholder SVGs generated.")


if __name__ == "__main__":
    main()
