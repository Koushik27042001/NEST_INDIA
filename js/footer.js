(() => {
  const mount = document.getElementById('site-footer');
  if (!mount) return;

  mount.innerHTML = `<footer class="site-footer">
    <div class="site-frame site-footer-grid">
      <div>
        <a href="index.html" class="site-wordmark" aria-label="NEST entry page">
          <img src="assets/NEST_India_Logo.svg" alt="NEST India" width="1454" height="465">
        </a>
        <p>North Eastern Services for Technology</p>
        <p>Outsourcing, staffing and technology services for businesses across India.</p>
      </div>
      <nav aria-label="Explore NEST">
        <h2>Explore NEST</h2>
        <a href="home.html">Home</a>
        <a href="about.html">About Us</a>
        <a href="services.html">Our Services</a>
        <a href="careers.html">Careers</a>
        <a href="reviews.html">Employee Reviews</a>
        <a href="contact.html">Contact Us</a>
        <a href="contact.html#enquiry">Partnerships &amp; Collaboration</a>
      </nav>
      <nav aria-label="Our Capabilities">
        <h2>Our Capabilities</h2>
        <a href="services.html#business-support">Outsourcing &amp; Business Support</a>
        <a href="services.html#workforce">Staffing &amp; Payroll</a>
        <a href="services.html#web">Web Development</a>
        <a href="services.html#apps">Mobile App Development</a>
        <a href="services.html#software">Custom Software Development</a>
        <a href="services.html#ai">AI/ML Data Services</a>
        <a href="services.html#telecom">Telecom Implementation</a>
        <a href="services.html#research">Market Research — CAPI &amp; CATI</a>
      </nav>
      <div>
        <h2>Contact NEST India</h2>
        <address class="footer-contact">
          <a href="tel:+919007009361">+91 90070 09361</a>
          <a href="tel:+919007009341">+91 90070 09341</a>
          <a href="mailto:business@nestindia.net">business@nestindia.net</a>
          <p>MRAJ Premier Building, 4th Floor<br>EN 37, Salt Lake Sector 5<br>Kolkata 700091, India</p>
          <a class="site-connect" href="contact.html#enquiry">Business Enquiries →</a>
        </address>
      </div>
      <div class="site-footer-legal">
        <p>&copy; 2026 North Eastern Services for Technology (NEST). All rights reserved.</p>
        <p>Connecting Technology. Empowering Businesses.</p>
        <a href="privacy.html">Privacy Notice</a>
      </div>
    </div>
  </footer>`;
})();
