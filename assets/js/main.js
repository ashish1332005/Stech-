/**
 * S.Tech Group of Education, Bhilwara (Manipal Edition)
 * Main Interactive Controller:
 * - Sticky Shrinking Header & Mega Menu accessibility
 * - Hero Background Carousel
 * - Interactive Course Finder & Category Tab Filter
 * - IntersectionObserver Smooth Scroll & Footer Reveal Animations
 * - Animated Number Counters
 * - Global Instant Course Search Modal
 */

document.addEventListener('DOMContentLoaded', () => {
  /* --------------------------------------------------------------------------
     1. STICKY HEADER & MOBILE NAVIGATION DRAWER
     -------------------------------------------------------------------------- */
  const header = document.querySelector('.site-header');
  const backToTopBtn = document.querySelector('.back-to-top');
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const primaryNav = document.querySelector('.primary-nav');

  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 48);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const drawer = document.getElementById('stechHamburgerDrawer');
      const backdrop = document.getElementById('stechHamburgerBackdrop');
      if (drawer && backdrop) {
        const isOpen = drawer.classList.toggle('active');
        backdrop.classList.toggle('active', isOpen);
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
      } else if (primaryNav) {
        const isOpen = primaryNav.classList.toggle('is-open');
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
      }
    });
  }

  // Global Quick-Access Hamburger Drawer (Injected automatically on all 16 pages)
  if (!document.getElementById('stechHamburgerDrawer')) {
    const drawerHTML = `
      <div class="hamburger-drawer-backdrop" id="stechHamburgerBackdrop"></div>
      <aside class="hamburger-drawer" id="stechHamburgerDrawer" aria-label="Quick Access Menu">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:1.1rem; border-bottom:1px solid rgba(255,255,255,0.12);">
            <img src="assets/images/stech-logo.png" alt="S.Tech Group Official Logo" style="height:44px; background:#fff; padding:4px 8px; border-radius:8px;" />
            <button type="button" id="closeHamburgerDrawer" style="width:38px; height:38px; border-radius:50%; border:1px solid rgba(255,255,255,0.2); background:rgba(255,255,255,0.08); color:#fff; font-size:1.1rem; cursor:pointer;">✕</button>
          </div>

          <div style="margin-top:1rem;">
            <span style="font-size:0.72rem; font-weight:800; letter-spacing:0.14em; text-transform:uppercase; color:#FDBA74;">Academic Wings &amp; Colleges</span>
            <div class="drawer-nav-list">
              <a href="school.html" class="drawer-nav-link"><span>01. CBSE Schooling (Nursery – XII)</span><span>→</span></a>
              <a href="nursing.html" class="drawer-nav-link"><span>02. College of Nursing (B.Sc / GNM / M.Sc)</span><span>→</span></a>
              <a href="pharmacy.html" class="drawer-nav-link"><span>03. College of Pharmacy (D.Pharm)</span><span>→</span></a>
              <a href="paramedical.html" class="drawer-nav-link"><span>04. Paramedical Institute (RSAHC 1233)</span><span>→</span></a>
              <a href="ayurveda.html" class="drawer-nav-link"><span>05. School of Ayurveda (DAN&amp;P / B.Sc)</span><span>→</span></a>
              <a href="girls-college.html" class="drawer-nav-link"><span>06. Girls’ College (B.Sc. / D.El.Ed.)</span><span>→</span></a>
            </div>
          </div>

          <div style="margin-top:1rem;">
            <span style="font-size:0.72rem; font-weight:800; letter-spacing:0.14em; text-transform:uppercase; color:#FDBA74;">Quick Admissions &amp; Campus Info</span>
            <div class="drawer-nav-list">
              <a href="fee-structure.html" class="drawer-nav-link"><span>💰 College Fee Structure 2026–27</span><span>→</span></a>
              <a href="school-fee.html" class="drawer-nav-link"><span>🏫 CBSE School &amp; Hostel Fee 2026–27</span><span>→</span></a>
              <a href="documents.html" class="drawer-nav-link"><span>🏛️ Mandatory Disclosures &amp; NOCs</span><span>→</span></a>
              <a href="services.html" class="drawer-nav-link"><span>🎖️ Child Development, NCC &amp; Events</span><span>→</span></a>
              <a href="achievements.html" class="drawer-nav-link"><span>🏆 Achievements &amp; Wall of Honor</span><span>→</span></a>
              <a href="about-us.html" class="drawer-nav-link"><span>📘 About S.Tech &amp; Leadership</span><span>→</span></a>
              <a href="blog.html" class="drawer-nav-link"><span>📰 Campus Newsroom &amp; Blog</span><span>→</span></a>
            </div>
          </div>
        </div>

        <div style="padding-top:1rem; border-top:1px solid rgba(255,255,255,0.12); display:flex; flex-direction:column; gap:0.6rem;">
          <a href="admission-enquiry.html" class="btn btn-primary" style="width:100%;">Apply Online 2026–27 →</a>
          <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:#CBD5E1;">
            <a href="tel:+918386822849">📞 83868 22849</a>
            <a href="tel:+916378087099">📞 63780 87099</a>
            <a href="https://wa.me/918386822849" target="_blank" rel="noopener" style="color:#34D399; font-weight:700;">💬 WhatsApp</a>
          </div>
        </div>
      </aside>
    `;
    document.body.insertAdjacentHTML('beforeend', drawerHTML);

    const drawer = document.getElementById('stechHamburgerDrawer');
    const backdrop = document.getElementById('stechHamburgerBackdrop');
    const closeDrawerBtn = document.getElementById('closeHamburgerDrawer');
    const closeDrawer = () => {
      drawer.classList.remove('active');
      backdrop.classList.remove('active');
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    };
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('active')) closeDrawer();
    });
  }

  // Mobile mega-menu accordion toggle
  const hasMegaItems = document.querySelectorAll('.nav-item.has-mega > .nav-link');
  hasMegaItems.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 920) {
        e.preventDefault();
        trigger.parentElement.classList.toggle('mobile-expanded');
      }
    });
  });

  /* --------------------------------------------------------------------------
     2. HERO CAROUSEL SLIDER (MANIPAL SCREENSHOT 1 WITH < / > ARROWS & S.TECH PHOTOS)
     -------------------------------------------------------------------------- */
  const slides = document.querySelectorAll('.hero-slide-bg');
  const frameImgs = document.querySelectorAll('.hero-frame-img');
  const thumbBtns = document.querySelectorAll('.hero-thumb-btn');
  const dots = document.querySelectorAll('.slide-dot');
  const heroTitleEl = document.getElementById('hero-dynamic-title');
  const heroDescEl = document.getElementById('hero-dynamic-desc');
  const heroCapTitle = document.getElementById('hero-caption-title');
  const heroCapSub = document.getElementById('hero-caption-sub');
  const heroPrevBtn = document.getElementById('manipalHeroPrev');
  const heroNextBtn = document.getElementById('manipalHeroNext');

  const slideData = [
    {
      title: 'S.TECH 2026–27 <span>ADMISSIONS</span> OPEN',
      desc: 'Build Your Future With S.Tech — Choose the right career path with quality education and expert guidance across CBSE School (Nursery–XII), Pharmacy, Nursing, Paramedical, Ayurveda, and Girls’ College in Bhilwara.',
      capTitle: 'S.Tech Group Campus & Scholars, Bhilwara',
      capSub: 'NDA Training • Sports & Activities • Hostel Facility'
    },
    {
      title: 'EXCELLENCE IN <span>NURSING, PHARMACY</span> & HEALTHCARE',
      desc: 'Approved by INC, PCI, RSAHC (Code 1233) & RANC and affiliated with RUHS Jaipur. Hands-on clinical simulation wards, hospital postings, and strong career placement support.',
      capTitle: 'S.Tech Nursing & Pharmacy Clinical Laboratories',
      capSub: 'Students in Official S.Tech Lab Coats & Shield Crest'
    },
    {
      title: 'CBSE SCHOOLING <span>NURSERY TO XII</span> & 25-BIGHA CAMPUS',
      desc: 'Affiliated with CBSE New Delhi (Affiliation No. 1730770) — Science (PCM/PCB), Commerce & Humanities (60 Seats/Stream) with AI & Robotics Labs, NDA Track, and AC/Non-AC Hostels.',
      capTitle: 'S.Tech CBSE Senior Secondary School & Hostel',
      capSub: '100% Board Result Legacy • Separate Boys & Girls Hostels'
    }
  ];

  let currentSlide = 0;
  let slideInterval;

  const activateSlide = (index) => {
    const count = Math.max(slides.length, frameImgs.length);
    if (!count) return;
    currentSlide = (index + count) % count;
    slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
    frameImgs.forEach((f, i) => f.classList.toggle('active', i === currentSlide));
    thumbBtns.forEach((t, i) => t.classList.toggle('active', i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));

    if (heroTitleEl && heroDescEl && slideData[currentSlide]) {
      heroTitleEl.style.opacity = '0';
      heroDescEl.style.opacity = '0';
      setTimeout(() => {
        heroTitleEl.innerHTML = slideData[currentSlide].title;
        heroDescEl.textContent = slideData[currentSlide].desc;
        if (heroCapTitle) heroCapTitle.textContent = slideData[currentSlide].capTitle;
        if (heroCapSub) heroCapSub.textContent = slideData[currentSlide].capSub;
        heroTitleEl.style.opacity = '1';
        heroDescEl.style.opacity = '1';
      }, 200);
    }
  };

  if (slides.length > 1 || frameImgs.length > 1) {
    slideInterval = setInterval(() => activateSlide(currentSlide + 1), 5800);
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        activateSlide(idx);
        slideInterval = setInterval(() => activateSlide(currentSlide + 1), 5800);
      });
    });
    thumbBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        clearInterval(slideInterval);
        activateSlide(idx);
        slideInterval = setInterval(() => activateSlide(currentSlide + 1), 5800);
      });
    });
    if (heroPrevBtn) {
      heroPrevBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        activateSlide(currentSlide - 1);
        slideInterval = setInterval(() => activateSlide(currentSlide + 1), 5800);
      });
    }
    if (heroNextBtn) {
      heroNextBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        activateSlide(currentSlide + 1);
        slideInterval = setInterval(() => activateSlide(currentSlide + 1), 5800);
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. INTERSECTION OBSERVER FOR SMOOTH SCROLL & FOOTER REVEALS
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
  }

  /* --------------------------------------------------------------------------
     4. ANIMATED NUMERIC COUNTERS
     -------------------------------------------------------------------------- */
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-counter'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1600;
          const startTime = performance.now();

          const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            el.innerHTML = `${current}<span>${suffix}</span>`;
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              el.innerHTML = `${target}<span>${suffix}</span>`;
            }
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  }

  /* --------------------------------------------------------------------------
     5. ACADEMIC PROGRAMS TAB FILTER & QUICK COURSE FINDER
     -------------------------------------------------------------------------- */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const programCards = document.querySelectorAll('.program-card[data-category]');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      programCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.style.display = shouldShow ? 'flex' : 'none';
      });
    });
  });

  // Quick Course Finder Form Handler
  const finderForm = document.getElementById('ManipalCourseFinder');
  if (finderForm) {
    finderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const streamSelect = document.getElementById('finder-stream');
      if (streamSelect && streamSelect.value) {
        window.location.href = streamSelect.value;
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. GLOBAL SEARCH MODAL
     -------------------------------------------------------------------------- */
  const searchTriggers = document.querySelectorAll('.search-trigger-btn');
  const searchModal = document.getElementById('globalSearchModal');
  const searchClose = document.getElementById('closeSearchModal');
  const searchInput = document.getElementById('globalSearchInput');

  if (searchModal) {
    searchTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        searchModal.classList.add('active');
        setTimeout(() => searchInput && searchInput.focus(), 100);
      });
    });

    if (searchClose) {
      searchClose.addEventListener('click', () => searchModal.classList.remove('active'));
    }

    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) searchModal.classList.remove('active');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') searchModal.classList.remove('active');
    });
  }

  /* --------------------------------------------------------------------------
     7. ADMISSION ENQUIRY FORM FEEDBACK
     -------------------------------------------------------------------------- */
  const enquiryForms = document.querySelectorAll('.js-enquiry-form');
  enquiryForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Submit';
      if (submitBtn) {
        submitBtn.innerHTML = '✓ Inquiry Received! Counseling Team Will Call You';
        submitBtn.style.backgroundColor = '#10B981';
      }
      form.reset();
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.innerHTML = originalText;
          submitBtn.style.backgroundColor = '';
        }
      }, 4500);
    });
  });

  /* --------------------------------------------------------------------------
     8. ISB.BE INTERACTIVE PATHWAY ACCORDION SHOWCASE
     -------------------------------------------------------------------------- */
  const isbTabs = document.querySelectorAll('.isb-pathway-tab');
  const isbPanels = document.querySelectorAll('.isb-stage-panel');

  if (isbTabs.length && isbPanels.length) {
    isbTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        isbTabs.forEach((t) => t.classList.remove('active'));
        isbPanels.forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        if (isbPanels[idx]) {
          isbPanels[idx].classList.add('active');
        }
      });
      tab.addEventListener('mouseenter', () => {
        if (window.innerWidth > 920) {
          isbTabs.forEach((t) => t.classList.remove('active'));
          isbPanels.forEach((p) => p.classList.remove('active'));
          tab.classList.add('active');
          if (isbPanels[idx]) {
            isbPanels[idx].classList.add('active');
          }
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     9. BDCS.ORG & ISB.BE INTERACTIVE CAMPUS VIDEO REEL SWITCHER & LIGHTBOX
     -------------------------------------------------------------------------- */
  const vidSwitchBtns = document.querySelectorAll('.bdcs-vid-btn');
  const mainTourVideo = document.getElementById('stechCampusReelPlayer');
  const mainTourCaption = document.getElementById('stechCampusReelCaption');

  if (vidSwitchBtns.length && mainTourVideo) {
    vidSwitchBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-video-src');
        const cap = btn.getAttribute('data-video-title');
        vidSwitchBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (src) {
          mainTourVideo.src = src;
          mainTourVideo.play().catch(() => {});
        }
        if (mainTourCaption && cap) {
          mainTourCaption.textContent = cap;
        }
      });
    });
  }

  // Video Lightbox Modal Triggers
  const openVideoTriggers = document.querySelectorAll('[data-open-video]');
  const videoLightbox = document.getElementById('stechVideoLightbox');
  const lightboxPlayer = document.getElementById('lightboxVideoPlayer');
  const closeVideoBtn = document.getElementById('closeVideoLightbox');

  if (videoLightbox && lightboxPlayer) {
    openVideoTriggers.forEach((trig) => {
      trig.addEventListener('click', (e) => {
        e.preventDefault();
        const vSrc = trig.getAttribute('data-open-video') || 'assets/images/campus-tour.mp4';
        lightboxPlayer.src = vSrc;
        videoLightbox.classList.add('active');
        lightboxPlayer.play().catch(() => {});
      });
    });

    const closeLightbox = () => {
      videoLightbox.classList.remove('active');
      lightboxPlayer.pause();
    };

    if (closeVideoBtn) closeVideoBtn.addEventListener('click', closeLightbox);
    videoLightbox.addEventListener('click', (e) => {
      if (e.target === videoLightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && videoLightbox.classList.contains('active')) closeLightbox();
    });
  }

  /* --------------------------------------------------------------------------
     10. DALLAS ISD "EXPLORE S.TECH" CENTER CAROUSEL WITH CIRCULAR ← / → ARROWS
     -------------------------------------------------------------------------- */
  const exploreSlides = document.querySelectorAll('.dallas-explore-slide');
  const explorePrev = document.getElementById('dallasExplorePrev');
  const exploreNext = document.getElementById('dallasExploreNext');
  const exploreSideLeft = document.getElementById('dallasSideLeft');
  const exploreSideRight = document.getElementById('dallasSideRight');

  if (exploreSlides.length > 1) {
    let curExplore = 0;
    const sideInfo = [
      { img: 'assets/images/isb-early-years.jpg', tag: 'CBSE Aff. 1730770', title: 'CBSE Schooling (Nursery – XII)' },
      { img: 'assets/images/bdcs-nursing-ward.jpg', tag: 'INC • RNC • RUHS', title: 'College of Nursing (160 Seats)' },
      { img: 'assets/images/bdcs-pharmacy-research.jpg', tag: 'PCI • RSAHC 1233', title: 'Pharmacy & Paramedical Labs' },
      { img: 'assets/images/dallas-sports-nda.jpg', tag: '25-Bigha Campus', title: 'NDA Track, NCC & Sports Complex' },
      { img: 'assets/images/dallas-hostel-life.jpg', tag: 'Boys & Girls Hostel', title: 'AC / Non-AC Residential Hostels' }
    ];

    const updateExplore = (idx) => {
      const total = exploreSlides.length;
      curExplore = (idx + total) % total;
      exploreSlides.forEach((s, i) => s.classList.toggle('active', i === curExplore));

      const prevIdx = (curExplore - 1 + total) % total;
      const nextIdx = (curExplore + 1) % total;
      if (exploreSideLeft && sideInfo[prevIdx]) {
        const img = exploreSideLeft.querySelector('img');
        const span = exploreSideLeft.querySelector('span');
        const h4 = exploreSideLeft.querySelector('h4');
        if (img) img.src = sideInfo[prevIdx].img;
        if (span) span.textContent = sideInfo[prevIdx].tag;
        if (h4) h4.textContent = sideInfo[prevIdx].title;
      }
      if (exploreSideRight && sideInfo[nextIdx]) {
        const img = exploreSideRight.querySelector('img');
        const span = exploreSideRight.querySelector('span');
        const h4 = exploreSideRight.querySelector('h4');
        if (img) img.src = sideInfo[nextIdx].img;
        if (span) span.textContent = sideInfo[nextIdx].tag;
        if (h4) h4.textContent = sideInfo[nextIdx].title;
      }
    };

    if (explorePrev) explorePrev.addEventListener('click', () => updateExplore(curExplore - 1));
    if (exploreNext) exploreNext.addEventListener('click', () => updateExplore(curExplore + 1));
    if (exploreSideLeft) exploreSideLeft.addEventListener('click', () => updateExplore(curExplore - 1));
    if (exploreSideRight) exploreSideRight.addEventListener('click', () => updateExplore(curExplore + 1));
  }

  /* --------------------------------------------------------------------------
     11. COMPACT & INFORMATIVE COLLEGE CAREER SCOPE TABS
     -------------------------------------------------------------------------- */
  const scopeBtns = document.querySelectorAll('.compact-scope-btn');
  const scopePanels = document.querySelectorAll('.compact-scope-panel');
  if (scopeBtns.length && scopePanels.length) {
    scopeBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        scopeBtns.forEach((b) => b.classList.remove('active'));
        scopePanels.forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        if (scopePanels[idx]) scopePanels[idx].classList.add('active');
      });
    });
  }
});
