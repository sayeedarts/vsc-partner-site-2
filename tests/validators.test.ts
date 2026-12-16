import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const validators = require('../public/assets/js/validators.js');

test('validateFullName accepts valid names and rejects short/empty strings', () => {
  assert.equal(validators.validateFullName('Ravi Anjankar'), true);
  assert.equal(validators.validateFullName('  AB  '), true);
  assert.equal(validators.validateFullName('A'), false);
  assert.equal(validators.validateFullName('   '), false);
});

test('validateIndianMobile enforces Indian 10-digit numbers with optional +91 prefix', () => {
  assert.equal(validators.validateIndianMobile('8657716161'), true);
  assert.equal(validators.validateIndianMobile('+91 8657716161'), true);
  assert.equal(validators.validateIndianMobile('+91-9876543210'), true);
  assert.equal(validators.validateIndianMobile('5123456789'), false);
  assert.equal(validators.validateIndianMobile('987654321'), false);
  assert.equal(validators.validateIndianMobile('not-a-phone'), false);
});

test('validateEnquiryForm validates required fields and rejects honeypot submissions', () => {
  const emptyResult = validators.validateEnquiryForm({
    fullName: '',
    mobile: '',
    loanType: '',
    consent: false,
    website: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.equal(emptyResult.isSpam, false);
  assert.equal(Object.keys(emptyResult.errors).length, 4);

  const spamResult = validators.validateEnquiryForm({
    fullName: 'Valid User',
    mobile: '9876543210',
    loanType: 'Working Capital',
    consent: true,
    website: 'https://spam.example.com',
  });
  assert.equal(spamResult.valid, false);
  assert.equal(spamResult.isSpam, true);

  const validResult = validators.validateEnquiryForm({
    fullName: 'Sandeep Maheshwari',
    mobile: '+91 8657716161',
    loanType: 'Project Loan',
    consent: true,
    website: '',
  });
  assert.equal(validResult.valid, true);
  assert.equal(validResult.isSpam, false);
  assert.deepEqual(validResult.errors, {});
});

test('computeVelocityTimeScale clamps marquee scroll velocity multiplier between 1 and 4', () => {
  assert.equal(validators.computeVelocityTimeScale(0), 1);
  assert.equal(validators.computeVelocityTimeScale(800), 2);
  assert.equal(validators.computeVelocityTimeScale(-1600), 3);
  assert.equal(validators.computeVelocityTimeScale(99999), 4);
});

test('computeScrollTargetForIndex maps pinned index progress accurately', () => {
  assert.equal(validators.computeScrollTargetForIndex(1000, 2000, 0, 11), 1000);
  assert.equal(validators.computeScrollTargetForIndex(1000, 2000, 5, 11), 1500);
  assert.equal(validators.computeScrollTargetForIndex(1000, 2000, 10, 11), 2000);
});

test('formatCounter pads single digits cleanly', () => {
  assert.equal(validators.formatCounter(0, 5), '01 / 05');
  assert.equal(validators.formatCounter(2, 11), '03 / 11');
  assert.equal(validators.formatCounter(10, 11), '11 / 11');
});
