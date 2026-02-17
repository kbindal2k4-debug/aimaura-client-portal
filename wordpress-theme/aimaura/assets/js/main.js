/**
 * AimAura Marketing - WordPress Theme JavaScript
 * Handles: navbar scroll, mobile menu, scroll animations, count-up, FAQ, contact form
 */

(function () {
  'use strict';

  /* ─── Navbar scroll effect ─── */
  const navbar = document.getElementById('navbar');
  function handleNavScroll() {
    if (!navbar) return;
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ─── Mobile menu toggle ─── */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  let menuOpen = false;

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', function () {
      menuOpen = !menuOpen;
      mobileMenu.classList.toggle('open', menuOpen);
      mobileToggle.setAttribute('aria-expanded', String(menuOpen));
      mobileToggle.setAttribute('aria-label', menuOpen ? 'Close menu' : 'Open menu');
      // Swap icon
      if (menuOpen) {
        mobileToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
      } else {
        mobileToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
      }
    });

    // Close on link click
    mobileMenu.querySelectorAll('.mobile-link').forEach(function (link) {
      link.addEventListener('click', function () {
        menuOpen = false;
        mobileMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.setAttribute('aria-label', 'Open menu');
        mobileToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
      });
    });
  }

  /* ─── Scroll reveal animations ─── */
  const revealSelectors = [
    '.scroll-reveal',
    '.scroll-reveal-left',
    '.scroll-reveal-right',
    '.scroll-reveal-scale',
  ];

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealSelectors.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      revealObserver.observe(el);
    });
  });

  /* ─── Count-up animation for stats ─── */
  function animateCountUp(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    let startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
      const current = Math.floor(eased * target);
      el.textContent = prefix + current.toLocaleString() + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  const statValues = document.querySelectorAll('.stat-value[data-count]');
  const statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCountUp(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  statValues.forEach(function (el) {
    statsObserver.observe(el);
  });

  /* ─── FAQ accordion ─── */
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ─── Contact form (AJAX via WordPress) ─── */
  const form = document.getElementById('contact-form');
  const successEl = document.getElementById('contact-success');
  const errorEl = document.getElementById('form-error');
  const submitBtn = document.getElementById('form-submit-btn');
  const submitText = document.getElementById('submit-text');
  const submitArrow = document.getElementById('submit-arrow');
  const submitSpinner = document.getElementById('submit-spinner');
  const sendAnotherBtn = document.getElementById('send-another');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Hide error
      errorEl.style.display = 'none';

      // Get values
      const name = form.querySelector('[name="name"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const product = form.querySelector('[name="product"]').value.trim();
      const message = form.querySelector('[name="message"]').value.trim();

      if (!name || !email || !message) {
        errorEl.textContent = 'Name, email, and message are required.';
        errorEl.style.display = 'block';
        return;
      }

      // Show loading
      submitBtn.disabled = true;
      submitText.textContent = 'Sending...';
      submitArrow.style.display = 'none';
      submitSpinner.style.display = 'inline-block';

      // Build form data
      var formData = new FormData();
      formData.append('action', 'aimaura_contact');
      formData.append('nonce', (typeof aimaura_ajax !== 'undefined') ? aimaura_ajax.nonce : '');
      formData.append('name', name);
      formData.append('email', email);
      formData.append('product', product);
      formData.append('message', message);

      var ajaxUrl = (typeof aimaura_ajax !== 'undefined') ? aimaura_ajax.ajax_url : '';

      fetch(ajaxUrl, {
        method: 'POST',
        body: formData,
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data.success) {
            form.style.display = 'none';
            successEl.style.display = 'flex';
            form.reset();
          } else {
            errorEl.textContent = (data.data && data.data.message) || 'Something went wrong. Please try again.';
            errorEl.style.display = 'block';
          }
        })
        .catch(function () {
          errorEl.textContent = 'Network error. Please try again or email us directly.';
          errorEl.style.display = 'block';
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitText.textContent = 'Get Your Free Strategy';
          submitArrow.style.display = '';
          submitSpinner.style.display = 'none';
        });
    });
  }

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', function () {
      successEl.style.display = 'none';
      form.style.display = 'flex';
    });
  }
})();
