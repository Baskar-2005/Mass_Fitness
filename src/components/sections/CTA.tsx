import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import type { SiteConfig } from '../../data/siteConfig';
import { MagneticButton } from '../ui/MagneticButton';
import { ResilientImage } from '../ui/ResilientImage';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ShinyText } from '../ui/ShinyText';
import { BlurText } from '../ui/BlurText';
import { DecryptedText } from '../ui/DecryptedText';
import { useScrollInView } from '../../hooks/useScrollInView';

interface CTAProps {
  config: SiteConfig;
  onNavigate: (sectionId: string) => void;
}

export const CTA: React.FC<CTAProps> = ({ config, onNavigate }) => {
  const { ref: ctaButtonsRef, isInView } = useScrollInView<HTMLDivElement>({
    threshold: 0.2,
    once: false,
  });

  return (
    <section
      className="relative bg-[#090A0A] text-[#F1F2EF] border-b border-white/10 overflow-hidden"
    >
      {/* Kinetic Brand Marquee Strip */}
      <div className="bg-[#C6FF00] text-[#090A0A] py-3 border-b border-[#090A0A]/15 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 font-display text-lg sm:text-xl tracking-wide uppercase">
          {[...Array(2)].map((_, groupIdx) => (
            <div key={groupIdx} className="flex items-center gap-8 shrink-0">
              <span>BUILT THROUGH DISCIPLINE</span>
              <span aria-hidden="true">·</span>
              <span>STRENGTH HAS NO SHORTCUT</span>
              <span aria-hidden="true">·</span>
              <span>EVERY REP BUILDS YOU</span>
              <span aria-hidden="true">·</span>
              <span>TRAIN HARD. STAY CONSISTENT</span>
              <span aria-hidden="true">·</span>
              <span>MASS FITNESS CUDDALORE</span>
              <span aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Full-Width Call To Action */}
      <div className="relative py-24 lg:py-32">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={config.images.environmentConditioning}
            alt="MASS FITNESS training floor backdrop"
            containerClassName="w-full h-full"
            className="object-cover opacity-30 scale-110"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#090A0A] via-[#090A0A]/85 to-[#090A0A]/75"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
              <DecryptedText text="08. Take The First Step" />
            </p>
            <MaskedHeading
              as="h2"
              text="STOP WAITING."
              highlightText="START TRAINING."
              className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.94] tracking-tight uppercase text-white text-balance"
              interactiveMask
            />
            <p className="text-sm font-mono uppercase tracking-wider">
              <ShinyText
                text="BUILT THROUGH DISCIPLINE. POWERED BY CONSISTENCY."
                variant="lime"
                speed={3.4}
              />
            </p>
            <BlurText
              text="Make today the day you take your fitness journey seriously. Visit us at VIP Garden, behind Nayara Petrol Bunk, Sivanandhapuram, Cuddalore Old Town."
              className="text-base sm:text-lg text-[#F1F2EF]/90 max-w-xl leading-relaxed"
            />

            <div
              ref={ctaButtonsRef}
              style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0px)' : 'translateY(18px)',
                transition: 'opacity 500ms cubic-bezier(0.16, 1, 0.3, 1) 150ms, transform 500ms cubic-bezier(0.16, 1, 0.3, 1) 150ms',
              }}
              className="pt-4 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                variant="primary"
                onClick={() => onNavigate('contact')}
              >
                <span>Join MASS FITNESS</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                href={config.phoneTel}
              >
                <Phone className="w-4 h-4 text-[#C6FF00]" />
                <span>Call Now · {config.phoneDisplay}</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
