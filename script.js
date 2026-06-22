// ==========================================================================
// STAYSTRONG — shared interactivity
// ==========================================================================

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.querySelector('.nav__toggle');
  var navLinks = document.querySelector('.nav__links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('is-open');
      var isOpen = navLinks.classList.contains('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.textContent = isOpen ? '✕' : '☰';
    });
    // close menu when a link is tapped (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.textContent = '☰';
      });
    });
  }

  /* ---------- Back to top ---------- */
  var totop = document.querySelector('.totop');
  if (totop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 480) {
        totop.classList.add('is-visible');
      } else {
        totop.classList.remove('is-visible');
      }
    });
    totop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- FAQ accordion ---------- */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');

      // close all others (single-open accordion)
      faqItems.forEach(function (other) {
        other.classList.remove('is-open');
        other.querySelector('.faq-a').style.maxHeight = null;
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        a.style.maxHeight = a.scrollHeight + 'px';
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Contact form validation (front-end only) ---------- */
  var contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      var fields = [
        { id: 'cf-name', check: function (v) { return v.trim().length > 0; } },
        { id: 'cf-email', check: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); } },
        { id: 'cf-message', check: function (v) { return v.trim().length > 0; } }
      ];

      fields.forEach(function (f) {
        var input = document.getElementById(f.id);
        var group = input.closest('.form-group');
        if (!f.check(input.value)) {
          group.classList.add('has-error');
          valid = false;
        } else {
          group.classList.remove('has-error');
        }
      });

      var successMsg = document.querySelector('.form-success');
      if (valid) {
        successMsg.classList.add('is-visible');
        successMsg.textContent = "Thanks — your message is in. We'll get back to you within one business day.";
        contactForm.reset();
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        successMsg.classList.remove('is-visible');
      }
    });

    // clear error state as the person types
    contactForm.querySelectorAll('.form-control').forEach(function (input) {
      input.addEventListener('input', function () {
        input.closest('.form-group').classList.remove('has-error');
      });
    });
  }

});
