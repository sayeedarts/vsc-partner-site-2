/* Main initialization: Lenis smooth scroll, header behaviour, mobile menu, bottom bar, back-to-top ring */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = Boolean(navigator.connection && navigator.connection.saveData);
  var lowEnd = Boolean((navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) || saveData);

  var app = (window.VscApp = {
    prefersReduced: prefersReduced,
    lowEnd: lowEnd,
    lenis: null,
    headerHeight: 76,
    mobileMenuOpen: false,
    scrollToTarget: function (target, opts) {
      var options = opts || {};
      var offset = typeof options.offset === 'number' ? options.offset : -(app.headerHeight + 8);
      if (app.lenis && !app.prefersReduced) {
        app.lenis.scrollTo(target, {
          offset: offset,
          duration: typeof options.duration === 'number' ? options.duration : 1.1,
          immediate: Boolean(options.immediate)
        });
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'auto' });
      } else {
        var el = typeof target === 'string' ? document.querySelector(target) : target;
        if (el) {
          var y = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top: Math.max(0, y), behavior: app.prefersReduced ? 'auto' : 'smooth' });
        }
      }
    },
    refreshScrollTrigger: function () {
      if (window.ScrollTrigger) {
        requestAnimationFrame(function () {
          window.ScrollTrigger.refresh();
        });
      }
    }
  });

  function initLenis() {
    if (app.prefersReduced || typeof window.Lenis === 'undefined') {
      return;
    }
    var lenis = new window.Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false
    });
    app.lenis = lenis;

    if (window.ScrollTrigger && window.gsap) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var raf = function (time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  function initHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;

    var lastScrollY = window.scrollY;
    var isHidden = false;
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav__link[data-nav-section]'));
    var sections = navLinks
      .map(function (link) {
        var id = link.getAttribute('data-nav-section');
        var el = id ? document.getElementById(id) : null;
        return el ? { id: id, el: el, link: link } : null;
      })
      .filter(Boolean);

    function setHeaderHidden(hide) {
      if (isHidden === hide) return;
      isHidden = hide;
      if (window.gsap && !app.prefersReduced) {
        window.gsap.to(header, {
          yPercent: hide ? -100 : 0,
          duration: 0.35,
          ease: 'power2.inOut',
          overwrite: 'auto'
        });
      } else {
        header.classList.toggle('is-hidden', hide);
      }
    }

    header.addEventListener('focusin', function () {
      setHeaderHidden(false);
    });

    function onScroll() {
      var y = window.scrollY;
      var scrolled = y > 80;
      header.classList.toggle('is-scrolled', scrolled);
      app.headerHeight = scrolled ? 64 : 76;

      var headerHasFocus = header.contains(document.activeElement);
      if (!scrolled || app.mobileMenuOpen || headerHasFocus) {
        setHeaderHidden(false);
      } else if (y > lastScrollY + 6) {
        setHeaderHidden(true);
      } else if (y < lastScrollY - 6) {
        setHeaderHidden(false);
      }
      lastScrollY = y;

      // Active nav scroll-spy
      var probe = y + app.headerHeight + 120;
      var currentId = '';
      for (var i = 0; i < sections.length; i++) {
        var s = sections[i];
        var top = s.el.offsetTop;
        var bottom = top + s.el.offsetHeight;
        if (probe >= top && probe < bottom) {
          currentId = s.id;
        }
      }
      for (var j = 0; j < sections.length; j++) {
        sections[j].link.classList.toggle('is-active', sections[j].id === currentId);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    var toggle = document.getElementById('mobile-menu-toggle');
    var menu = document.getElementById('mobile-menu');
    if (!toggle || !menu) return;

    var icon = toggle.querySelector('i');
    var links = Array.prototype.slice.call(menu.querySelectorAll('a, button'));

    function closeMenu() {
      app.mobileMenuOpen = false;
      menu.classList.remove('is-open');
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      if (icon) {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
      if (app.lenis) app.lenis.start();
      toggle.focus();
    }

    function openMenu() {
      app.mobileMenuOpen = true;
      menu.hidden = false;
      requestAnimationFrame(function () {
        menu.classList.add('is-open');
      });
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation menu');
      if (icon) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      }
      if (app.lenis) app.lenis.stop();
      if (window.gsap && !app.prefersReduced) {
        var items = menu.querySelectorAll('.mobile-menu__item');
        window.gsap.fromTo(
          items,
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.35, stagger: 0.05, ease: 'power3.out' }
        );
      }
      if (links[0]) links[0].focus();
    }

    toggle.addEventListener('click', function () {
      if (app.mobileMenuOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!app.mobileMenuOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key === 'Tab' && links.length > 0) {
        var first = links[0];
        var last = links[links.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function initAnchorsAndPrefill() {
    document.addEventListener('click', function (e) {
      var anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      var href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      var loan = anchor.getAttribute('data-loan');
      var business = anchor.getAttribute('data-business');
      if ((loan || business) && typeof app.prefillEnquiry === 'function') {
        app.prefillEnquiry({ loan: loan, business: business });
      }

      app.scrollToTarget(target);
    });
  }

  function initMobileBottomBar() {
    var bar = document.getElementById('mobile-bottom-bar');
    var heroCtas = document.getElementById('hero-ctas');
    var enquiry = document.getElementById('enquiry');
    if (!bar || !heroCtas || !enquiry || !('IntersectionObserver' in window)) return;

    var heroVisible = true;
    var enquiryVisible = false;

    function update() {
      var show = !heroVisible && !enquiryVisible;
      bar.classList.toggle('is-visible', show);
    }

    var heroObs = new IntersectionObserver(
      function (entries) {
        heroVisible = entries[0].isIntersecting;
        update();
      },
      { threshold: 0.1 }
    );

    var enquiryObs = new IntersectionObserver(
      function (entries) {
        enquiryVisible = entries[0].isIntersecting;
        update();
      },
      { threshold: 0.15 }
    );

    heroObs.observe(heroCtas);
    enquiryObs.observe(enquiry);
  }

  function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    var ring = document.getElementById('back-to-top-progress');
    if (!btn || !ring) return;

    var circumference = 2 * Math.PI * 22;
    ring.style.strokeDasharray = String(circumference);

    function updateRing() {
      var scrollTop = window.scrollY;
      var docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var progress = Math.min(Math.max(scrollTop / docHeight, 0), 1);
      ring.style.strokeDashoffset = String(circumference * (1 - progress));
      btn.classList.toggle('is-visible', scrollTop > 600);
    }

    window.addEventListener('scroll', updateRing, { passive: true });
    updateRing();

    btn.addEventListener('click', function () {
      app.scrollToTarget(0, { offset: 0, duration: 1.0 });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLenis();
    initHeader();
    initMobileMenu();
    initAnchorsAndPrefill();
    initMobileBottomBar();
    initBackToTop();
  });
})();
