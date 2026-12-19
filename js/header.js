(() => {
  const mount = document.getElementById('site-header');
  if (!mount) return;

  mount.innerHTML = `<header class="site-header">
  <div class="site-frame">
    <a href="index.html" class="site-wordmark" aria-label="NEST entry page"><img src="assets/NEST_India_Logo.svg" alt="NEST India" width="1454" height="465"></a>
    <nav aria-label="Main navigation">
      <a href="home.html">Home</a>
      <a href="about.html">About</a>
      <details class="services-menu">
        <summary>Services</summary>
        <ul class="services-dropdown">
          <li><a href="services.html">All services</a></li>
          <li><a href="services.html#web">Web Development</a></li>
          <li><a href="services.html#apps">Mobile App Development</a></li>
          <li><a href="services.html#software">Custom Software Development</a></li>
          <li><a href="services.html#ai">AI/ML Data Services</a></li>
          <li><a href="services.html#telecom">Telecom Implementation</a></li>
          <li><a href="services.html#research">Market Research — CAPI &amp; CATI</a></li>
          <li><a href="services.html#temp-staffing">Temp Staffing</a></li>
          <li><a href="services.html#permanent-recruitment">Permanent Recruitment</a></li>
          <li><a href="services.html#payroll-management">Payroll Management</a></li>
        </ul>
      </details>
      <a href="careers.html">Careers</a>
      <a href="reviews.html">Reviews</a>
      <a href="contact.html">Contact</a>
      <a class="site-connect" href="contact.html#enquiry">Let’s Connect</a>
    </nav>
  </div>
</header>`;

  const navigation = mount.querySelector('nav');
  const menu = navigation.querySelector('.services-menu');
  const trigger = menu.querySelector('summary');
  const currentPage = location.pathname.split('/').pop();
  const currentLink = [...navigation.querySelectorAll('a')].find(link => link.getAttribute('href') === currentPage);
  currentLink?.setAttribute('aria-current', 'page');
  menu.classList.toggle('services-current', currentPage === 'services.html');

  let closeTimer;
  let pinned = false;

  function closeMenu() {
    clearTimeout(closeTimer);
    pinned = false;
    menu.open = false;
  }

  menu.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(closeTimer);
    menu.open = true;
  });

  menu.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse' || pinned) return;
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
    if (menu.open && (!menu.contains(event.target) || event.target.closest('.services-dropdown a'))) {
      closeMenu();
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    closeMenu();
    trigger.focus();
  });
})();
