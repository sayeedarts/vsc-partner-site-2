/* Marquee controller for Section 03 (Banks) and Section 11 (Businesses)
   Supports seamless GSAP looping, scroll-velocity coupling, hover pause,
   focus-in auto-pause, visible Pause/Play button (§4.5), offscreen & hidden-tab pause. */
(function () {
  'use strict';

  function initMarquees() {
    var app = window.VscApp || {};
    var bands = Array.prototype.slice.call(document.querySelectorAll('[data-marquee-band]'));
    if (bands.length === 0) return;

    var isMobile = window.matchMedia('(max-width: 767.98px)').matches;
    var motionAllowed = !app.prefersReduced && typeof window.gsap !== 'undefined';

    bands.forEach(function (band) {
      var bandName = band.getAttribute('data-marquee-band');
      var toggleBtn = band.querySelector('[data-marquee-toggle="' + bandName + '"]');
      var tracks = Array.prototype.slice.call(band.querySelectorAll('[data-marquee-track]'));
      var state = {
        userPaused: !motionAllowed,
        inView: true,
        hoveredTracks: new Set(),
        tweens: []
      };

      function updateButtonUI() {
        if (!toggleBtn) return;
        toggleBtn.setAttribute('aria-pressed', state.userPaused ? 'true' : 'false');
        var icon = toggleBtn.querySelector('i');
        if (icon) {
          icon.classList.toggle('fa-play', state.userPaused);
          icon.classList.toggle('fa-pause', !state.userPaused);
        }
      }

      function applyManualMode(manual) {
        band.classList.toggle('is-manual', manual);
        state.tweens.forEach(function (item) {
          if (manual) {
            item.tween.pause();
            window.gsap.set(item.el, { clearProps: 'transform' });
          } else if (state.inView && !document.hidden) {
            item.tween.resume();
          }
        });
        updateButtonUI();
      }

      if (!motionAllowed) {
        applyManualMode(true);
        if (toggleBtn) {
          toggleBtn.addEventListener('click', function () {
            state.userPaused = !state.userPaused;
            updateButtonUI();
          });
        }
        return;
      }

      tracks.forEach(function (track) {
        var dir = track.getAttribute('data-direction') === 'right' ? 1 : -1;
        var durDesktop = Number(track.getAttribute('data-duration')) || 45;
        var durMobile = Number(track.getAttribute('data-duration-mobile')) || 35;
        var duration = isMobile ? durMobile : durDesktop;

        var tween;
        if (dir === -1) {
          tween = window.gsap.to(track, {
            xPercent: -50,
            duration: duration,
            ease: 'none',
            repeat: -1
          });
        } else {
          window.gsap.set(track, { xPercent: -50 });
          tween = window.gsap.to(track, {
            xPercent: 0,
            duration: duration,
            ease: 'none',
            repeat: -1
          });
        }

        state.tweens.push({ el: track, tween: tween, dir: dir });

        // Hover pauses that specific row smoothly on pointer devices
        if (window.matchMedia('(hover: hover)').matches) {
          track.addEventListener('mouseenter', function () {
            if (state.userPaused) return;
            state.hoveredTracks.add(track);
            window.gsap.to(tween, { timeScale: 0, duration: 0.4, overwrite: true });
          });

          track.addEventListener('mouseleave', function () {
            state.hoveredTracks.delete(track);
            if (state.userPaused || !state.inView || document.hidden) return;
            window.gsap.to(tween, { timeScale: 1, duration: 0.4, overwrite: true });
          });
        }
      });

      // Pause/Play toggle switches to manual native horizontal scroll mode (§4.5)
      if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
          state.userPaused = !state.userPaused;
          applyManualMode(state.userPaused);
        });
      }

      // Keyboard focus entering any link inside a marquee pauses it into manual mode
      band.addEventListener('focusin', function (e) {
        if (e.target.closest('.marquee-viewport a, .marquee-viewport button')) {
          if (!state.userPaused) {
            state.userPaused = true;
            applyManualMode(true);
          }
        }
      });

      // Offscreen pause + scroll-velocity speed coupling
      if (window.ScrollTrigger) {
        var velocityResetTimer = null;
        window.ScrollTrigger.create({
          trigger: band,
          start: 'top bottom+=100',
          end: 'bottom top-=100',
          onToggle: function (self) {
            state.inView = self.isActive;
            if (state.userPaused) return;
            state.tweens.forEach(function (item) {
              if (self.isActive && !document.hidden) {
                item.tween.resume();
              } else {
                item.tween.pause();
              }
            });
          },
          onUpdate: function (self) {
            if (state.userPaused || !state.inView || app.lowEnd || document.hidden) return;
            var velocity = self.getVelocity();
            var scale = window.VscValidators
              ? window.VscValidators.computeVelocityTimeScale(velocity)
              : 1 + Math.min(Math.abs(velocity) / 800, 3);
            var scrollDir = self.direction === -1 ? -1 : 1;

            state.tweens.forEach(function (item) {
              if (state.hoveredTracks.has(item.el)) return;
              item.tween.timeScale(scale * scrollDir);
            });

            if (velocityResetTimer) clearTimeout(velocityResetTimer);
            velocityResetTimer = setTimeout(function () {
              state.tweens.forEach(function (item) {
                if (state.hoveredTracks.has(item.el) || state.userPaused) return;
                window.gsap.to(item.tween, { timeScale: 1, duration: 0.8, ease: 'power2.out', overwrite: true });
              });
            }, 120);
          }
        });
      }

      // Pause when browser tab is hidden
      document.addEventListener('visibilitychange', function () {
        if (state.userPaused) return;
        state.tweens.forEach(function (item) {
          if (document.hidden) {
            item.tween.pause();
          } else if (state.inView) {
            item.tween.resume();
          }
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initMarquees);
})();
