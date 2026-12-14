(function () {
  var headerHTML = [
    '<header class="site-header">',
    '  <div class="container">',
    '    <a href="/" class="site-logo">Den<span>sanon</span></a>',
    '    <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">',
    '      <span></span><span></span><span></span>',
    '    </button>',
    '    <nav class="site-nav" id="siteNav">',
    '      <a href="/services.html">Services</a>',
    '      <a href="/churches.html">Churches</a>',
    '      <div class="nav-dropdown" id="productsDropdown">',
    '        <button class="nav-dropdown-toggle" id="productsToggle" aria-haspopup="true" aria-expanded="false">Products <span class="nav-dropdown-arrow">&#9660;</span></button>',
    '        <div class="nav-dropdown-menu" id="productsMenu">',
    '          <a href="/d-brief.html">D-Brief</a>',
    '          <a href="/densabooks.html">DensaBooks</a>',
    '          <a href="/densadox.html">DensaDox</a>',
    '        </div>',
    '      </div>',
    '      <div class="nav-dropdown" id="gamesDropdown">',
    '        <button class="nav-dropdown-toggle" id="gamesToggle" aria-haspopup="true" aria-expanded="false">Games <span class="nav-dropdown-arrow">&#9660;</span></button>',
    '        <div class="nav-dropdown-menu" id="gamesMenu">',
    '          <a href="/table-of-war.html">Table of War</a>',
    '        </div>',
    '      </div>',
    '      <div class="nav-dropdown" id="resourcesDropdown">',
    '        <button class="nav-dropdown-toggle" id="resourcesToggle" aria-haspopup="true" aria-expanded="false">Resources <span class="nav-dropdown-arrow">&#9660;</span></button>',
    '        <div class="nav-dropdown-menu" id="resourcesMenu">',
    '          <a href="/ai-digest.html">AI Digest</a>',
    '          <a href="/robotics-digest.html">Robotics Digest</a>',
    '          <a href="/computation-digest.html">Computation Digest</a>',
    '          <a href="/gamedev-digest.html">Game Dev Digest</a>',
    '          <a href="https://toolkit.densanon.com">Toolkit</a>',
    '        </div>',
    '      </div>',
    '      <a href="/quote.html">Quote</a>',
    '      <a href="/about.html">About</a>',
    '      <a href="/#contact">Contact</a>',
    '    </nav>',
    '  </div>',
    '</header>'
  ].join('\n');

  var footerHTML = [
    '<footer class="site-footer">',
    '  <div class="container">',
    '    <div class="footer-grid">',
    '      <div class="footer-brand">',
    '        <p class="footer-logo">Den<span>sanon</span></p>',
    '        <p class="footer-copy">&copy; 2026 Densanon LLC. All rights reserved.</p>',
    '      </div>',
    '      <div class="footer-links">',
    '        <h4>Quick Links</h4>',
    '        <a href="/">Home</a>',
    '        <a href="/services.html">Services</a>',
    '        <a href="/churches.html">Churches</a>',
    '        <a href="/d-brief.html">D-Brief</a>',
    '        <a href="/densabooks.html">DensaBooks</a>',
    '        <a href="/densadox.html">DensaDox</a>',
    '        <a href="/table-of-war.html">Table of War</a>',
    '        <a href="/ai-digest.html">AI Digest</a>',
    '        <a href="/robotics-digest.html">Robotics Digest</a>',
    '        <a href="/computation-digest.html">Computation Digest</a>',
    '        <a href="/gamedev-digest.html">Game Dev Digest</a>',
    '        <a href="https://toolkit.densanon.com">Toolkit</a>',
    '        <a href="/quote.html">Quote</a>',
    '        <a href="/#contact">Contact</a>',
    '      </div>',
    '      <div class="footer-contact">',
    '        <h4>Contact</h4>',
    '        <p><a href="tel:+12086609798">(208) 660-9798</a></p>',
    '        <p><a href="mailto:admin@densanon.com">admin@densanon.com</a></p>',
    '        <p>Post Falls, Idaho</p>',
    '      </div>',
    '      <div class="footer-links">',
    '        <h4>Legal</h4>',
    '        <a href="/privacy-policy.html">Privacy Policy</a>',
    '        <a href="/terms.html">Terms of Service</a>',
    '        <a href="/about.html">About</a>',
    '      </div>',
    '    </div>',
    '  </div>',
    '</footer>'
  ].join('\n');

  // Inject header
  var headerEl = document.getElementById('site-header');
  if (headerEl) {
    headerEl.outerHTML = headerHTML;
  }

  // Inject footer
  var footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.outerHTML = footerHTML;
  }

  // Hamburger toggle
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      siteNav.classList.toggle('nav-open');
    });
  }

  // Close nav on link click (mobile)
  if (siteNav) {
    siteNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        siteNav.classList.remove('nav-open');
      });
    });
  }

  // Dropdown toggles — click for mobile; hover handled by CSS on desktop
  var dropdowns = [
    { dropdown: 'productsDropdown', toggle: 'productsToggle' },
    { dropdown: 'gamesDropdown', toggle: 'gamesToggle' },
    { dropdown: 'resourcesDropdown', toggle: 'resourcesToggle' },
  ];

  dropdowns.forEach(function (cfg) {
    var dd = document.getElementById(cfg.dropdown);
    var btn = document.getElementById(cfg.toggle);
    if (!dd || !btn) return;

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      // Close the other dropdown(s)
      dropdowns.forEach(function (other) {
        if (other.dropdown === cfg.dropdown) return;
        var otherDd = document.getElementById(other.dropdown);
        var otherBtn = document.getElementById(other.toggle);
        if (otherDd) otherDd.classList.remove('open');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      var isOpen = dd.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // Close all dropdowns when clicking outside
  document.addEventListener('click', function () {
    dropdowns.forEach(function (cfg) {
      var dd = document.getElementById(cfg.dropdown);
      var btn = document.getElementById(cfg.toggle);
      if (dd) dd.classList.remove('open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  });

  // Active nav link highlighting
  var pathname = window.location.pathname;
  if (pathname === '/index.html') pathname = '/';

  document.querySelectorAll('.site-nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (!href || href.indexOf('#') !== -1) return;
    var linkPath = href;
    try {
      linkPath = new URL(href, window.location.origin).pathname;
    } catch (e) {}
    if (linkPath === pathname) {
      a.classList.add('active');
      // Also highlight the parent dropdown toggle when a sub-link is active
      var dropdown = a.closest('.nav-dropdown');
      if (dropdown) {
        var toggle = dropdown.querySelector('.nav-dropdown-toggle');
        if (toggle) toggle.classList.add('active');
      }
    }
  });
})();
