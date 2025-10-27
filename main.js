document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');

  if (!btn || !nav) {
    return;
  }

  function closeMenu() {
    nav.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu(event) {
    nav.classList.toggle('is-open');

    console.warn(nav);

    var isOpen = nav.classList.contains('is-open');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  btn.addEventListener('click', toggleMenu);

  btn.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
      event.preventDefault();
      toggleMenu(event);
    }
  });

  nav.addEventListener('click', function (event) {
    var link = event.target.closest('a'); 
    if (link) {
      closeMenu();
    }
  });

  document.addEventListener('click', function (event) {
    var clickedInsideNav = nav.contains(event.target);
    var clickedButton = btn.contains(event.target);

    if (!clickedInsideNav && !clickedButton) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  var mediaQuery = window.matchMedia('(min-width: 768px)');

  function handleScreenChange(e) {
    if (e.matches) {
      closeMenu();
    }
  }

  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', handleScreenChange);
  } else if (mediaQuery.addListener) {
    mediaQuery.addListener(handleScreenChange);
  }
});
