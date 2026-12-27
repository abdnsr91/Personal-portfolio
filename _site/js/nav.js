(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  var openLabel = toggle.dataset.openLabel || 'Open menu';
  var closeLabel = toggle.dataset.closeLabel || 'Close menu';

  function closeMenu() {
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', openLabel);
  }

  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? closeLabel : openLabel);
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
})();

(function () {
  var buttons = document.querySelectorAll('.project-filter-button');
  var panels = document.querySelectorAll('[data-project-section-panel]');
  if (!buttons.length || !panels.length) return;

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var section = button.dataset.projectSection;

      buttons.forEach(function (item) {
        item.classList.toggle('is-active', item === button);
      });

      panels.forEach(function (panel) {
        panel.hidden = section !== 'all' && panel.dataset.projectSectionPanel !== section;
      });
    });
  });
})();