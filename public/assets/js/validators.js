/* Pure validation & motion-math helpers (browser global + Node export for unit testing) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.VscValidators = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var INDIAN_MOBILE_REGEX = /^(\+91[\s-]?)?[6-9]\d{9}$/;

  function validateFullName(value) {
    return typeof value === 'string' && value.trim().length >= 2;
  }

  function validateIndianMobile(value) {
    if (typeof value !== 'string') return false;
    return INDIAN_MOBILE_REGEX.test(value.trim());
  }

  function validateEnquiryForm(data) {
    var payload = data || {};
    var website = typeof payload.website === 'string' ? payload.website.trim() : '';
    if (website.length > 0) {
      return { valid: false, isSpam: true, errors: {} };
    }

    var errors = {};
    if (!validateFullName(payload.fullName)) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!validateIndianMobile(payload.mobile)) {
      errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!payload.loanType || String(payload.loanType).trim() === '') {
      errors.loanType = 'Please select the loan type you need.';
    }
    if (!payload.consent) {
      errors.consent = 'Please confirm that we may call you about your enquiry.';
    }

    return {
      valid: Object.keys(errors).length === 0,
      isSpam: false,
      errors: errors
    };
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function computeVelocityTimeScale(velocity) {
    var v = typeof velocity === 'number' && isFinite(velocity) ? Math.abs(velocity) : 0;
    return 1 + clamp(v / 800, 0, 3);
  }

  function computeScrollTargetForIndex(start, end, index, count) {
    if (count <= 1) return start;
    var safeIndex = clamp(index, 0, count - 1);
    return start + (safeIndex / (count - 1)) * (end - start);
  }

  function formatCounter(index, total) {
    var current = clamp(index + 1, 1, total);
    var pad = function (n) {
      return n < 10 ? '0' + n : String(n);
    };
    return pad(current) + ' / ' + pad(total);
  }

  return {
    INDIAN_MOBILE_REGEX: INDIAN_MOBILE_REGEX,
    validateFullName: validateFullName,
    validateIndianMobile: validateIndianMobile,
    validateEnquiryForm: validateEnquiryForm,
    clamp: clamp,
    computeVelocityTimeScale: computeVelocityTimeScale,
    computeScrollTargetForIndex: computeScrollTargetForIndex,
    formatCounter: formatCounter
  };
});
