import React, { useState, useEffect } from 'react';
import {
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Edit3,
  ExternalLink,
} from 'lucide-react';
import type { SiteConfig } from '../../data/siteConfig';
import {
  validateEnquiryForm,
  buildWhatsAppEnquiryUrl,
  type EnquiryFormInput,
  type ValidationResult,
} from '../../utils/validation';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ShinyText } from '../ui/ShinyText';
import { BlurText } from '../ui/BlurText';
import { DecryptedText } from '../ui/DecryptedText';
import { SpotlightCard } from '../ui/SpotlightCard';

interface ContactProps {
  config: SiteConfig;
  prefilledInterest: string;
  onOpenOwnerStudio: () => void;
}

export interface SubmittedEnquiryRecord extends EnquiryFormInput {
  id: string;
  submittedAt: string;
  whatsappDispatchUrl: string;
}

export const Contact: React.FC<ContactProps> = ({
  config,
  prefilledInterest,
  onOpenOwnerStudio,
}) => {
  const [formData, setFormData] = useState<EnquiryFormInput>({
    name: '',
    phone: '',
    interestedIn: prefilledInterest || 'Membership Enquiry',
    preferredTime: 'Evening (5:00 PM – 9:00 PM)',
    message: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<ValidationResult['errors']>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedEnquiryRecord | null>(null);
  const [recentEnquiries, setRecentEnquiries] = useState<SubmittedEnquiryRecord[]>([]);
  const [showLiveMapEmbed, setShowLiveMapEmbed] = useState(false);

  useEffect(() => {
    if (prefilledInterest) {
      setFormData((prev) => ({ ...prev, interestedIn: prefilledInterest }));
      setSubmittedRecord(null);
    }
  }, [prefilledInterest]);

  const handleChange = (
    field: keyof EnquiryFormInput,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof ValidationResult['errors']]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateEnquiryForm(formData);

    if (validation.isSpam) {
      return;
    }

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      const whatsappDispatchUrl = buildWhatsAppEnquiryUrl(
        config.whatsappNumber,
        formData
      );
      const record: SubmittedEnquiryRecord = {
        ...formData,
        id: `ENQ-${Date.now().toString().slice(-5)}`,
        submittedAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        whatsappDispatchUrl,
      };
      setSubmittedRecord(record);
      setRecentEnquiries((prev) => [record, ...prev.slice(0, 4)]);
      setIsSubmitting(false);
    }, 180);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#090A0A] text-[#F1F2EF] py-20 lg:py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
              <DecryptedText text="09. Contact & Location" />
            </p>
            <MaskedHeading
              as="h2"
              text="VISIT MASS FITNESS"
              highlightText="IN CUDDALORE."
              className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-white text-balance"
              interactiveMask
            />
          </div>
          <BlurText
            text="Located behind Nayara Petrol Bunk at VIP Garden, Sivanandhapuram, Cuddalore Old Town. Call, message on WhatsApp, or prepare your visit enquiry below."
            className="text-sm text-[#B8BCBA] max-w-md leading-relaxed"
          />
        </div>

        {/* Main 12-Column Contact & Location Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left 6 Columns: Verified Address, Direct Actions, Editable Hours & Map */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            {/* Verified Address & Direct Buttons */}
            <SpotlightCard
              index={0}
              className="p-6 sm:p-8 bg-[#151818] border border-white/15 space-y-6"
            >
              <div className="space-y-2">
                <p className="text-xs font-mono uppercase text-[#C6FF00]">
                  <ShinyText text="Verified Gym Location" variant="lime" speed={3.5} />
                </p>
                <h3 className="font-display text-3xl uppercase text-white">
                  {config.brandName}
                </h3>
                <address className="not-italic text-sm text-[#F1F2EF]/90 leading-relaxed space-y-0.5">
                  <p>{config.address.line1},</p>
                  <p>{config.address.line2},</p>
                  <p>{config.address.locality},</p>
                  <p>
                    {config.address.city}, {config.address.state} – {config.address.postalCode},{' '}
                    {config.address.country}.
                  </p>
                </address>
              </div>

              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={config.phoneTel}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold bg-[#090A0A] text-white border border-white/20 hover:border-[#C6FF00] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C6FF00]" />
                  <span>{config.phoneDisplay}</span>
                </a>

                <a
                  href={config.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38] transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={config.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold bg-[#090A0A] text-white border border-white/20 hover:border-[#C6FF00] transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C6FF00]" />
                  <span>Directions</span>
                </a>
              </div>
            </SpotlightCard>

            {/* Editable Operating Hours Table */}
            <div className="p-6 sm:p-8 bg-[#151818] border border-white/15 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C6FF00]" />
                  <h3 className="font-display text-2xl uppercase text-white">
                    Operating Hours
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onOpenOwnerStudio}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[#C6FF00] border border-[#C6FF00]/40 hover:bg-[#C6FF00] hover:text-[#090A0A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Hours</span>
                </button>
              </div>

              <p className="text-xs text-[#B8BCBA] leading-relaxed">
                {config.operatingInfo.disclaimer}
              </p>

              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                {config.operatingInfo.schedule.map((item) => (
                  <div
                    key={item.day}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-semibold text-white">{item.day}</span>
                    <div className="flex items-center gap-2 font-mono tabular-nums">
                      <span
                        className={
                          item.isVerified ? 'text-[#C6FF00] font-semibold' : 'text-[#B8BCBA]'
                        }
                      >
                        {item.hours}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Maps Location Card & On-Demand Embed */}
            <div className="bg-[#151818] border border-white/15 overflow-hidden" id="location-map-card">
              <div className="p-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#B8BCBA]">
                  Sivanandhapuram, Cuddalore Old Town – 607003
                </span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setShowLiveMapEmbed((prev) => !prev)}
                    className="font-mono text-[#C6FF00] hover:underline cursor-pointer"
                  >
                    {showLiveMapEmbed ? 'Show Landmark Map' : 'Load Live Map Embed'}
                  </button>
                  <a
                    href={config.googleMapsListingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#F1F2EF] hover:text-[#C6FF00] underline underline-offset-4"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="w-full h-60 bg-[#090A0A] relative">
                {showLiveMapEmbed ? (
                  <iframe
                    title="MASS FITNESS Location Map - Sivanandhapuram, Cuddalore Old Town"
                    src={config.googleMapsEmbedUrl}
                    className="w-full h-full border-0 grayscale contrast-125 opacity-90"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#090A0A] via-[#121515] to-[#1a1f1f] relative overflow-hidden">
                    {/* Architectural Grid Lines */}
                    <svg
                      className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <defs>
                        <pattern id="cuddalore-grid" width="36" height="36" patternUnits="userSpaceOnUse">
                          <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#C6FF00" strokeWidth="0.6" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#cuddalore-grid)" />
                      <path
                        d="M 0 140 Q 180 120 340 90 T 680 60"
                        fill="none"
                        stroke="#777E80"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                    </svg>

                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs font-mono uppercase text-[#C6FF00]">
                          Landmark Guide · Cuddalore Old Town
                        </p>
                        <p className="font-display text-xl uppercase text-white">
                          27, VIP Garden · Behind Nayara Petrol Bunk
                        </p>
                      </div>
                      <span className="inline-flex items-center justify-center w-9 h-9 bg-[#C6FF00] text-[#090A0A]">
                        <MapPin className="w-5 h-5" />
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                      <span className="text-xs text-[#B8BCBA] font-mono">
                        Sivanandhapuram · PIN 607003 · Tamil Nadu
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setShowLiveMapEmbed(true)}
                          className="px-3 py-1.5 text-xs font-semibold bg-[#151818] text-white border border-white/20 hover:border-[#C6FF00] cursor-pointer"
                        >
                          Interactive Embed
                        </button>
                        <a
                          href={config.googleMapsDirectionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38]"
                        >
                          Navigate Now
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right 6 Columns: Validated Membership & Visit Enquiry Form */}
          <div className="lg:col-span-6 p-6 sm:p-10 bg-[#151818] border border-white/15 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
                  Direct Enquiry Workflow
                </p>
                <h3 className="font-display text-3xl sm:text-4xl uppercase text-white">
                  SEND AN ENQUIRY OR PLAN A VISIT.
                </h3>
                <p className="text-xs sm:text-sm text-[#B8BCBA] leading-relaxed">
                  Complete your details below. Your enquiry is validated and formatted into a ready-to-send WhatsApp message directly to MASS FITNESS ({config.phoneDisplay}).
                </p>
              </div>

              {submittedRecord ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-6 bg-[#090A0A] border border-[#C6FF00] space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#C6FF00] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-xs font-mono text-[#C6FF00] uppercase">
                        Enquiry Prepared · Reference {submittedRecord.id}
                      </p>
                      <h4 className="font-display text-2xl uppercase text-white">
                        Ready to Send to MASS FITNESS Front Desk
                      </h4>
                      <p className="text-xs text-[#B8BCBA] leading-relaxed">
                        We never show fake backend delivery. Click below to open WhatsApp with your validated details pre-addressed to {config.phoneDisplay}, or call the front desk directly.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-[#151818] border border-white/10 text-xs space-y-1.5 font-mono">
                    <p>
                      <span className="text-[#777E80]">Name:</span>{' '}
                      <span className="text-white">{submittedRecord.name}</span>
                    </p>
                    <p>
                      <span className="text-[#777E80]">Phone:</span>{' '}
                      <span className="text-white">{submittedRecord.phone}</span>
                    </p>
                    <p>
                      <span className="text-[#777E80]">Interested In:</span>{' '}
                      <span className="text-[#C6FF00]">{submittedRecord.interestedIn}</span>
                    </p>
                    <p>
                      <span className="text-[#777E80]">Preferred Visit Time:</span>{' '}
                      <span className="text-white">{submittedRecord.preferredTime}</span>
                    </p>
                    {submittedRecord.message && (
                      <p>
                        <span className="text-[#777E80]">Message:</span>{' '}
                        <span className="text-white">{submittedRecord.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={submittedRecord.whatsappDispatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38] transition-colors whitespace-nowrap"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp Now</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="py-3.5 px-4 text-xs font-semibold bg-[#151818] text-white border border-white/20 hover:border-[#C6FF00] cursor-pointer whitespace-nowrap"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field for spam protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website-url-hp">Leave this field blank</label>
                    <input
                      id="website-url-hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.honeypot}
                      onChange={(e) => handleChange('honeypot', e.target.value)}
                    />
                  </div>

                  {/* Field 1: Full Name */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-mono uppercase text-[#F1F2EF] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      placeholder="e.g. Karthik Raman"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`w-full px-4 py-3 text-sm bg-[#090A0A] border text-white placeholder-[#777E80] focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-white/15 focus:border-[#C6FF00]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Field 2: Phone Number */}
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-mono uppercase text-[#F1F2EF] mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`w-full px-4 py-3 text-sm bg-[#090A0A] border text-white placeholder-[#777E80] focus:outline-none transition-colors font-mono ${
                        errors.phone
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-white/15 focus:border-[#C6FF00]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        role="alert"
                        className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Field 3 & 4: Interested In + Preferred Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-interest"
                        className="block text-xs font-mono uppercase text-[#F1F2EF] mb-1.5"
                      >
                        Interested In *
                      </label>
                      <select
                        id="enquiry-interest"
                        value={formData.interestedIn}
                        onChange={(e) => handleChange('interestedIn', e.target.value)}
                        className="w-full px-3.5 py-3 text-sm bg-[#090A0A] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                      >
                        <option value="Membership Enquiry">Membership Enquiry</option>
                        <option value="Strength Training">Strength Training</option>
                        <option value="Weight Training">Weight Training</option>
                        <option value="General Fitness">General Fitness</option>
                        <option value="Cardio Training">Cardio Training</option>
                        <option value="Functional Training">Functional Training</option>
                        <option value="Personal Training">Personal Training</option>
                        <option value="Available Timings & Visit">Available Timings &amp; Visit</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-time"
                        className="block text-xs font-mono uppercase text-[#F1F2EF] mb-1.5"
                      >
                        Preferred Time to Visit *
                      </label>
                      <select
                        id="enquiry-time"
                        value={formData.preferredTime}
                        onChange={(e) => handleChange('preferredTime', e.target.value)}
                        className="w-full px-3.5 py-3 text-sm bg-[#090A0A] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                      >
                        <option value="Evening (5:00 PM – 9:00 PM)">
                          Evening (5:00 PM – 9:00 PM)
                        </option>
                        <option value="Morning Session">
                          Morning Session
                        </option>
                        <option value="Sunday Morning (From 7:00 AM)">
                          Sunday Morning (From 7:00 AM)
                        </option>
                        <option value="Call Me Before Visiting">
                          Call Me Before Visiting
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Field 5: Message */}
                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-mono uppercase text-[#F1F2EF] mb-1.5"
                    >
                      Message or Questions (Optional)
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={3}
                      placeholder="Share your fitness goals, experience level, or questions about timings..."
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#090A0A] border border-white/15 text-white placeholder-[#777E80] focus:border-[#C6FF00] focus:outline-none resize-none"
                    />
                    {errors.message && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 text-sm font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {isSubmitting
                        ? 'Validating Enquiry...'
                        : 'Prepare & Send Membership Enquiry'}
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Session Enquiry Log (Shows Verified Submissions in Current Session) */}
            {recentEnquiries.length > 0 && (
              <div className="mt-8 pt-6 border-t border-white/10 space-y-2">
                <p className="text-xs font-mono uppercase text-[#777E80]">
                  Recent Enquiries Prepared This Session ({recentEnquiries.length})
                </p>
                <div className="space-y-2">
                  {recentEnquiries.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 bg-[#090A0A] border border-white/10 flex items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-mono text-[#C6FF00]">{item.id}</span> ·{' '}
                        <span className="text-white font-medium">{item.name}</span> ·{' '}
                        <span className="text-[#B8BCBA]">{item.interestedIn}</span>
                      </div>
                      <a
                        href={item.whatsappDispatchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#C6FF00] hover:underline whitespace-nowrap"
                      >
                        Open WhatsApp
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
