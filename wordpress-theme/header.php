<?php
/**
 * WordPress Header Template (Manipal-Style Navbar + Official S.Tech Logo)
 * Package: stech-bhilwara
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo( 'charset' ); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

  <!-- Top Utility Bar -->
  <div class="top-utility-bar">
    <div class="container top-utility-inner">
      <div class="utility-ticker">
        <span class="ticker-badge"><span class="live-pulse"></span> Admissions 2026–27</span>
        <span>Applications Open for CBSE School, B.Sc. Nursing, D.Pharm, Paramedical, Ayurveda &amp; Girls College</span>
      </div>
      <div class="utility-links">
        <a href="tel:+918386822849">Helpline: +91 83868 22849</a>
        <span class="utility-divider"></span>
        <a href="mailto:info@stechbhl.in">info@stechbhl.in</a>
        <span class="utility-divider"></span>
        <a href="<?php echo esc_url( home_url( '/achievements/' ) ); ?>">Achievements &amp; News</a>
        <span class="utility-divider"></span>
        <a href="<?php echo esc_url( home_url( '/services/' ) ); ?>">Child Development</a>
      </div>
    </div>
  </div>

  <!-- Sticky Header with Official S.Tech Logo -->
  <header class="site-header" id="siteHeader">
    <div class="container navbar-inner">
      <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brand-logo" aria-label="<?php bloginfo( 'name' ); ?>">
        <?php if ( has_custom_logo() ) : ?>
          <?php the_custom_logo(); ?>
        <?php else : ?>
          <img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/stech-logo.png' ); ?>" alt="S.Tech Group of Education Official Logo" />
        <?php endif; ?>
      </a>

      <nav class="primary-nav" id="primaryNav" aria-label="Main Navigation">
        <div class="nav-item"><a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="nav-link">Home</a></div>
        <div class="nav-item"><a href="<?php echo esc_url( home_url( '/about-us/' ) ); ?>" class="nav-link">About S.Tech</a></div>
        <div class="nav-item has-mega">
          <a href="<?php echo esc_url( home_url( '/course/' ) ); ?>" class="nav-link">
            Course Offered
            <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
          </a>
          <div class="mega-menu">
            <div class="mega-menu-grid">
              <div class="mega-courses-list">
                <a href="<?php echo esc_url( home_url( '/best-hostel-and-day-boarding-school/' ) ); ?>" class="mega-course-card">
                  <div class="mega-icon">01</div>
                  <div class="mega-course-info"><h4>S.Tech CBSE School</h4><p>Nursery to Class XII • Hostel &amp; NDA Foundation</p></div>
                </a>
                <a href="<?php echo esc_url( home_url( '/nursing/' ) ); ?>" class="mega-course-card">
                  <div class="mega-icon">02</div>
                  <div class="mega-course-info"><h4>College of Nursing</h4><p>B.Sc. Nursing, P.B.B.Sc., GNM &amp; M.Sc. Nursing</p></div>
                </a>
                <a href="<?php echo esc_url( home_url( '/pharmacy/' ) ); ?>" class="mega-course-card">
                  <div class="mega-icon">03</div>
                  <div class="mega-course-info"><h4>College of Pharmacy</h4><p>Diploma in Pharmacy (D.Pharm - 2 Years)</p></div>
                </a>
                <a href="<?php echo esc_url( home_url( '/paramedical/' ) ); ?>" class="mega-course-card">
                  <div class="mega-icon">04</div>
                  <div class="mega-course-info"><h4>Paramedical Sciences</h4><p>DMLT, DRT, DOTT, DCLT &amp; DECTT</p></div>
                </a>
                <a href="<?php echo esc_url( home_url( '/ayurveda/' ) ); ?>" class="mega-course-card">
                  <div class="mega-icon">05</div>
                  <div class="mega-course-info"><h4>Ayurveda Programs</h4><p>DAN&amp;P &amp; B.Sc. Ayurveda Nursing</p></div>
                </a>
                <a href="<?php echo esc_url( home_url( '/b-sc-d-ei-ed-girls-college/' ) ); ?>" class="mega-course-card">
                  <div class="mega-icon">06</div>
                  <div class="mega-course-info"><h4>B.Sc. / D.El.Ed. Girls College</h4><p>Women's Higher Education &amp; Teacher Training</p></div>
                </a>
              </div>
              <div class="mega-highlight-box">
                <div>
                  <span class="badge">Admissions 2026–27</span>
                  <h4>25-Bigha Multidisciplinary Hub</h4>
                  <p>Explore scholarships, fee structures, and direct counseling.</p>
                </div>
                <a href="<?php echo esc_url( home_url( '/admission-enquiry/' ) ); ?>" class="btn btn-primary" style="width:100%;">Apply Now</a>
              </div>
            </div>
          </div>
        </div>
        <div class="nav-item"><a href="<?php echo esc_url( home_url( '/services/' ) ); ?>" class="nav-link">Child Development</a></div>
        <div class="nav-item"><a href="<?php echo esc_url( home_url( '/achievements/' ) ); ?>" class="nav-link">Achievements</a></div>
        <div class="nav-item"><a href="<?php echo esc_url( home_url( '/blog/' ) ); ?>" class="nav-link">Blog</a></div>
        <div class="nav-item"><a href="<?php echo esc_url( home_url( '/admission-enquiry/' ) ); ?>" class="nav-link">Contact</a></div>
      </nav>

      <div class="nav-actions">
        <a href="<?php echo esc_url( home_url( '/admission-enquiry/' ) ); ?>" class="btn btn-primary">Apply Now</a>
        <button class="mobile-menu-toggle" aria-label="Toggle Menu" aria-expanded="false">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
        </button>
      </div>
    </div>
  </header>
