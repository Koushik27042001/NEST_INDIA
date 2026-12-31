(() => {
  const mount = document.getElementById('site-header');
  if (!mount) return;

  const snow = document.createElement('script');
  snow.src = new URL('snowfall.js', document.currentScript.src).href;
  document.head.append(snow);

  mount.innerHTML = `<header class="site-header">
  <div class="site-frame">
    <a href="index.html" class="site-wordmark" aria-label="NEST entry page"><img src="assets/NEST_India_Logo.svg" alt="NEST India" width="1454" height="465"></a>
    <button type="button" class="site-toggle" aria-expanded="false" aria-controls="site-navigation" aria-label="Main menu">
      <span></span><span></span><span></span>
    </button>
    <nav id="site-navigation" aria-label="Main navigation">
      <a href="home.html">Home</a>
      <a href="about.html">About</a>
      <details class="site-menu services-menu">
        <summary>Services</summary>
        <ul class="site-dropdown services-dropdown">
          <li><a href="services.html">All services</a></li>
          <li><a href="services.html#web">Web Development</a></li>
          <li><a href="services.html#business-support">Outsourcing &amp; Business Support</a></li>
          <li><a href="services.html#apps">Mobile App Development</a></li>
          <li><a href="services.html#research">Market Research — CAPI &amp; CATI</a></li>
          <li><a href="services.html#software">Custom Software Development</a></li>
          <li><a href="services.html#temp-staffing">Temp Staffing</a></li>
          <li><a href="services.html#ai">AI/ML Data Services</a></li>
          <li><a href="services.html#permanent-recruitment">Permanent Recruitment</a></li>
          <li><a href="services.html#telecom">Telecom Implementation</a></li>
          <li><a href="services.html#payroll-management">Payroll Management</a></li>
          <li>
            <details class="compliance-menu">
              <summary>Compliance</summary>
              <div class="compliance-links">
                <a href="compliance.html">Compliance overview</a>
                <a href="compliance.html#labour-law">Labour Law &amp; Minimum Wage Compliance</a>
                <a href="compliance.html#mining-factory">Mining &amp; Factory Compliance</a>
                <a href="compliance.html#staffing-solutions">Staffing &amp; Manpower Management</a>
                <a href="compliance.html#hr-compliance">HR &amp; Statutory Compliance</a>
                <a href="compliance.html#agriculture-support">Agriculture Department Support</a>
              </div>
            </details>
          </li>
        </ul>
      </details>
      <a href="products.html">Products</a>
      <details class="site-menu insights-menu">
        <summary>Insights</summary>
        <ul class="site-dropdown insights-dropdown">
          <li><a href="blog/">Blog</a></li>
          <li><a href="case-studies/">Case Studies</a></li>
          <li><a href="business-guide/">Business Guide</a></li>
          <li><a href="company-updates/">Company Updates</a></li>
          <li><a href="reviews.html">Reviews</a></li>
        </ul>
      </details>
      <a href="careers.html">Careers</a>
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
  const menus = [...navigation.querySelectorAll('.site-menu')];
  const compliance = navigation.querySelector('.compliance-menu');
  const currentPath = location.pathname.replace(/\/index\.html$/, '/');
  const matchesPage = link => link.pathname === currentPath ||
    (link.pathname.endsWith('/') && currentPath.startsWith(link.pathname));
  let pinned;
  let closeTimer;

  function markCurrentPage() {
    for (const link of navigation.querySelectorAll('a')) {
      const samePage = matchesPage(link);
      if (samePage && (link.hash === location.hash || (!link.hash && !link.closest('.services-dropdown')))) {
        link.setAttribute('aria-current', link.hash || link.pathname !== currentPath ? 'location' : 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    }
    compliance.classList.toggle('menu-current', !!compliance.querySelector('[aria-current]'));
  }
  markCurrentPage();
  window.addEventListener('hashchange', markCurrentPage);

  function closeMenus(except) {
    clearTimeout(closeTimer);
    if (pinned !== except) pinned = null;
    for (const menu of menus) {
      if (menu === except) continue;
      menu.open = false;
      menu.querySelector('.site-dropdown').scrollTop = 0;
      menu.querySelectorAll('details').forEach(child => child.open = false);
    }
  }

  function setNavigation(open) {
    toggle.setAttribute('aria-expanded', String(open));
    if (!open) closeMenus();
  }

  toggle.addEventListener('click', () => setNavigation(toggle.getAttribute('aria-expanded') !== 'true'));
  compact.addEventListener('change', () => setNavigation(false));
  compliance.addEventListener('toggle', () => {
    if (!compliance.open) return;
    const scroller = compact.matches ? navigation : compliance.closest('.site-dropdown');
    const panel = scroller.getBoundingClientRect();
    const group = compliance.getBoundingClientRect();
    // Reveal the links without scrolling the page or hiding the parent control.
    scroller.scrollTop += Math.max(0, Math.min(group.top - panel.top, group.bottom - panel.bottom + 12));
  });
  mount.addEventListener('focusout', event => {
    if (event.relatedTarget && !mount.contains(event.relatedTarget)) setNavigation(false);
  });

  for (const menu of menus) {
    const trigger = menu.querySelector('summary');
    menu.classList.toggle('menu-current', [...menu.querySelectorAll('a')].some(matchesPage));

    menu.addEventListener('pointerenter', event => {
      if (compact.matches || event.pointerType !== 'mouse') return;
      closeMenus(menu);
      menu.open = true;
    });
    menu.addEventListener('pointerleave', event => {
      if (compact.matches || event.pointerType !== 'mouse' || pinned === menu) return;
      closeTimer = setTimeout(() => {
        if (!menu.contains(document.activeElement)) closeMenus();
      }, 200);
    });
    trigger.addEventListener('click', event => {
      event.preventDefault();
      if (pinned === menu || (menu.open && event.detail === 0)) {
        closeMenus();
        return;
      }
      closeMenus(menu);
      pinned = menu;
      menu.open = true;
    });
    menu.addEventListener('focusout', event => {
      if (!compact.matches && menu.open && event.relatedTarget && !menu.contains(event.relatedTarget)) closeMenus();
    });
  }

  document.addEventListener('click', event => {
    if (!mount.contains(event.target) || event.target.closest('#site-header a')) setNavigation(false);
    else if (!event.target.closest('.site-menu')) closeMenus();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const menu = menus.find(item => item.open);
    if (compliance.open) {
      compliance.open = false;
      compliance.querySelector('summary').focus();
    } else if (menu) {
      closeMenus();
      menu.querySelector('summary').focus();
    } else if (toggle.getAttribute('aria-expanded') === 'true') {
      setNavigation(false);
      toggle.focus();
    }
  });
})();
