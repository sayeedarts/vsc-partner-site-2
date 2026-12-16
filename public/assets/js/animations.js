/* GSAP + ScrollTrigger Motion System (Sections 02-14)
   Uses gsap.matchMedia() with strict pin tier (>=1100w & >=700h), low-end fallback,
   offscreen & hidden-tab pausing, and full reduced-motion safety. */
(function () {
  'use strict';

  function initAnimations() {
    var app = window.VscApp || {};
    var validators = window.VscValidators;

    if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      document.documentElement.classList.add('reduced-motion');
      return;
    }

    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    var mm = gsap.matchMedia();

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
        pinOK: '(min-width: 1100px) and (min-height: 700px)',
        desktop: '(min-width: 992px)',
        mobile: '(max-width: 767.98px)',
        fine: '(hover: hover) and (pointer: fine)'
      },
      function (ctx) {
        var c = ctx.conditions;
        var allowPin = c.pinOK && !app.lowEnd;

        if (c.reduce) {
          initReducedMotionFinalStates();
          return;
        }

        initGlobalReveals();
        initHero(c.fine, c.mobile);
        initAbout(c.desktop);
        initLoanStack();
        initNumbers();

        if (allowPin) {
          initProcessPin();
          initTeamPin();
          initWhyPin();
        } else {
          initProcessList();
          initTeamUnpinned();
          initWhyUnpinned();
        }

        initMidCta();
        initFaqScroll();
        initFinalCta();
        initFooterScroll();
      }
    );

    window.addEventListener('load', function () {
      ScrollTrigger.refresh();
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        ScrollTrigger.refresh();
      });
    }

    function initReducedMotionFinalStates() {
      // Ensure Process cards show done state & all hidden elements are visible
      var processCards = document.querySelectorAll('.process-card');
      processCards.forEach(function (card) {
        card.classList.remove('is-active');
        card.classList.add('is-done');
      });
      // Stat row 1 active
      var statRows = document.querySelectorAll('.stat-row');
      statRows.forEach(function (row, idx) {
        row.classList.toggle('is-active', idx === 0);
      });
      // Team members all accessible without inert
      document.querySelectorAll('.team-member-card').forEach(function (item) {
        item.removeAttribute('aria-hidden');
        item.inert = false;
      });
      app.teamPinned = false;
    }

    function initGlobalReveals() {
      gsap.utils.toArray('[data-reveal]').forEach(function (el) {
        gsap.fromTo(
          el,
          { y: 32, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true
            }
          }
        );
      });

      gsap.utils.toArray('[data-stagger]').forEach(function (group) {
        var items = group.querySelectorAll('[data-stagger-item]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              once: true
            }
          }
        );
      });
    }

    /* ---------- SECTION 02: HERO ---------- */
    function initHero(isFine, isMobile) {
      var hero = document.getElementById('top');
      if (!hero) return;

      var pill = hero.querySelector('[data-hero-el="pill"]');
      var lines = hero.querySelectorAll('.hero-line-reveal .line__inner');
      var spark = hero.querySelector('[data-hero-el="spark"]');
      var rest = hero.querySelectorAll('[data-hero-el="sub"], [data-hero-el="ctas"], [data-hero-el="micro"]');
      var cardA = hero.querySelector('[data-cluster-card="a"]');
      var otherCards = hero.querySelectorAll('[data-cluster-card="b"], [data-cluster-card="c"], [data-cluster-card="d"], [data-cluster-card="e"]');
      var allCards = hero.querySelectorAll('[data-cluster-card]');
      var dots = hero.querySelectorAll('.cluster-b-dot');
      var floatToggle = document.getElementById('hero-float-toggle');

      var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (pill) tl.fromTo(pill, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0);
      if (lines.length) tl.to(lines, { yPercent: 0, y: 0, duration: 0.9, stagger: 0.1 }, 0.1);
      if (spark) tl.fromTo(spark, { scale: 0, rotate: -30 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(2)' }, 0.35);
      if (rest.length) tl.fromTo(rest, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1 }, 0.55);

      if (isMobile) {
        var stage = document.getElementById('hero-cluster');
        if (stage) tl.fromTo(stage, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.4);
        dots.forEach(function (d) {
          d.classList.add('is-lit');
        });
        return;
      }

      if (cardA) {
        tl.fromTo(cardA, { autoAlpha: 0, scale: 0.8, y: 80 }, { autoAlpha: 1, scale: 1, y: 0, duration: 1.1, ease: 'back.out(1.4)' }, 0.3);
      }
      if (otherCards.length) {
        tl.fromTo(otherCards, { autoAlpha: 0, y: 48, scale: 0.92 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.12 }, 0.5);
      }

      // Sequential lighting of Card B's 11 bank dots
      dots.forEach(function (dot, i) {
        tl.call(
          function () {
            dot.classList.add('is-lit');
          },
          null,
          1.0 + i * 0.06
        );
      });

      // Continuous float loops (paused offscreen, hidden tab, or via Pause control)
      var floatTweens = [];
      var floatDurations = { a: 4.2, b: 5.0, c: 4.6, d: 5.4, e: 3.8 };
      var floatPausedByUser = false;
      var heroInView = true;

      if (!app.lowEnd) {
        tl.call(function () {
          allCards.forEach(function (card, idx) {
            var key = card.getAttribute('data-cluster-card');
            var dur = floatDurations[key] || 4.5;
            var tween = gsap.to(card, {
              y: idx % 2 === 0 ? -8 : 8,
              rotation: idx % 2 === 0 ? 1 : -1,
              duration: dur,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1
            });
            tween.progress((idx * 0.19) % 1);
            floatTweens.push({ el: card, tween: tween });

            if (isFine) {
              card.addEventListener('mouseenter', function () {
                tween.pause();
              });
              card.addEventListener('mouseleave', function () {
                if (!floatPausedByUser && heroInView && !document.hidden) tween.resume();
              });
            }
          });
        }, null, 1.5);
      }

      function syncFloatPlayback() {
        var shouldRun = !floatPausedByUser && heroInView && !document.hidden;
        floatTweens.forEach(function (item) {
          if (shouldRun) item.tween.resume();
          else item.tween.pause();
        });
      }

      if (floatToggle) {
        floatToggle.addEventListener('click', function () {
          floatPausedByUser = !floatPausedByUser;
          floatToggle.setAttribute('aria-pressed', floatPausedByUser ? 'true' : 'false');
          var icon = floatToggle.querySelector('i');
          if (icon) {
            icon.classList.toggle('fa-play', floatPausedByUser);
            icon.classList.toggle('fa-pause', !floatPausedByUser);
          }
          syncFloatPlayback();
        });
      }

      ScrollTrigger.create({
        trigger: hero,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: function (self) {
          heroInView = self.isActive;
          syncFloatPlayback();
        }
      });

      document.addEventListener('visibilitychange', syncFloatPlayback);

      // Pointer parallax (fine pointer only, not low-end)
      if (isFine && !app.lowEnd) {
        var quickCards = Array.prototype.slice.call(allCards).map(function (card) {
          var depth = parseFloat(card.getAttribute('data-depth')) || 0.06;
          return {
            card: card,
            depth: depth,
            isA: card.getAttribute('data-cluster-card') === 'a',
            qx: gsap.quickTo(card, 'x', { duration: 0.6, ease: 'power3.out' }),
            qy: gsap.quickTo(card, 'y', { duration: 0.6, ease: 'power3.out' })
          };
        });

        hero.addEventListener('pointermove', function (e) {
          if (floatPausedByUser) return;
          var rect = hero.getBoundingClientRect();
          var nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          var ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          quickCards.forEach(function (item) {
            item.qx(nx * item.depth * 40);
            item.qy(ny * item.depth * 40);
          });
        });

        hero.addEventListener('pointerleave', function () {
          quickCards.forEach(function (item) {
            item.qx(0);
            item.qy(0);
          });
        });
      }

      // Scroll disperse
      var copyCol = hero.querySelector('.hero-copy-col');
      var disperseTl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6
        }
      });

      if (cardA) disperseTl.to(cardA, { y: -80, rotation: -6 }, 0);
      var cardB = hero.querySelector('[data-cluster-card="b"]');
      var cardC = hero.querySelector('[data-cluster-card="c"]');
      var cardD = hero.querySelector('[data-cluster-card="d"]');
      var cardE = hero.querySelector('[data-cluster-card="e"]');
      if (cardB) disperseTl.to(cardB, { x: -60, y: -30 }, 0);
      if (cardC) disperseTl.to(cardC, { y: 70 }, 0);
      if (cardD) disperseTl.to(cardD, { x: 60, y: 40 }, 0);
      if (cardE) disperseTl.to(cardE, { x: -80, y: -50 }, 0);
      if (copyCol) disperseTl.to(copyCol, { y: -40, autoAlpha: 0.3 }, 0);
    }

    /* ---------- SECTION 04: ABOUT US ---------- */
    function initAbout(isDesktop) {
      var panels = gsap.utils.toArray('[data-about-panel]');
      if (!panels.length) return;

      var visuals = gsap.utils.toArray('[data-about-visual]');
      var fills = gsap.utils.toArray('[data-about-fill]');
      var overlayNum = document.getElementById('about-overlay-num');
      var overlayTitle = document.getElementById('about-overlay-title');
      var activeIndex = 0;

      function setActive(index) {
        if (index === activeIndex && visuals[index] && visuals[index].classList.contains('is-active')) {
          return;
        }
        activeIndex = index;

        panels.forEach(function (p, i) {
          p.classList.toggle('is-active', i === index);
          p.classList.toggle('is-done', i < index);
        });

        visuals.forEach(function (v, i) {
          var isCur = i === index;
          v.classList.toggle('is-active', isCur);
          if (isCur) {
            gsap.fromTo(
              v,
              { autoAlpha: 0, clipPath: 'inset(0 0 100% 0)' },
              { autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power4.inOut', overwrite: true }
            );
          } else {
            gsap.to(v, { autoAlpha: 0, duration: 0.45, overwrite: true });
          }
        });

        if (overlayNum && overlayTitle && panels[index]) {
          var num = panels[index].getAttribute('data-about-num');
          var title = panels[index].getAttribute('data-about-title');
          gsap.to([overlayNum, overlayTitle], {
            y: -6,
            autoAlpha: 0,
            duration: 0.18,
            onComplete: function () {
              overlayNum.textContent = num;
              overlayTitle.textContent = title;
              gsap.fromTo([overlayNum, overlayTitle], { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.3 });
            }
          });
        }
      }

      app.setActiveAbout = setActive;

      if (!isDesktop) {
        panels.forEach(function (panel) {
          gsap.fromTo(
            panel,
            { y: 32, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: { trigger: panel, start: 'top 85%', once: true }
            }
          );
        });
        return;
      }

      panels.forEach(function (panel, idx) {
        var rail = panel.querySelector('.about-panel__rail-fill');
        var barFill = fills[idx];

        ScrollTrigger.create({
          trigger: panel,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: function (self) {
            if (self.isActive) setActive(idx);
          },
          onUpdate: function (self) {
            if (rail) gsap.set(rail, { scaleY: self.progress });
            if (barFill) {
              fills.forEach(function (f, i) {
                if (i < idx) gsap.set(f, { scaleX: 1 });
                else if (i === idx) gsap.set(f, { scaleX: self.progress });
                else gsap.set(f, { scaleX: 0 });
              });
            }
          }
        });
      });
    }

    /* ---------- SECTION 05: LOAN SOLUTIONS STICKY STACK ---------- */
    function initLoanStack() {
      var cards = gsap.utils.toArray('.loan-card');
      var counter = document.getElementById('loan-stack-counter');
      if (!cards.length) return;

      cards.forEach(function (card, idx) {
        var inner = card.querySelector('.loan-card__inner');
        var dim = card.querySelector('.loan-card__dim');

        // First-time entrance
        gsap.fromTo(
          inner,
          { y: 60 },
          {
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true
            }
          }
        );

        // Counter update
        ScrollTrigger.create({
          trigger: card,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: function () {
            if (counter && validators) counter.textContent = validators.formatCounter(idx, cards.length);
          },
          onEnterBack: function () {
            if (counter && validators) counter.textContent = validators.formatCounter(idx, cards.length);
          }
        });

        // Scale-back & subtle dim as next card slides over
        var nextCard = cards[idx + 1];
        if (nextCard && inner) {
          gsap.to(inner, {
            scale: 0.94,
            y: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top bottom',
              end: 'top 180px',
              scrub: true
            }
          });
          if (dim) {
            gsap.to(dim, {
              opacity: 0.1,
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top bottom',
                end: 'top 180px',
                scrub: true
              }
            });
          }
        }
      });
    }

    /* ---------- SECTION 06: NUMBERS ---------- */
    function initNumbers() {
      var section = document.getElementById('numbers');
      var rows = gsap.utils.toArray('[data-stat-row]');
      var portrait = document.getElementById('stats-portrait');
      var portraitInner = portrait ? portrait.querySelector('.stats-portrait__inner') : null;
      var chip = document.getElementById('stats-portrait-chip');
      if (!section || !rows.length) return;

      // Entrance + numeric counters
      rows.forEach(function (row, idx) {
        var valEl = row.querySelector('[data-count-value]');
        var suffixEl = row.querySelector('[data-count-suffix-el]');
        var bar = row.querySelector('.stat-row__bar');
        var target = Number(row.getAttribute('data-count-target')) || 0;

        gsap.fromTo(
          row,
          { x: -48, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.8,
            delay: idx * 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true
            },
            onStart: function () {
              if (bar) {
                gsap.to(bar, { scaleY: 1, duration: 1.6, ease: 'power2.out' });
              }
              if (valEl) {
                var obj = { val: 0 };
                if (suffixEl) gsap.set(suffixEl, { autoAlpha: 0 });
                gsap.to(obj, {
                  val: target,
                  duration: 1.8,
                  delay: 0.1,
                  ease: 'power2.out',
                  snap: { val: 1 },
                  onUpdate: function () {
                    valEl.textContent = String(Math.round(obj.val));
                  },
                  onComplete: function () {
                    if (suffixEl) gsap.to(suffixEl, { autoAlpha: 1, duration: 0.3 });
                  }
                });
              }
            }
          }
        );

        if (window.matchMedia('(hover: hover)').matches) {
          row.addEventListener('mouseenter', function () {
            rows.forEach(function (r, j) {
              r.classList.toggle('is-active', j === idx);
            });
          });
        }
      });

      // Scroll-linked sequential highlight
      ScrollTrigger.create({
        trigger: section,
        start: 'top 60%',
        end: 'bottom 40%',
        scrub: true,
        onUpdate: function (self) {
          var activeIdx = Math.min(rows.length - 1, Math.floor(self.progress * rows.length));
          rows.forEach(function (r, j) {
            r.classList.toggle('is-active', j === activeIdx);
          });
        }
      });

      if (portrait) {
        gsap.fromTo(
          portrait,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.2,
            ease: 'power4.inOut',
            scrollTrigger: { trigger: portrait, start: 'top 82%', once: true }
          }
        );
      }

      if (portraitInner) {
        gsap.fromTo(
          portraitInner,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: portrait, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
          }
        );
      }

      if (chip) {
        gsap.fromTo(
          chip,
          { x: -24, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: portrait, start: 'top 75%', once: true }
          }
        );
      }
    }

    /* ---------- SECTION 07: HOW IT WORKS (Pinned Arc / Unpinned Rail) ---------- */
    function setProcessStepState(cards, activeIdx) {
      cards.forEach(function (card, i) {
        card.classList.toggle('is-active', i === activeIdx);
        card.classList.toggle('is-done', i < activeIdx);
      });
    }

    function initProcessPin() {
      var stage = document.getElementById('process-stage');
      var path = document.getElementById('process-arc-progress');
      var marker = document.getElementById('process-arc-marker');
      var cards = gsap.utils.toArray('[data-process-step]');
      var cta = document.getElementById('process-cta-wrap');
      if (!stage || !path || !marker || !cards.length) return;

      var pathLength = path.getTotalLength ? path.getTotalLength() : 1200;
      if (cta) gsap.set(cta, { autoAlpha: 0, y: 24 });

      var st = ScrollTrigger.create({
        trigger: stage,
        start: function () {
          return 'top top+=' + (app.headerHeight + 16);
        },
        end: '+=260%',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        scrub: 0.5,
        onUpdate: function (self) {
          var p = self.progress;
          path.style.strokeDashoffset = String(1 - p);

          if (path.getPointAtLength) {
            var pt = path.getPointAtLength(p * pathLength);
            marker.setAttribute('cx', String(pt.x));
            marker.setAttribute('cy', String(pt.y));
          }

          var t = p * 3;
          var activeIdx = t < 1 ? 0 : t < 2 ? 1 : 2;
          setProcessStepState(cards, activeIdx);

          if (cta) {
            var ctaP = Math.max(0, Math.min(1, (t - 2.4) / 0.5));
            gsap.set(cta, { autoAlpha: ctaP, y: 24 * (1 - ctaP) });
          }
        }
      });

      // Focusin scroll-to-progress (§4.4)
      stage.addEventListener('focusin', function (e) {
        var stepEl = e.target.closest('[data-process-step]');
        if (!stepEl || !validators) return;
        var idx = Number(stepEl.getAttribute('data-process-step')) || 0;
        var targetY = validators.computeScrollTargetForIndex(st.start, st.end, idx, cards.length);
        app.scrollToTarget(targetY, { offset: 0, immediate: true });
      });
    }

    function initProcessList() {
      var wrap = document.querySelector('.process-list-wrap');
      var railFill = document.getElementById('process-mobile-rail-fill');
      var cards = gsap.utils.toArray('[data-process-step]');
      if (!wrap || !cards.length) return;

      if (railFill) {
        gsap.to(railFill, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 70%',
            end: 'bottom 55%',
            scrub: true
          }
        });
      }

      cards.forEach(function (card, idx) {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: function () {
            setProcessStepState(cards, idx);
          },
          onEnterBack: function () {
            setProcessStepState(cards, idx);
          }
        });
      });
    }

    /* ---------- SECTION 08: MID-PAGE CTA ---------- */
    function initMidCta() {
      var card = document.getElementById('mid-cta-card');
      var photo = document.getElementById('cta-parallax-photo');
      if (!card) return;

      gsap.fromTo(
        card,
        { scale: 0.96, autoAlpha: 0.6 },
        {
          scale: 1,
          autoAlpha: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            end: 'top 55%',
            scrub: true
          }
        }
      );

      var lines = card.querySelectorAll('.line__inner');
      if (lines.length) {
        gsap.fromTo(
          lines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 80%', once: true }
          }
        );
      }

      if (photo) {
        gsap.fromTo(
          photo,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
          }
        );
      }
    }

    /* ---------- SECTION 09: OUR TEAM SPOTLIGHT ---------- */
    function renderTeamMember(index, isPinned) {
      var portraits = document.querySelectorAll('[data-team-portrait]');
      var cards = document.querySelectorAll('[data-team-member]');
      var thumbs = document.querySelectorAll('[data-team-thumb]');
      var counter = document.getElementById('team-counter');
      var capName = document.getElementById('team-caption-name');
      var capRole = document.getElementById('team-caption-role');
      var live = document.getElementById('team-live-region');
      var thumbsWrap = document.getElementById('team-thumbs-wrap');
      var total = cards.length;
      if (!total) return;

      var safeIdx = Math.max(0, Math.min(total - 1, index));
      if (app.activeTeamIndex === safeIdx && portraits[safeIdx] && portraits[safeIdx].classList.contains('is-active')) {
        return;
      }
      app.activeTeamIndex = safeIdx;

      portraits.forEach(function (el, i) {
        var cur = i === safeIdx;
        el.classList.toggle('is-active', cur);
        if (cur && isPinned) {
          gsap.fromTo(
            el,
            { autoAlpha: 0, clipPath: 'inset(0 0 0 100%)' },
            { autoAlpha: 1, clipPath: 'inset(0 0 0 0%)', duration: 0.7, ease: 'power4.inOut', overwrite: true }
          );
        } else if (cur) {
          gsap.set(el, { autoAlpha: 1, clipPath: 'none' });
        } else {
          gsap.to(el, { autoAlpha: 0, duration: 0.35, overwrite: true });
        }
      });

      cards.forEach(function (el, i) {
        var cur = i === safeIdx;
        el.classList.toggle('is-active', cur);
        if (isPinned) {
          if (cur) {
            el.removeAttribute('aria-hidden');
            el.inert = false;
            gsap.fromTo(el, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: 'power3.out', overwrite: true });
          } else {
            el.setAttribute('aria-hidden', 'true');
            el.inert = true;
          }
        } else {
          el.removeAttribute('aria-hidden');
          el.inert = false;
        }
      });

      thumbs.forEach(function (btn, i) {
        if (i === safeIdx) {
          btn.setAttribute('aria-current', 'true');
          if (thumbsWrap) {
            var targetLeft = btn.offsetLeft - thumbsWrap.clientWidth / 2 + btn.offsetWidth / 2;
            thumbsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: app.prefersReduced ? 'auto' : 'smooth' });
          }
        } else {
          btn.removeAttribute('aria-current');
        }
      });

      var activeCard = cards[safeIdx];
      var name = activeCard ? activeCard.getAttribute('data-name') : '';
      var role = activeCard ? activeCard.getAttribute('data-role') : '';

      if (counter && validators) counter.textContent = validators.formatCounter(safeIdx, total);
      if (capName) capName.textContent = name;
      if (capRole) capRole.textContent = role;
      if (live) live.textContent = 'Person ' + (safeIdx + 1) + ' of ' + total + ': ' + name + ', ' + role;
    }

    app.renderTeamMember = renderTeamMember;

    function initTeamPin() {
      var stage = document.getElementById('team-stage');
      var cards = document.querySelectorAll('[data-team-member]');
      if (!stage || !cards.length) return;

      app.teamPinned = true;
      renderTeamMember(0, true);

      var st = ScrollTrigger.create({
        trigger: stage,
        start: function () {
          return 'top top+=' + (app.headerHeight + 16);
        },
        end: '+=700%',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        scrub: 0.4,
        snap: {
          snapTo: 1 / (cards.length - 1),
          duration: { min: 0.2, max: 0.5 },
          ease: 'power1.inOut',
          delay: 0.05
        },
        onUpdate: function (self) {
          var idx = Math.round(self.progress * (cards.length - 1));
          renderTeamMember(idx, true);
        }
      });

      app.teamPinTrigger = st;
    }

    function initTeamUnpinned() {
      app.teamPinned = false;
      app.teamPinTrigger = null;
      renderTeamMember(0, false);
    }

    /* ---------- SECTION 10: WHY APPLY THROUGH US ---------- */
    function initWhyPin() {
      var stage = document.getElementById('why-stage');
      var photoInner = document.getElementById('why-photo-inner');
      var header = document.getElementById('why-header');
      var cards = gsap.utils.toArray('[data-why-card]');
      if (!stage || !cards.length) return;

      gsap.set(cards, { yPercent: 140, autoAlpha: 0, rotation: 3 });

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: function () {
            return 'top top+=' + (app.headerHeight + 16);
          },
          end: '+=220%',
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          scrub: 0.5
        }
      });

      if (photoInner) {
        tl.fromTo(photoInner, { scale: 1.18, yPercent: -4 }, { scale: 1, yPercent: 4, duration: 4, ease: 'none' }, 0);
      }
      if (header) {
        tl.to(header, { y: -12, duration: 4, ease: 'none' }, 0);
      }

      cards.forEach(function (card, idx) {
        tl.to(
          card,
          { yPercent: 0, autoAlpha: 1, rotation: 0, duration: 1, ease: 'power3.out' },
          idx * 0.9
        );
      });

      stage.addEventListener('focusin', function (e) {
        var card = e.target.closest('[data-why-card]');
        if (!card || !tl.scrollTrigger || !validators) return;
        var idx = Number(card.getAttribute('data-why-card')) || 0;
        var targetY = validators.computeScrollTargetForIndex(tl.scrollTrigger.start, tl.scrollTrigger.end, idx, cards.length);
        app.scrollToTarget(targetY, { offset: 0, immediate: true });
      });
    }

    function initWhyUnpinned() {
      var cards = gsap.utils.toArray('[data-why-card]');
      if (!cards.length) return;
      gsap.set(cards, { clearProps: 'transform,opacity,visibility' });
      gsap.fromTo(
        cards,
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#why-cards-grid', start: 'top 85%', once: true }
        }
      );
    }

    /* ---------- SECTION 12: FAQ SCROLL ---------- */
    function initFaqScroll() {
      var sticky = document.getElementById('faq-sticky');
      var section = document.getElementById('faq');
      if (!sticky || !section) return;
      gsap.to(sticky, {
        autoAlpha: 0.85,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'center center',
          end: 'bottom 30%',
          scrub: true
        }
      });
    }

    /* ---------- SECTION 13: FINAL CTA ---------- */
    function initFinalCta() {
      var container = document.getElementById('enquiry-container');
      var watermark = document.getElementById('enquiry-watermark');
      var card = document.getElementById('enquiry-form-card');
      if (!container) return;

      gsap.fromTo(
        container,
        { scale: 0.96, autoAlpha: 0.7 },
        {
          scale: 1,
          autoAlpha: 1,
          ease: 'none',
          scrollTrigger: { trigger: container, start: 'top 92%', end: 'top 60%', scrub: true }
        }
      );

      if (watermark) {
        gsap.fromTo(
          watermark,
          { yPercent: 10 },
          {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: { trigger: container, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
          }
        );
      }

      var lines = container.querySelectorAll('.line__inner');
      if (lines.length) {
        gsap.fromTo(
          lines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: container, start: 'top 82%', once: true }
          }
        );
      }

      var leftItems = container.querySelectorAll('[data-enquiry-stagger]');
      if (leftItems.length) {
        gsap.fromTo(
          leftItems,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: container, start: 'top 80%', once: true }
          }
        );
      }

      if (card) {
        gsap.fromTo(
          card,
          { y: 48, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 85%', once: true }
          }
        );
        var fields = card.querySelectorAll('[data-form-field]');
        gsap.fromTo(
          fields,
          { y: 18, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 82%', once: true }
          }
        );
      }
    }

    /* ---------- SECTION 14: FOOTER ---------- */
    function initFooterScroll() {
      var footer = document.getElementById('site-footer');
      var mark = document.getElementById('footer-watermark');
      if (!footer || !mark) return;
      gsap.fromTo(
        mark,
        { yPercent: 12 },
        {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: { trigger: footer, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
        }
      );
    }
  }

  document.addEventListener('DOMContentLoaded', initAnimations);
})();
