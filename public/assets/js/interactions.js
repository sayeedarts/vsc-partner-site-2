/* Interactive UI controls: 3D CTA tilt, magnetic buttons, About jumps, Team controls/carousel,
   Hero mobile dots, Why carousel, FAQ accordion & category filters, Footer mobile accordions */
(function () {
  'use strict';

  function initInteractions() {
    var app = window.VscApp || {};
    var validators = window.VscValidators;
    var isFine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var motionAllowed = !app.prefersReduced && typeof window.gsap !== 'undefined';

    initMagneticButtons();
    initCtaTilt();
    initHeroMobileDots();
    initAboutJumpControls();
    initTeamControls();
    initWhyCarousel();
    initFaqAccordion();
    initFooterAccordions();

    /* ---------- Magnetic Hover Buttons (Sections 02, 08, 13 only) ---------- */
    function initMagneticButtons() {
      if (!isFine || !motionAllowed || app.lowEnd) return;
      var gsap = window.gsap;
      var buttons = document.querySelectorAll('[data-magnetic]');

      buttons.forEach(function (btn) {
        var qx = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' });
        var qy = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' });

        btn.addEventListener('pointermove', function (e) {
          if (document.activeElement === btn) return;
          var rect = btn.getBoundingClientRect();
          var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
          var dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
          var max = 8;
          qx(Math.max(-max, Math.min(max, dx)));
          qy(Math.max(-max, Math.min(max, dy)));
        });

        btn.addEventListener('pointerleave', function () {
          qx(0);
          qy(0);
        });

        btn.addEventListener('focus', function () {
          qx(0);
          qy(0);
        });
      });
    }

    /* ---------- Section 08 Mid-Page CTA 3D Pointer Tilt ---------- */
    function initCtaTilt() {
      if (!isFine || !motionAllowed || app.lowEnd) return;
      var stage = document.getElementById('cta-tilt-stage');
      var chip = document.getElementById('cta-floating-chip');
      if (!stage) return;

      var gsap = window.gsap;
      var qrx = gsap.quickTo(stage, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      var qry = gsap.quickTo(stage, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      var qcx = chip ? gsap.quickTo(chip, 'x', { duration: 0.5, ease: 'power3.out' }) : null;
      var qcy = chip ? gsap.quickTo(chip, 'y', { duration: 0.5, ease: 'power3.out' }) : null;

      stage.addEventListener('pointermove', function (e) {
        var rect = stage.getBoundingClientRect();
        var nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        var ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        qry(nx * 6);
        qrx(-ny * 6);
        if (qcx && qcy) {
          qcx(nx * 14);
          qcy(ny * 10);
        }
      });

      stage.addEventListener('pointerleave', function () {
        qrx(0);
        qry(0);
        if (qcx && qcy) {
          qcx(0);
          qcy(0);
        }
      });
    }

    /* ---------- Hero Mobile Swipe Dots ---------- */
    function initHeroMobileDots() {
      var cluster = document.getElementById('hero-cluster');
      var dots = Array.prototype.slice.call(document.querySelectorAll('[data-hero-slide]'));
      if (!cluster || !dots.length) return;
      var cards = Array.prototype.slice.call(cluster.querySelectorAll('.cluster-card'));

      dots.forEach(function (dot, idx) {
        dot.addEventListener('click', function () {
          if (cards[idx]) {
            cards[idx].scrollIntoView({ behavior: app.prefersReduced ? 'auto' : 'smooth', inline: 'start', block: 'nearest' });
          }
        });
      });

      if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                var idx = cards.indexOf(entry.target);
                if (idx >= 0) {
                  dots.forEach(function (d, i) {
                    d.classList.toggle('is-active', i === idx);
                  });
                }
              }
            });
          },
          { root: cluster, threshold: 0.6 }
        );
        cards.forEach(function (c) {
          obs.observe(c);
        });
      }
    }

    /* ---------- Section 04 About Progress & Number Click Jumps ---------- */
    function initAboutJumpControls() {
      var jumpBtns = document.querySelectorAll('[data-about-jump]');
      jumpBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = Number(btn.getAttribute('data-about-jump')) || 0;
          var panel = document.getElementById('about-panel-' + idx);
          if (panel) {
            app.scrollToTarget(panel);
            if (typeof app.setActiveAbout === 'function') {
              app.setActiveAbout(idx);
            }
          }
        });
      });
    }

    /* ---------- Section 09 Team Controls, Keys & Mobile Carousel ---------- */
    function initTeamControls() {
      var stage = document.getElementById('team-stage');
      var list = document.getElementById('team-members-list');
      var cards = Array.prototype.slice.call(document.querySelectorAll('[data-team-member]'));
      var thumbs = Array.prototype.slice.call(document.querySelectorAll('[data-team-thumb]'));
      var prevBtn = document.getElementById('team-prev');
      var nextBtn = document.getElementById('team-next');
      if (!stage || !cards.length) return;

      var total = cards.length;

      function goToMember(index) {
        var clamped = Math.max(0, Math.min(total - 1, index));
        if (app.teamPinned && app.teamPinTrigger && validators) {
          var st = app.teamPinTrigger;
          var targetY = validators.computeScrollTargetForIndex(st.start, st.end, clamped, total);
          app.scrollToTarget(targetY, { offset: 0, duration: 0.9 });
          if (typeof app.renderTeamMember === 'function') {
            app.renderTeamMember(clamped, true);
          }
        } else {
          if (typeof app.renderTeamMember === 'function') {
            app.renderTeamMember(clamped, false);
          }
          if (cards[clamped] && list) {
            list.scrollTo({
              left: cards[clamped].offsetLeft,
              behavior: app.prefersReduced ? 'auto' : 'smooth'
            });
          }
        }
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          var cur = typeof app.activeTeamIndex === 'number' ? app.activeTeamIndex : 0;
          goToMember(cur > 0 ? cur - 1 : total - 1);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          var cur = typeof app.activeTeamIndex === 'number' ? app.activeTeamIndex : 0;
          goToMember(cur < total - 1 ? cur + 1 : 0);
        });
      }

      thumbs.forEach(function (thumb, idx) {
        thumb.addEventListener('click', function () {
          goToMember(idx);
        });
      });

      // Left / Right arrow keys while focus is inside the spotlight
      stage.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        var cur = typeof app.activeTeamIndex === 'number' ? app.activeTeamIndex : 0;
        if (e.key === 'ArrowRight') goToMember(cur < total - 1 ? cur + 1 : 0);
        if (e.key === 'ArrowLeft') goToMember(cur > 0 ? cur - 1 : total - 1);
      });

      // Mobile/unpinned carousel scroll-snap observer synced to thumbnails
      if ('IntersectionObserver' in window && list) {
        var obs = new IntersectionObserver(
          function (entries) {
            if (app.teamPinned) return;
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                var idx = cards.indexOf(entry.target);
                if (idx >= 0 && typeof app.renderTeamMember === 'function') {
                  app.renderTeamMember(idx, false);
                }
              }
            });
          },
          { root: list, threshold: 0.6 }
        );
        cards.forEach(function (c) {
          obs.observe(c);
        });
      }
    }

    /* ---------- Section 10 Why Mobile Carousel ---------- */
    function initWhyCarousel() {
      var grid = document.getElementById('why-cards-grid');
      var cards = Array.prototype.slice.call(document.querySelectorAll('[data-why-card]'));
      var dots = Array.prototype.slice.call(document.querySelectorAll('[data-why-dot]'));
      var prev = document.getElementById('why-prev');
      var next = document.getElementById('why-next');
      if (!grid || !cards.length) return;

      var activeIdx = 0;

      function goToSlide(idx) {
        activeIdx = Math.max(0, Math.min(cards.length - 1, idx));
        grid.scrollTo({
          left: cards[activeIdx].offsetLeft,
          behavior: app.prefersReduced ? 'auto' : 'smooth'
        });
        dots.forEach(function (d, i) {
          d.classList.toggle('is-active', i === activeIdx);
        });
      }

      dots.forEach(function (dot, i) {
        dot.addEventListener('click', function () {
          goToSlide(i);
        });
      });

      if (prev) {
        prev.addEventListener('click', function () {
          goToSlide(activeIdx > 0 ? activeIdx - 1 : cards.length - 1);
        });
      }
      if (next) {
        next.addEventListener('click', function () {
          goToSlide(activeIdx < cards.length - 1 ? activeIdx + 1 : 0);
        });
      }

      if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                var idx = cards.indexOf(entry.target);
                if (idx >= 0) {
                  activeIdx = idx;
                  dots.forEach(function (d, i) {
                    d.classList.toggle('is-active', i === idx);
                  });
                }
              }
            });
          },
          { root: grid, threshold: 0.6 }
        );
        cards.forEach(function (c) {
          obs.observe(c);
        });
      }
    }

    /* ---------- Section 12 FAQ Accordion & Category Chips ---------- */
    function initFaqAccordion() {
      var list = document.getElementById('faq-list');
      if (!list) return;

      var items = Array.prototype.slice.call(list.querySelectorAll('.faq-item'));
      var triggers = Array.prototype.slice.call(list.querySelectorAll('.faq-trigger'));
      var chips = Array.prototype.slice.call(document.querySelectorAll('[data-faq-filter]'));

      function setItemOpen(item, open) {
        var trigger = item.querySelector('.faq-trigger');
        var panel = item.querySelector('.faq-panel');
        var icon = trigger ? trigger.querySelector('i') : null;
        if (!trigger || !panel) return;

        item.classList.toggle('is-open', open);
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (icon) {
          icon.classList.toggle('fa-minus', open);
          icon.classList.toggle('fa-plus', !open);
        }

        if (!motionAllowed) {
          panel.hidden = !open;
          if (typeof app.refreshScrollTrigger === 'function') app.refreshScrollTrigger();
          return;
        }

        var gsap = window.gsap;
        var inner = panel.querySelector('.faq-panel__inner');
        if (open) {
          panel.hidden = false;
          gsap.fromTo(
            panel,
            { height: 0 },
            {
              height: 'auto',
              duration: 0.4,
              ease: 'power2.inOut',
              onComplete: function () {
                if (typeof app.refreshScrollTrigger === 'function') app.refreshScrollTrigger();
              }
            }
          );
          if (inner) {
            gsap.fromTo(inner, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, delay: 0.1 });
          }
        } else {
          gsap.to(panel, {
            height: 0,
            duration: 0.32,
            ease: 'power2.inOut',
            onComplete: function () {
              panel.hidden = true;
              gsap.set(panel, { clearProps: 'height' });
              if (typeof app.refreshScrollTrigger === 'function') app.refreshScrollTrigger();
            }
          });
        }
      }

      triggers.forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          var item = trigger.closest('.faq-item');
          var willOpen = trigger.getAttribute('aria-expanded') !== 'true';
          items.forEach(function (other) {
            if (other !== item && other.classList.contains('is-open')) {
              setItemOpen(other, false);
            }
          });
          setItemOpen(item, willOpen);
        });

        trigger.addEventListener('keydown', function (e) {
          var visibleTriggers = triggers.filter(function (t) {
            var parentItem = t.closest('.faq-item');
            return parentItem && !parentItem.hidden;
          });
          var curIdx = visibleTriggers.indexOf(trigger);
          if (curIdx === -1) return;

          if (e.key === 'ArrowDown') {
            e.preventDefault();
            visibleTriggers[(curIdx + 1) % visibleTriggers.length].focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            visibleTriggers[(curIdx - 1 + visibleTriggers.length) % visibleTriggers.length].focus();
          } else if (e.key === 'Home') {
            e.preventDefault();
            visibleTriggers[0].focus();
          } else if (e.key === 'End') {
            e.preventDefault();
            visibleTriggers[visibleTriggers.length - 1].focus();
          }
        });
      });

      // Category filtering
      chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          var category = chip.getAttribute('data-faq-filter');
          chips.forEach(function (c) {
            c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
          });

          var matching = [];
          items.forEach(function (item) {
            var match = category === 'all' || item.getAttribute('data-faq-category') === category;
            if (!match) {
              if (item.classList.contains('is-open')) setItemOpen(item, false);
              item.hidden = true;
            } else {
              item.hidden = false;
              matching.push(item);
            }
          });

          if (motionAllowed && matching.length) {
            window.gsap.fromTo(
              matching,
              { autoAlpha: 0, y: 12 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.3,
                stagger: 0.06,
                ease: 'power2.out',
                onComplete: function () {
                  if (typeof app.refreshScrollTrigger === 'function') app.refreshScrollTrigger();
                }
              }
            );
          } else if (typeof app.refreshScrollTrigger === 'function') {
            app.refreshScrollTrigger();
          }
        });
      });
    }

    /* ---------- Section 14 Footer Mobile Accordions ---------- */
    function initFooterAccordions() {
      var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-footer-accordion]'));
      if (!triggers.length) return;

      var mq = window.matchMedia('(max-width: 767.98px)');

      function syncLayout() {
        var mobile = mq.matches;
        triggers.forEach(function (btn) {
          var panelId = btn.getAttribute('aria-controls');
          var panel = panelId ? document.getElementById(panelId) : null;
          if (!panel) return;
          if (mobile) {
            btn.setAttribute('aria-expanded', 'false');
            panel.hidden = true;
          } else {
            btn.setAttribute('aria-expanded', 'true');
            panel.hidden = false;
          }
        });
      }

      triggers.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var panelId = btn.getAttribute('aria-controls');
          var panel = panelId ? document.getElementById(panelId) : null;
          if (!panel) return;
          var nextOpen = btn.getAttribute('aria-expanded') !== 'true';
          btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
          panel.hidden = !nextOpen;
        });
      });

      syncLayout();
      if (mq.addEventListener) mq.addEventListener('change', syncLayout);
    }
  }

  document.addEventListener('DOMContentLoaded', initInteractions);
})();
