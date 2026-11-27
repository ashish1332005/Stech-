<?php
/**
 * WordPress Footer Template (Manipal-Style Animated Footer + Official S.Tech Logo)
 * Package: stech-bhilwara
 */
?>
  <footer class="site-footer">
    <div class="footer-cta-banner" data-reveal="up">
      <div class="container footer-cta-inner">
        <div class="footer-cta-text">
          <h3>Ready to Begin Your Journey at S.Tech Group, Bhilwara?</h3>
          <p>Speak with our admissions counselors or schedule a guided tour of our 25-Bigha campus today.</p>
        </div>
        <div style="display:flex; gap:1rem; flex-wrap:wrap;">
          <a href="<?php echo esc_url( home_url( '/admission-enquiry/' ) ); ?>" class="btn btn-secondary">Apply Online 2026–27</a>
          <a href="https://wa.me/918386822849" target="_blank" rel="noopener" class="btn btn-outline-white">WhatsApp Counseling</a>
        </div>
      </div>
    </div>

    <div class="footer-main">
      <div class="container footer-grid">
        <div class="footer-brand" data-reveal="up" data-delay="100">
          <a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="display:inline-block; background:#FFFFFF; padding:0.55rem 0.9rem; border-radius:10px;">
            <img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/stech-logo.png' ); ?>" alt="S.Tech Group of Education Official Logo" style="height:48px; width:auto;" />
          </a>
          <p>S.Tech Group of Education, Bhilwara (Estd. 1998) — 25-Bigha multidisciplinary educational campus offering CBSE Schooling, Nursing, Pharmacy, Paramedical, Ayurveda, and Women's Higher Education.</p>
        </div>

        <div class="footer-col" data-reveal="up" data-delay="200">
          <h4>Our Institutions</h4>
          <ul class="footer-links">
            <li><a href="<?php echo esc_url( home_url( '/best-hostel-and-day-boarding-school/' ) ); ?>">S.Tech CBSE School &amp; Hostel</a></li>
            <li><a href="<?php echo esc_url( home_url( '/nursing/' ) ); ?>">S.Tech College of Nursing</a></li>
            <li><a href="<?php echo esc_url( home_url( '/pharmacy/' ) ); ?>">S.Tech College of Pharmacy</a></li>
            <li><a href="<?php echo esc_url( home_url( '/paramedical/' ) ); ?>">Paramedical Sciences</a></li>
            <li><a href="<?php echo esc_url( home_url( '/ayurveda/' ) ); ?>">School of Ayurveda</a></li>
            <li><a href="<?php echo esc_url( home_url( '/b-sc-d-ei-ed-girls-college/' ) ); ?>">B.Sc. / D.El.Ed. Girls College</a></li>
          </ul>
        </div>

        <div class="footer-col" data-reveal="up" data-delay="300">
          <h4>Quick Links</h4>
          <ul class="footer-links">
            <li><a href="<?php echo esc_url( home_url( '/about-us/' ) ); ?>">About S.Tech Group</a></li>
            <li><a href="<?php echo esc_url( home_url( '/course/' ) ); ?>">Course Offered</a></li>
            <li><a href="<?php echo esc_url( home_url( '/services/' ) ); ?>">Child Development</a></li>
            <li><a href="<?php echo esc_url( home_url( '/achievements/' ) ); ?>">Achievements &amp; News</a></li>
            <li><a href="<?php echo esc_url( home_url( '/blog/' ) ); ?>">Blog</a></li>
            <li><a href="<?php echo esc_url( home_url( '/admission-enquiry/' ) ); ?>">Admission Enquiry</a></li>
          </ul>
        </div>

        <div class="footer-col" data-reveal="up" data-delay="400">
          <h4>Campus Contact</h4>
          <div class="footer-contact-list">
            <div class="footer-contact-item"><span>📍</span><div>NH Service Road, Suras Chauraha (Pansal), Bhilwara, Rajasthan – 311802</div></div>
            <div class="footer-contact-item"><span>📞</span><div><a href="tel:+918386822849">+91 83868 22849</a> / <a href="tel:+916378087099">+91 63780 87099</a></div></div>
            <div class="footer-contact-item"><span>✉️</span><div><a href="mailto:info@stechbhl.in">info@stechbhl.in</a></div></div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <span>© 1998–<?php echo esc_html( date( 'Y' ) ); ?> S.Tech Group of Education, Bhilwara (stechbhl.in). All Rights Reserved.</span>
        <span>Affiliated with CBSE • RUHS Jaipur • INC • PCI • RSAHC • RANC • MDSU • NCTE</span>
      </div>
    </div>
  </footer>

  <button class="back-to-top" aria-label="Back to top">↑</button>
  <?php wp_footer(); ?>
</body>
</html>
