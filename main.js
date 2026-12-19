(function () {
  'use strict';

  // Mobile nav toggle
  var toggle = document.getElementById('menuToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  // Navbar shadow on scroll
  var navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 6);
    }, { passive: true });
  }

  /* ============================================================
     CONTACT FORM — client-side validation, no server required.
     Shows inline errors and a success/error status message.
     ============================================================ */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('name');
      var email = document.getElementById('email');
      var message = document.getElementById('message');
      var status = document.getElementById('formStatus');
      var valid = true;

      function setError(fieldWrap, input, errorEl, msg) {
        if (msg) {
          fieldWrap.classList.add('invalid');
          errorEl.textContent = msg;
          valid = false;
        } else {
          fieldWrap.classList.remove('invalid');
          errorEl.textContent = '';
        }
      }

      setError(
        document.getElementById('fieldName'), name, document.getElementById('nameError'),
        name.value.trim().length < 2 ? 'Please enter your full name.' : ''
      );

      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setError(
        document.getElementById('fieldEmail'), email, document.getElementById('emailError'),
        !emailPattern.test(email.value.trim()) ? 'Please enter a valid email address.' : ''
      );

      setError(
        document.getElementById('fieldMessage'), message, document.getElementById('messageError'),
        message.value.trim().length < 10 ? 'Message should be at least 10 characters.' : ''
      );

      if (!valid) {
        status.textContent = 'Please fix the highlighted fields.';
        status.className = 'form-status error';
        return;
      }

      // No backend in this static build — simulate a successful send.
      status.textContent = 'Thank you, ' + name.value.trim().split(' ')[0] + '! Your message has been received.';
      status.className = 'form-status success';
      form.reset();
    });
  }
})();
