# S.Tech Group of Education (`stechbhl.in`) — Manipal-Edition HTML/CSS & WordPress Guide

## 1. File Structure Overview
All files are structured cleanly for both **direct HTML/CSS preview** and **WordPress (Kadence / Custom Theme / Elementor / Gutenberg Custom HTML)** deployment:

```text
c:\Users\pc\stech\
├── index.html                  # Home Page (Manipal-style 2-tier Header, Hero Carousel, Quick Course Finder, 6 Institutions, Bento Infrastructure, Leadership, Footer)
├── about-us.html               # About S.Tech (Legacy since 1998, 25-Bigha campus, Vision & Mission M1-M3, Statutory Approvals Matrix)
├── course.html                 # Course Offered Directory (Interactive filterable grid of all 6 wings)
├── school.html                 # S.Tech CBSE School & Hostel (/best-hostel-and-day-boarding-school/)
├── nursing.html                # S.Tech College of Nursing (/nursing/ — B.Sc, GNM, P.B.B.Sc, M.Sc)
├── pharmacy.html               # S.Tech College of Pharmacy (/pharmacy/ — D.Pharm 60 Seats)
├── paramedical.html            # Institute of Paramedical Sciences (/paramedical/ — DMLT, DRT, DOTT, DCLT, DECTT)
├── ayurveda.html               # School of Ayurveda (/ayurveda/ — DAN&P, B.Sc Ayurveda Nursing)
├── girls-college.html          # B.Sc. / D.El.Ed. Girls College (/b-sc-d-ei-ed-girls-college/)
├── services.html               # Child Development & Campus Facilities (/services/)
├── achievements.html           # Achievements, 100% Board Results & NCC Camps (/achievements/)
├── blog.html                   # Educational Blog & Career Guides (/blog/)
├── admission-enquiry.html      # Admission Enquiry 2026-27 & Campus Contact (/admission-enquiry/)
├── assets/
│   ├── css/
│   │   ├── style.css           # Manipal-inspired design system (#D56330 Orange + #0B132B Navy + responsive grid)
│   │   └── animations.css      # Smooth header entrance, mega-menu transitions, scroll-reveal, button sheen & footer stagger
│   ├── js/
│   │   └── main.js             # Sticky header shrink, hero slider, course finder, tab filter, counters & search modal
│   └── images/
│       ├── stech-logo.png      # Official S.Tech Group logo (unchanged from stechbhl.in)
│       ├── favicon.png         # Official S.Tech emblem icon
│       └── ...                 # Campus, Nursing, Pharmacy, School, Paramedical, Ayurveda, Girls College, NCC & Sports visuals
└── wordpress-theme/
    ├── header.php              # Ready-to-use WordPress Header with official S.Tech logo & Manipal Mega Menu
    ├── footer.php              # Ready-to-use WordPress Animated Multi-Column Footer
    └── functions.php           # WordPress script & stylesheet enqueue setup
```

## 2. How to Update in WordPress (`stechbhl.in`)

### Option A: Updating Inside Existing WordPress Setup (Kadence / Gutenberg / Elementor)
1. **Upload CSS & JS**:
   - Copy `assets/css/style.css` and `assets/css/animations.css` into **Appearance → Customize → Additional CSS** (or enqueue them via your child theme's `functions.php`).
   - Add `assets/js/main.js` via your child theme or the **WPCode / Header & Footer Scripts** plugin.
2. **Update Page Content**:
   - Open any corresponding WordPress page (`/home`, `/about-us/`, `/course/`, `/best-hostel-and-day-boarding-school/`, `/nursing/`, `/pharmacy/`, `/paramedical/`, `/ayurveda/`, `/b-sc-d-ei-ed-girls-college/`, `/services/`, `/achievements/`, `/blog/`, `/admission-enquiry/`).
   - Paste the `<section>...</section>` blocks from the matching `.html` file into a **Custom HTML** block.

### Option B: Full Custom WordPress Theme Deployment
1. Copy `assets/` into `wordpress-theme/assets/` and upload `wordpress-theme` to `/wp-content/themes/stech-manipal/`.
2. The `header.php` and `footer.php` automatically map to the exact WordPress slugs on `stechbhl.in` (`/about-us/`, `/course/`, `/best-hostel-and-day-boarding-school/`, `/nursing/`, `/pharmacy/`, `/paramedical/`, `/ayurveda/`, `/b-sc-d-ei-ed-girls-college/`, `/services/`, `/achievements/`, `/blog/`, `/admission-enquiry/`).
