/* StrandIO landing page — nav behavior, scroll reveal, contact form. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky nav background after 100px ---------- */
  var nav = document.querySelector('[data-nav]');
  if (nav) {
    var setStuck = function () {
      nav.classList.toggle('is-stuck', window.scrollY > 100);
    };
    setStuck();
    window.addEventListener('scroll', setStuck, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('[data-nav-toggle]');
  var panel = document.getElementById('nav-mobile');
  if (toggle && panel) {
    var setMenu = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      panel.hidden = !open;
    };

    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close after picking a link, and on Escape.
    panel.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    // Desktop breakpoint takes over; drop the panel so it can't linger open.
    window.matchMedia('(min-width: 769px)').addEventListener('change', function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* ---------- Scroll reveal (once per element) ---------- */
  var revealables = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    // Show everything in its final state immediately.
    document.documentElement.classList.remove('js');
  } else {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });

    revealables.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contact-form');
  if (!form) return;

  var successEl = document.getElementById('form-success');
  var formError = document.getElementById('form-error');
  var submitBtn = form.querySelector('[data-submit]');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var MESSAGES = {
    name: 'Please enter your name.',
    email: 'Please enter a valid email address.',
    company: 'Please enter your company.',
    message: 'Please tell us a little about your setup.'
  };

  function errorNode(field) { return document.getElementById('e-' + field.id.replace(/^f-/, '')); }

  function showFieldError(field, message) {
    var node = errorNode(field);
    field.setAttribute('aria-invalid', 'true');
    if (node) { node.textContent = message; node.hidden = false; }
  }

  function clearFieldError(field) {
    var node = errorNode(field);
    field.removeAttribute('aria-invalid');
    if (node) { node.textContent = ''; node.hidden = true; }
  }

  function validate() {
    var firstInvalid = null;
    ['f-name', 'f-email', 'f-company', 'f-message'].forEach(function (id) {
      var field = document.getElementById(id);
      var key = id.replace(/^f-/, '');
      var value = field.value.trim();
      var ok = key === 'email' ? EMAIL_RE.test(value) : value.length > 0;

      if (ok) {
        clearFieldError(field);
      } else {
        showFieldError(field, MESSAGES[key]);
        if (!firstInvalid) firstInvalid = field;
      }
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  // Clear a field's error as soon as the user fixes it.
  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid') === 'true') clearFieldError(e.target);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    formError.hidden = true;

    if (!validate()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        form.hidden = true;
        successEl.hidden = false;
        successEl.focus();
      })
      .catch(function () {
        formError.textContent = 'Something went wrong sending that. Email us at deep@strandio.io and we’ll pick it up.';
        formError.hidden = false;
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send';
      });
  });
})();
