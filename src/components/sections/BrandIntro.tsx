import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { SiteConfig } from '../../data/siteConfig';
import { ResilientImage } from '../ui/ResilientImage';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ShinyText } from '../ui/ShinyText';
import { BlurText } from '../ui/BlurText';
import { DecryptedText } from '../ui/DecryptedText';
import { SpotlightCard } from '../ui/SpotlightCard';

interface BrandIntroProps {
  config: SiteConfig;
  onNavigate: (sectionId: string) => void;
}

export const BrandIntro: React.FC<BrandIntroProps> = ({ config, onNavigate }) => {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-[#F1F2EF] text-[#090A0A] py-20 lg:py-28 border-b border-[#090A0A]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#151818]/70">
                <DecryptedText text="01. Brand Philosophy" />
                <span aria-hidden="true">·</span>
                <span>{config.brandName} Cuddalore</span>
              </div>

              <MaskedHeading
                as="h2"
                text="STRENGTH IS A"
                highlightText="LIFESTYLE."
                highlightClassName="bg-[#090A0A] text-[#C6FF00] px-2.5 py-0.5"
                className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.96] tracking-tight uppercase text-[#090A0A] text-balance"
                interactiveMask={false}
              />

              <BlurText
                text={`Fitness is built through consistency, commitment, and the decision to keep moving forward. ${config.brandName} is a place to focus on your goals and make every session count.`}
                className="text-base sm:text-lg text-[#151818]/85 leading-relaxed max-w-2xl"
              />
            </div>

            {/* 4 Supporting Brand Statements Grid with SpotlightCard */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#090A0A]/15">
              {config.supportingStatements.map((statement, index) => (
                <SpotlightCard
                  key={statement}
                  index={index}
                  spotlightColor="rgba(9, 10, 10, 0.08)"
                  enableTilt
                  className="p-5 bg-white border border-[#090A0A]/15 hover:border-[#090A0A] transition-colors flex flex-col justify-between gap-3"
                >
                  <span className="font-mono text-xs font-semibold text-[#151818]/60 tabular-nums">
                    0{index + 1}. Principle
                  </span>
                  <p className="font-display text-xl sm:text-2xl tracking-tight uppercase text-[#090A0A]">
                    <ShinyText
                      text={statement}
                      variant="dark-lime"
                      speed={4 + index * 0.4}
                    />
                  </p>
                </SpotlightCard>
              ))}
            </div>

            {/* Direct Action Link */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#090A0A]/15">
              <p className="text-xs font-mono text-[#151818]/75">
                27, VIP Garden, behind Nayara Petrol Bunk, Sivanandhapuram, Cuddalore Old Town
              </p>
              <button
                type="button"
                onClick={() => onNavigate('programs')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#090A0A] hover:text-[#151818] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Training Focus</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Full-Height Gym Photograph with Scroll Spotlight Reveal */}
          <SpotlightCard
            index={2}
            className="lg:col-span-5 flex flex-col border border-[#090A0A]/15 bg-[#090A0A] overflow-hidden group"
          >
            <div className="relative flex-1 min-h-[420px] lg:h-full">
              <ResilientImage
                src={config.images.brandIntro}
                alt="Focused athlete preparing for a barbell lift with chalked hands"
                containerClassName="w-full h-full min-h-[420px]"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0A]/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-[#F1F2EF]">
                <p className="font-mono text-xs text-[#C6FF00] uppercase">
                  Core Message
                </p>
                <p className="font-display text-2xl sm:text-3xl tracking-tight uppercase text-white mt-1">
                  <ShinyText text={config.coreTagline} variant="lime" speed={3.5} />
                </p>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
