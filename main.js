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
        input.setAttribute('aria-describedby', errorEl.id);
        if (msg) {
          fieldWrap.classList.add('invalid');
          input.setAttribute('aria-invalid', 'true');
          errorEl.textContent = msg;
          valid = false;
        } else {
          fieldWrap.classList.remove('invalid');
          input.removeAttribute('aria-invalid');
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

      var firstName = name.value.trim().split(' ')[0];

      // Honeypot: real visitors never see this field. Pretend success and send nothing.
      var trap = document.getElementById('website');
      if (trap && trap.value) {
        status.textContent = 'Thank you, ' + firstName + '! Your message has been received.';
        status.className = 'form-status success';
        form.reset();
        return;
      }

      var endpoint = (form.getAttribute('data-endpoint') || '').trim();
      var waNumber = (form.getAttribute('data-whatsapp') || '').replace(/\D/g, '').replace(/^0+/, '');
      var details = {
        name: name.value.trim(),
        email: email.value.trim(),
        message: message.value.trim()
      };
      var waUrl = waNumber
        ? 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(
            'Enquiry from the Arivagam School of Nursing website\n' +
            'Name: ' + details.name + '\n' +
            'Email: ' + details.email + '\n' +
            'Message: ' + details.message
          )
        : '';

      function addWhatsAppLink(label) {
        if (!waUrl) return;
        var a = document.createElement('a');
        a.href = waUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = label;
        a.style.textDecoration = 'underline';
        status.appendChild(document.createTextNode(' '));
        status.appendChild(a);
      }

      // Option 1: a form endpoint is configured (data-endpoint on the form) -> send it there.
      if (endpoint) {
        var submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        status.textContent = 'Sending your message...';
        status.className = 'form-status';
        var controller = new AbortController();
        var timer = setTimeout(function () { controller.abort(); }, 10000);
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(details),
          signal: controller.signal
        }).then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          status.textContent = 'Thank you, ' + firstName + '! Your message has been received.';
          status.className = 'form-status success';
          form.reset();
        }).catch(function () {
          status.textContent = 'We could not send your message. Please try again, or send it on WhatsApp.';
          status.className = 'form-status error';
          addWhatsAppLink('Open WhatsApp');
        }).then(function () {
          clearTimeout(timer);
          submitBtn.disabled = false;
        });
        return;
      }

      // Option 2 (default): no endpoint yet -> hand the message to WhatsApp so it is really delivered.
      if (waUrl) {
        status.textContent = 'Opening WhatsApp with your message. Press Send there to deliver it.';
        status.className = 'form-status success';
        addWhatsAppLink('Open WhatsApp');
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      status.textContent = 'This form is not connected yet. Please call or email us instead.';
      status.className = 'form-status error';
    });
  }
})();
