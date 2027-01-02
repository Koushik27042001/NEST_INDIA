(() => {
  const mount = document.getElementById('site-header');
  if (!mount) return;

  // Set to true to restore the waving greeting and fireworks above the logo.
  const showNewYearLogo = false;
  const showNewYearPopup = false;

  const snow = document.createElement('script');
  snow.src = new URL('snowfall.js?v=3', document.currentScript.src).href;
  document.head.append(snow);

  // Welcome direct arrivals and reloads without interrupting internal navigation.
  const visitType = performance.getEntriesByType('navigation')[0]?.type;
  const internal = document.referrer && new URL(document.referrer).origin === location.origin;
  if (showNewYearPopup && (visitType === 'reload' || (visitType !== 'back_forward' && !internal))) {
    const greeting = document.createElement('dialog');
    greeting.id = 'nest-new-year';
    greeting.setAttribute('aria-labelledby', 'ny-title');
    greeting.setAttribute('aria-describedby', 'ny-wish');
    greeting.innerHTML = `
      <button class="ny-close" type="button" aria-label="Close New Year greeting">
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19"/>
        </svg>
      </button>
      <div class="ny-art" aria-hidden="true"><i></i><i></i><i></i></div>
      <p class="ny-from">With warm wishes from NEST India</p>
      <h2 id="ny-title">Happy New Year <span>2027</span></h2>
      <div class="ny-star" aria-hidden="true">✦</div>
      <blockquote id="ny-wish">“May the ideas we share today become the milestones we celebrate together tomorrow.”</blockquote>
      <button class="ny-continue" type="button" autofocus>Continue to NEST India</button>`;
    document.body.append(greeting);
    greeting.addEventListener('click', event => {
      if (event.target.closest('button')) return greeting.close();
      if (event.target !== greeting) return;
      const bounds = greeting.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) greeting.close();
    });
    greeting.addEventListener('close', () => greeting.remove(), { once: true });
    window.addEventListener('pagehide', () => greeting.close(), { once: true });
    greeting.showModal();
  }

  mount.innerHTML = `<header class="site-header">
  <div class="site-frame">
    <a href="index.html" class="site-wordmark" aria-label="NEST entry page">
      ${showNewYearLogo ? '<span class="brand-wish" aria-hidden="true">Happy New Year</span>' : ''}
      <img src="assets/NEST_India_Logo.svg" alt="NEST India" width="1454" height="465">
      ${showNewYearLogo ? `<svg class="brand-fireworks" viewBox="0 0 180 94" preserveAspectRatio="none" aria-hidden="true"
           fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6">
        ${[0, 180].map(x => `<g transform="translate(${x} 16)">
          <path class="brand-trail" d="M0 72 Q-9 30 0 0" pathLength="100"/>
          <g class="brand-burst">
            <path d="M0 -3V-15 M0 3V15 M-3 0H-15 M3 0H15 M2 -2L10 -10 M-2 2L-10 10 M2 2L10 10 M-2 -2L-10 -10"/>
            <path transform="rotate(22.5)" stroke-width="1.2" d="M0 -6V-10 M0 6V10 M-6 0H-10 M6 0H10 M4 -4L7 -7 M-4 4L-7 7 M4 4L7 7 M-4 -4L-7 -7"/>
          </g>
        </g>`).join('')}
      </svg>` : ''}
    </a>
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

  const wish = mount.querySelector('.brand-wish');
  wish?.replaceChildren(...Array.from(wish.textContent, (character, index) => {
    const letter = document.createElement('span');
    letter.textContent = character;
    letter.style.setProperty('--phase', -index * .19 + 's');
    return letter;
  }));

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
