/* Enquiry Form Component (Section 13): validation, prefill pulse, honeypot, loading, success, error/retry */
(function () {
  'use strict';

  function initEnquiryForm() {
    var app = window.VscApp || {};
    var validators = window.VscValidators;
    var form = document.getElementById('vsc-enquiry-form');
    var successBox = document.getElementById('vsc-form-success');
    var successHeading = document.getElementById('vsc-success-heading');
    var liveSummary = document.getElementById('form-live-summary');
    var errorBanner = document.getElementById('form-error-banner');
    var retryBtn = document.getElementById('form-retry-btn');
    var submitBtn = document.getElementById('vsc-submit-btn');
    var focusBtn = document.getElementById('enquiry-focus-btn');

    if (!form || !validators) return;

    var fields = {
      fullName: document.getElementById('vsc-name'),
      mobile: document.getElementById('vsc-mobile'),
      loanType: document.getElementById('vsc-loan-type'),
      businessType: document.getElementById('vsc-business-type'),
      amount: document.getElementById('vsc-amount'),
      city: document.getElementById('vsc-city'),
      consent: document.getElementById('vsc-consent'),
      website: document.getElementById('vsc-website')
    };

    var errorEls = {
      fullName: document.getElementById('vsc-name-error'),
      mobile: document.getElementById('vsc-mobile-error'),
      loanType: document.getElementById('vsc-loan-type-error'),
      consent: document.getElementById('vsc-consent-error')
    };

    if (focusBtn && fields.fullName) {
      focusBtn.addEventListener('click', function () {
        fields.fullName.focus();
      });
    }

    function pulseField(el) {
      if (!el) return;
      el.classList.remove('vsc-field--prefilled');
      void el.offsetWidth;
      el.classList.add('vsc-field--prefilled');
    }

    app.prefillEnquiry = function (opts) {
      var data = opts || {};
      if (data.loan && fields.loanType) {
        fields.loanType.value = data.loan;
        setFieldError('loanType', '');
        pulseField(fields.loanType);
      }
      if (data.business && fields.businessType) {
        fields.businessType.value = data.business;
        pulseField(fields.businessType);
      }
    };

    function getFormData() {
      return {
        fullName: fields.fullName ? fields.fullName.value : '',
        mobile: fields.mobile ? fields.mobile.value : '',
        loanType: fields.loanType ? fields.loanType.value : '',
        businessType: fields.businessType ? fields.businessType.value : '',
        amount: fields.amount ? fields.amount.value : '',
        city: fields.city ? fields.city.value : '',
        consent: fields.consent ? fields.consent.checked : false,
        website: fields.website ? fields.website.value : ''
      };
    }

    function setFieldError(key, message) {
      var input = fields[key];
      var errEl = errorEls[key];
      var hasError = Boolean(message);
      if (input) {
        input.setAttribute('aria-invalid', hasError ? 'true' : 'false');
      }
      if (errEl) {
        errEl.classList.toggle('is-visible', hasError);
      }
    }

    function validateSingle(key) {
      var result = validators.validateEnquiryForm(getFormData());
      setFieldError(key, result.errors[key] || '');
    }

    ['fullName', 'mobile', 'loanType', 'consent'].forEach(function (key) {
      var el = fields[key];
      if (!el) return;
      var evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'blur';
      el.addEventListener(evt, function () {
        validateSingle(key);
      });
      if (el.tagName === 'INPUT' && el.type !== 'checkbox') {
        el.addEventListener('input', function () {
          if (el.getAttribute('aria-invalid') === 'true') {
            validateSingle(key);
          }
        });
      }
    });

    function setLoading(loading) {
      if (submitBtn) {
        submitBtn.classList.toggle('is-loading', loading);
        submitBtn.disabled = loading;
        submitBtn.setAttribute('aria-busy', loading ? 'true' : 'false');
      }
      Object.keys(fields).forEach(function (key) {
        var el = fields[key];
        if (!el || key === 'website') return;
        if (el.tagName === 'SELECT' || el.type === 'checkbox') {
          el.disabled = loading;
        } else {
          el.readOnly = loading;
        }
      });
    }

    function showSuccess() {
      if (errorBanner) errorBanner.hidden = true;
      if (liveSummary) liveSummary.hidden = true;

      if (window.gsap && !app.prefersReduced) {
        window.gsap.to(form, {
          autoAlpha: 0,
          duration: 0.25,
          onComplete: function () {
            form.hidden = true;
            if (successBox) {
              successBox.hidden = false;
              window.gsap.fromTo(successBox, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4 });
              if (successHeading) successHeading.focus();
            }
          }
        });
      } else {
        form.hidden = true;
        if (successBox) {
          successBox.hidden = false;
          if (successHeading) successHeading.focus();
        }
      }
    }

    function showErrorBanner() {
      if (errorBanner) {
        errorBanner.hidden = false;
        errorBanner.scrollIntoView({ behavior: app.prefersReduced ? 'auto' : 'smooth', block: 'nearest' });
      }
    }

    function submitPayload(payload) {
      setLoading(true);
      if (errorBanner) errorBanner.hidden = true;

      var endpoint = form.getAttribute('data-endpoint') || '';
      var forceError = window.location.search.indexOf('simulateError=1') !== -1;

      if (forceError) {
        setTimeout(function () {
          setLoading(false);
          showErrorBanner();
        }, 450);
        return;
      }

      if (!endpoint || endpoint === 'PLACEHOLDER') {
        // PLACEHOLDER: no backend supplied yet; preview-safe async completion
        setTimeout(function () {
          setLoading(false);
          showSuccess();
        }, 450);
        return;
      }

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: payload.fullName.trim(),
          mobile: payload.mobile.trim(),
          loanType: payload.loanType,
          businessType: payload.businessType,
          amount: payload.amount.trim(),
          city: payload.city.trim(),
          consent: payload.consent
        })
      })
        .then(function (res) {
          setLoading(false);
          if (res.ok) {
            showSuccess();
          } else {
            showErrorBanner();
          }
        })
        .catch(function () {
          setLoading(false);
          showErrorBanner();
        });
    }

    function handleSubmit(e) {
      if (e) e.preventDefault();
      var data = getFormData();
      var result = validators.validateEnquiryForm(data);

      // Reject honeypot silently
      if (result.isSpam) {
        return;
      }

      var errorKeys = ['fullName', 'mobile', 'loanType', 'consent'];
      var firstInvalid = null;
      var count = 0;

      errorKeys.forEach(function (key) {
        var msg = result.errors[key] || '';
        setFieldError(key, msg);
        if (msg) {
          count += 1;
          if (!firstInvalid && fields[key]) {
            firstInvalid = fields[key];
          }
        }
      });

      if (!result.valid) {
        if (liveSummary) {
          liveSummary.textContent = 'Please fix ' + count + (count === 1 ? ' field' : ' fields') + ' before submitting.';
          liveSummary.hidden = false;
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (liveSummary) {
        liveSummary.hidden = true;
        liveSummary.textContent = '';
      }

      submitPayload(data);
    }

    form.addEventListener('submit', handleSubmit);
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        handleSubmit();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initEnquiryForm);
})();
