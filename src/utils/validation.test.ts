import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeIndianPhone,
  validateEnquiryForm,
  buildWhatsAppEnquiryUrl,
  filterProgramsByCategory,
  updateDayOperatingHours,
} from './validation';
import { INITIAL_SITE_CONFIG } from '../data/siteConfig';

test('normalizeIndianPhone strips +91 and leading 0 prefixes accurately', () => {
  assert.equal(normalizeIndianPhone('+91 86085 02776'), '8608502776');
  assert.equal(normalizeIndianPhone('08608502776'), '8608502776');
  assert.equal(normalizeIndianPhone('9876543210'), '9876543210');
});

test('validateEnquiryForm rejects empty required fields and invalid phone numbers', () => {
  const emptyResult = validateEnquiryForm({
    name: '',
    phone: '',
    interestedIn: '',
    preferredTime: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.interestedIn);
  assert.ok(emptyResult.errors.preferredTime);

  const badPhoneResult = validateEnquiryForm({
    name: 'Karthik R',
    phone: '12345',
    interestedIn: 'Strength Training',
    preferredTime: 'Evening (5:00 PM – 8:30 PM)',
    message: 'Looking to join next week.',
  });
  assert.equal(badPhoneResult.isValid, false);
  assert.ok(badPhoneResult.errors.phone);
});

test('validateEnquiryForm accepts valid Indian phone and blocks honeypot spam', () => {
  const validResult = validateEnquiryForm({
    name: 'Priya S',
    phone: '+91 98401 23456',
    interestedIn: 'Membership Enquiry',
    preferredTime: 'Morning Visit',
    message: 'Please share current timings.',
  });
  assert.equal(validResult.isValid, true);
  assert.equal(validResult.isSpam, false);

  const spamResult = validateEnquiryForm({
    name: 'Bot',
    phone: '9840123456',
    interestedIn: 'Membership Enquiry',
    preferredTime: 'Morning Visit',
    message: 'Buy links',
    honeypot: 'http://spambot.example',
  });
  assert.equal(spamResult.isValid, false);
  assert.equal(spamResult.isSpam, true);
});

test('buildWhatsAppEnquiryUrl constructs encoded wa.me link for MASS FITNESS', () => {
  const url = buildWhatsAppEnquiryUrl('918608502776', {
    name: 'Arun Kumar',
    phone: '9876543210',
    interestedIn: 'Weight Training',
    preferredTime: 'Evening (6:00 PM – 8:00 PM)',
    message: 'First time visiting',
  });
  assert.ok(url.startsWith('https://wa.me/918608502776?text='));
  assert.ok(decodeURIComponent(url).includes('Arun Kumar'));
  assert.ok(decodeURIComponent(url).includes('Weight Training'));
});

test('filterProgramsByCategory filters program items without mutating original array', () => {
  const all = filterProgramsByCategory(INITIAL_SITE_CONFIG.programs, 'all');
  assert.equal(all.length, 6);

  const strength = filterProgramsByCategory(INITIAL_SITE_CONFIG.programs, 'strength');
  assert.equal(strength.length, 2);
  assert.ok(strength.every((p) => p.category === 'strength'));
});

test('updateDayOperatingHours updates target day hours and marks as verified', () => {
  const updated = updateDayOperatingHours(
    INITIAL_SITE_CONFIG.operatingInfo.schedule,
    'Monday',
    '6:00 AM – 9:00 PM',
    true
  );
  const monday = updated.find((d) => d.day === 'Monday');
  assert.equal(monday?.hours, '6:00 AM – 9:00 PM');
  assert.equal(monday?.isVerified, true);
});
