import React, { useState } from 'react';
import { MessageSquare, ArrowRight, PlusCircle } from 'lucide-react';
import type { SiteConfig } from '../../data/siteConfig';
import { MagneticButton } from '../ui/MagneticButton';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ShinyText } from '../ui/ShinyText';
import { BlurText } from '../ui/BlurText';
import { DecryptedText } from '../ui/DecryptedText';
import { SpotlightCard } from '../ui/SpotlightCard';

interface MembershipProps {
  config: SiteConfig;
  onSelectTopicForForm: (topicTitle: string) => void;
  onOpenOwnerStudio: () => void;
}

export const Membership: React.FC<MembershipProps> = ({
  config,
  onSelectTopicForForm,
  onOpenOwnerStudio,
}) => {
  const [selectedGoal, setSelectedGoal] = useState('Strength & Muscle Development');
  const [selectedSessionWindow, setSelectedSessionWindow] = useState('Morning Session');

  const quickWhatsAppUrl = () => {
    const msg = encodeURIComponent(
      `Hello MASS FITNESS, I would like to enquire about membership details.\nPrimary Goal: ${selectedGoal}\nPreferred Timing: ${selectedSessionWindow}`
    );
    return `https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${msg}`;
  };

  return (
    <section
      id="membership"
      className="scroll-mt-16 bg-[#090A0A] text-[#F1F2EF] py-20 lg:py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
              <DecryptedText text="06. Membership & Enquiry" />
            </p>
            <MaskedHeading
              as="h2"
              text="YOUR FITNESS JOURNEY"
              highlightText="STARTS HERE."
              className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-white text-balance"
              interactiveMask
            />
          </div>
          <BlurText
            text="Connect directly with MASS FITNESS for current membership durations, batch timings, and walk-in orientation details."
            className="text-sm text-[#B8BCBA] max-w-md leading-relaxed"
          />
        </div>

        {/* Optional Confirmed Membership Plans (When Added by Owner) */}
        {config.confirmedPlans.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
              Confirmed Membership Plans
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {config.confirmedPlans.map((plan, idx) => (
                <SpotlightCard
                  key={plan.id}
                  index={idx}
                  enableTilt
                  className="p-6 bg-[#151818] border border-[#C6FF00]/50 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-2">
                    <p className="text-xs font-mono text-[#B8BCBA] uppercase">
                      {plan.duration}
                    </p>
                    <h4 className="font-display text-2xl uppercase text-white">
                      {plan.name}
                    </h4>
                    <p className="font-mono text-2xl font-semibold text-[#C6FF00] tabular-nums">
                      {plan.priceText}
                    </p>
                    {plan.notes && (
                      <p className="text-xs text-[#B8BCBA] pt-2">{plan.notes}</p>
                    )}
                  </div>
                  <a
                    href={`https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
                      `Hi MASS FITNESS, I am interested in the ${plan.name} (${plan.duration} - ${plan.priceText}) membership plan.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38] transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </SpotlightCard>
              ))}
            </div>
          </div>
        )}

        {/* 4 Enquiry Topic Cards + Instant WhatsApp Customizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: 4 Topic Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {config.membershipTopics.map((topic, idx) => {
              const waLink = `https://wa.me/${config.whatsappNumber.replace(
                /\D/g,
                ''
              )}?text=${encodeURIComponent(topic.whatsappPrompt)}`;

              return (
                <SpotlightCard
                  key={topic.id}
                  index={idx}
                  enableTilt
                  className="p-6 bg-[#151818] border border-white/15 hover:border-[#C6FF00] transition-colors flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <span className="font-mono text-xs text-[#C6FF00]">
                      {topic.index}. <ShinyText text="Enquiry Topic" variant="lime" speed={3.6} />
                    </span>
                    <MaskedHeading
                      as="h3"
                      text={topic.title}
                      className="font-display text-2xl tracking-tight uppercase text-white"
                    />
                    <p className="text-xs sm:text-sm text-[#B8BCBA] leading-relaxed">
                      {topic.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6FF00] hover:underline whitespace-nowrap"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Ask via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectTopicForForm(topic.title)}
                      className="inline-flex items-center gap-1 text-xs text-[#F1F2EF] hover:text-[#C6FF00] cursor-pointer whitespace-nowrap"
                    >
                      <span>Use Form</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Right 5 Cols: Interactive Direct Membership Enquiry Builder */}
          <SpotlightCard
            index={4}
            className="lg:col-span-5 p-6 sm:p-8 bg-[#151818] border border-white/15 flex flex-col justify-between gap-8"
          >
            <div className="space-y-4">
              <p className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
                <ShinyText text="Direct Front-Desk Dispatch" variant="lime" speed={3.2} />
              </p>
              <MaskedHeading
                as="h3"
                text="REQUEST CURRENT MEMBERSHIP DETAILS."
                className="font-display text-3xl tracking-tight uppercase text-white"
              />
              <p className="text-xs sm:text-sm text-[#B8BCBA] leading-relaxed">
                Select your primary focus and preferred training time to send an instant enquiry to MASS FITNESS on WhatsApp ({config.phoneDisplay}).
              </p>

              <div className="space-y-4 pt-2">
                <div>
                  <label
                    htmlFor="quick-goal-select"
                    className="block text-xs font-mono text-[#B8BCBA] mb-1.5"
                  >
                    1. Your Primary Fitness Goal
                  </label>
                  <select
                    id="quick-goal-select"
                    value={selectedGoal}
                    onChange={(e) => setSelectedGoal(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#090A0A] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                  >
                    <option value="Strength & Muscle Development">
                      Strength &amp; Muscle Development
                    </option>
                    <option value="General Fitness & Weight Management">
                      General Fitness &amp; Weight Management
                    </option>
                    <option value="Cardio & Endurance Conditioning">
                      Cardio &amp; Endurance Conditioning
                    </option>
                    <option value="Personal Training Enquiry">
                      Personal Training Enquiry
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quick-window-select"
                    className="block text-xs font-mono text-[#B8BCBA] mb-1.5"
                  >
                    2. Preferred Training Window
                  </label>
                  <select
                    id="quick-window-select"
                    value={selectedSessionWindow}
                    onChange={(e) => setSelectedSessionWindow(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#090A0A] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                  >
                    <option value="Morning Session">Morning Session</option>
                    <option value="Evening Session (Closes 9:00 PM)">
                      Evening Session (Closes 9:00 PM)
                    </option>
                    <option value="Sunday Morning (Opens 7:00 AM)">
                      Sunday Morning (Opens 7:00 AM)
                    </option>
                    <option value="Flexible / Need Schedule Info">
                      Flexible / Need Schedule Info
                    </option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <MagneticButton
                href={quickWhatsAppUrl()}
                external
                variant="primary"
                className="w-full"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Enquire About Membership</span>
              </MagneticButton>

              <button
                type="button"
                onClick={onOpenOwnerStudio}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs text-[#B8BCBA] hover:text-[#C6FF00] transition-colors cursor-pointer"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Gym Owner? Add Confirmed Rate Cards</span>
              </button>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
