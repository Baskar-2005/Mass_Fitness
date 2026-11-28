import type { ProgramItem, OperatingDay } from '../data/siteConfig';

export interface EnquiryFormInput {
  name: string;
  phone: string;
  interestedIn: string;
  preferredTime: string;
  message: string;
  honeypot?: string;
}

export interface ValidationResult {
  isValid: boolean;
  isSpam: boolean;
  errors: {
    name?: string;
    phone?: string;
    interestedIn?: string;
    preferredTime?: string;
    message?: string;
  };
}

export function normalizeIndianPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateEnquiryForm(input: EnquiryFormInput): ValidationResult {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return {
      isValid: false,
      isSpam: true,
      errors: {},
    };
  }

  const errors: ValidationResult['errors'] = {};
  const trimmedName = input.name.trim();
  const normalizedPhone = normalizeIndianPhone(input.phone);

  if (!trimmedName) {
    errors.name = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!input.phone.trim()) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!input.interestedIn.trim()) {
    errors.interestedIn = 'Please select what you are interested in.';
  }

  if (!input.preferredTime.trim()) {
    errors.preferredTime = 'Please select a preferred time to visit.';
  }

  if (input.message && input.message.trim().length > 500) {
    errors.message = 'Message must be 500 characters or fewer.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    isSpam: false,
    errors,
  };
}

export function buildWhatsAppEnquiryUrl(
  whatsappNumber: string,
  input: EnquiryFormInput
): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  const lines = [
    'Hello MASS FITNESS (Cuddalore),',
    '',
    `Name: ${input.name.trim()}`,
    `Phone: ${input.phone.trim()}`,
    `Interested In: ${input.interestedIn.trim()}`,
    `Preferred Time to Visit: ${input.preferredTime.trim()}`,
  ];

  if (input.message.trim()) {
    lines.push(`Message: ${input.message.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

export function filterProgramsByCategory(
  programs: ProgramItem[],
  category: 'all' | 'strength' | 'conditioning' | 'coaching'
): ProgramItem[] {
  if (category === 'all') {
    return programs;
  }
  return programs.filter((item) => item.category === category);
}

export function updateDayOperatingHours(
  schedule: OperatingDay[],
  targetDay: string,
  newHours: string,
  markVerified = true
): OperatingDay[] {
  const cleaned = newHours.trim();
  if (!cleaned) return schedule;
  return schedule.map((entry) =>
    entry.day.toLowerCase() === targetDay.toLowerCase()
      ? { ...entry, hours: cleaned, isVerified: markVerified }
      : entry
  );
}
