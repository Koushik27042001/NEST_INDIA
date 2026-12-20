(() => {
  const mount = document.getElementById('site-header');
  if (!mount) return;

  mount.innerHTML = `<header class="site-header">
  <div class="site-frame">
    <a href="index.html" class="site-wordmark" aria-label="NEST entry page"><img src="assets/NEST_India_Logo.svg" alt="NEST India" width="1454" height="465"></a>
    <button type="button" class="site-toggle" aria-expanded="false" aria-controls="site-navigation" aria-label="Main menu">
      <span></span><span></span><span></span>
    </button>
    <nav id="site-navigation" aria-label="Main navigation">
      <a href="home.html">Home</a>
      <a href="about.html">About</a>
      <details class="services-menu">
        <summary>Services</summary>
        <ul class="services-dropdown">
          <li><a href="services.html">All services</a></li>
          <li><a href="services.html#business-support">Outsourcing &amp; Business Support</a></li>
          <li><a href="services.html#web">Web Development</a></li>
          <li><a href="services.html#apps">Mobile App Development</a></li>
          <li><a href="services.html#software">Custom Software Development</a></li>
          <li><a href="services.html#ai">AI/ML Data Services</a></li>
          <li><a href="services.html#telecom">Telecom Implementation</a></li>
          <li><a href="services.html#research">Market Research — CAPI &amp; CATI</a></li>
          <li><a href="services.html#temp-staffing">Temp Staffing</a></li>
          <li><a href="services.html#permanent-recruitment">Permanent Recruitment</a></li>
          <li><a href="services.html#payroll-management">Payroll Management</a></li>
          <li>
            <details class="compliance-menu">
              <summary>Compliance</summary>
              <a href="compliance.html">Compliance overview</a>
              <a href="compliance.html#labour-law">Labour Law &amp; Minimum Wage Compliance</a>
              <a href="compliance.html#mining-factory">Mining &amp; Factory Compliance</a>
              <a href="compliance.html#staffing-solutions">Staffing &amp; Manpower Management</a>
              <a href="compliance.html#hr-compliance">HR &amp; Statutory Compliance</a>
            </details>
          </li>
        </ul>
      </details>
      <a href="careers.html">Careers</a>
      <a href="reviews.html">Reviews</a>
      <a href="contact.html">Contact</a>
    </nav>
    <a class="site-connect" href="contact.html#enquiry">Let’s Connect
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>
    </a>
  </div>
</header>`;

  const navigation = mount.querySelector('nav');
  const toggle = mount.querySelector('.site-toggle');
  const compact = matchMedia('(max-width: 1000px)');
  const menu = navigation.querySelector('.services-menu');
  const trigger = menu.querySelector('summary');
  const currentPage = location.pathname.split('/').pop();
  const currentLink = [...navigation.querySelectorAll('a')].find(link => link.getAttribute('href') === currentPage);
  currentLink?.setAttribute('aria-current', 'page');
  menu.classList.toggle('services-current', ['services.html', 'compliance.html'].includes(currentPage));

  let closeTimer;
  let pinned = false;

  function closeMenu() {
    clearTimeout(closeTimer);
    pinned = false;
    menu.open = false;
    menu.querySelector('.compliance-menu').open = false;
  }

  function setNavigation(open) {
    toggle.setAttribute('aria-expanded', String(open));
    if (!open) closeMenu();
  }

  toggle.addEventListener('click', () => setNavigation(toggle.getAttribute('aria-expanded') !== 'true'));
  compact.addEventListener('change', () => setNavigation(false));
  mount.addEventListener('focusout', event => {
    if (event.relatedTarget && !mount.contains(event.relatedTarget)) setNavigation(false);
  });

  menu.addEventListener('pointerenter', event => {
    if (compact.matches || event.pointerType !== 'mouse') return;
    clearTimeout(closeTimer);
    menu.open = true;
  });

  menu.addEventListener('pointerleave', event => {
    if (compact.matches || event.pointerType !== 'mouse' || pinned) return;
    closeTimer = setTimeout(() => {
      if (!menu.contains(document.activeElement)) closeMenu();
    }, 200);
  });

  trigger.addEventListener('click', event => {
    event.preventDefault();
    if (pinned || (menu.open && event.detail === 0)) {
      closeMenu();
      return;
    }
    clearTimeout(closeTimer);
    pinned = true;
    menu.open = true;
  });

  menu.addEventListener('focusout', event => {
    if (!menu.contains(event.relatedTarget) && !menu.matches(':hover')) closeMenu();
  });

  document.addEventListener('click', event => {
    if (!mount.contains(event.target) || event.target.closest('#site-header a')) setNavigation(false);
    if (menu.open && (!menu.contains(event.target) || event.target.closest('.services-dropdown a'))) {
      closeMenu();
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (menu.open) {
      closeMenu();
      trigger.focus();
    } else if (toggle.getAttribute('aria-expanded') === 'true') {
      setNavigation(false);
      toggle.focus();
    }
  });
})();
