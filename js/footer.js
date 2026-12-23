(() => {
  const mount = document.getElementById('site-footer');
  if (!mount) return;

  mount.innerHTML = `<footer class="site-footer">
    <div class="site-frame">
      <address class="footer-contact" aria-label="Contact NEST India">
        <div>
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3H4a2 2 0 0 0-2 2c0 9 8 17 17 17a2 2 0 0 0 2-2v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5Z"/></svg>
          <div><strong>Call us</strong>
            <a href="tel:+919007009361">+91 90070 09361</a>
            <a href="tel:+919007009341">+91 90070 09341</a>
          </div>
        </div>
        <div>
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h18v14H3z M3 6l9 7 9-7"/></svg>
          <div><strong>Email us</strong>
            <a href="mailto:business@nestindia.net">business@nestindia.net</a>
          </div>
        </div>
        <div>
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0"/></svg>
          <div><strong>Kolkata office</strong>
            MRAJ Premier Building, 4th Floor<br>EN 37, Salt Lake Sector 5, Kolkata 700091, India
          </div>
        </div>
      </address>
      <div class="site-footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="site-wordmark" aria-label="NEST entry page">
          <img src="assets/NEST_India_Logo.svg" alt="NEST India" width="1454" height="465">
        </a>
          <p>NEST INDIA provides Data Management, Digital Support, Labour Law &amp; Industrial Compliance, Staffing &amp; Recruitment, HR Outsourcing, BPO Services, CATI Surveys, Data Collection, Customer Support and Document Processing solutions.</p>
          <a class="site-connect" href="contact.html#enquiry">Business Enquiries <span class="button-arrow" aria-hidden="true">&nearr;</span></a>
        </div>
        <nav aria-label="Explore NEST">
          <h2>Explore NEST</h2>
          <a href="home.html">Home</a>
          <a href="about.html">About Us</a>
          <a href="services.html">Our Services</a>
          <a href="blog/">Blog</a>
          <a href="case-studies/">Case Studies</a>
          <a href="business-guide/">Business Guide</a>
          <a href="company-updates/">Company Updates</a>
          <a href="careers.html">Careers</a>
          <a href="reviews.html">Employee Reviews</a>
          <a href="contact.html">Contact Us</a>
          <a href="contact.html#enquiry">Partnerships &amp; Collaboration</a>
        </nav>
        <nav aria-label="Our Capabilities">
          <h2>Our Capabilities</h2>
          <a href="services.html#business-support">Outsourcing &amp; Business Support</a>
          <a href="compliance.html">Compliance</a>
          <a href="services.html#workforce">Staffing &amp; Payroll</a>
          <a href="services.html#web">Web Development</a>
          <a href="services.html#apps">Mobile App Development</a>
          <a href="services.html#software">Custom Software Development</a>
          <a href="services.html#ai">AI/ML Data Services</a>
          <a href="services.html#telecom">Telecom Implementation</a>
          <a href="services.html#research">Market Research — CAPI &amp; CATI</a>
        </nav>
      </div>
      <div class="site-footer-legal">
        <p>&copy; 2026 North Eastern Services for Technology (NEST). All rights reserved.</p>
        <a href="privacy.html">Privacy Notice</a>
        <a href="#top">Back to top <span aria-hidden="true">&uarr;</span></a>
      </div>
    </div>
  </footer>`;
})();
