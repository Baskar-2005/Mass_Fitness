import React from 'react';
import type { SiteConfig } from '../../data/siteConfig';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ShinyText } from '../ui/ShinyText';
import { BlurText } from '../ui/BlurText';
import { DecryptedText } from '../ui/DecryptedText';
import { CountUpTicker } from '../ui/CountUpTicker';
import { SpotlightCard } from '../ui/SpotlightCard';

interface WhyMassProps {
  config: SiteConfig;
}

export const WhyMass: React.FC<WhyMassProps> = ({ config }) => {
  return (
    <section className="bg-[#F1F2EF] text-[#090A0A] py-20 lg:py-28 border-b border-[#090A0A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#090A0A]/15">
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-[#151818]/70">
              <DecryptedText text="05. Why MASS FITNESS?" />
            </p>
            <MaskedHeading
              as="h2"
              text="DISCIPLINE OVER"
              highlightText="EVERYTHING."
              highlightClassName="bg-[#090A0A] text-[#C6FF00] px-2.5 py-0.5"
              className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase text-[#090A0A] text-balance"
              interactiveMask={false}
            />
          </div>
          <BlurText
            text="Progress is earned one session at a time. Here is what defines the training culture at MASS FITNESS in Sivanandhapuram, Cuddalore."
            className="text-sm sm:text-base text-[#151818]/80 max-w-md leading-relaxed"
          />
        </div>

        {/* 5 Editorial Benefit Pillars with SpotlightCard & CountUpTicker */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.benefits.map((benefit, idx) => (
            <SpotlightCard
              as="article"
              key={benefit.id}
              index={idx}
              enableTilt
              spotlightColor="rgba(9, 10, 10, 0.08)"
              className="group p-7 bg-white border border-[#090A0A]/15 hover:border-[#090A0A] transition-colors flex flex-col justify-between gap-8"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-[#090A0A]/10 pb-4">
                <span className="font-display text-4xl sm:text-5xl text-[#090A0A] tabular-nums">
                  <CountUpTicker value={idx + 1} padTwoDigits />
                </span>
                <span className="font-mono text-xs uppercase text-[#151818]/70">
                  {benefit.metricLabel}
                </span>
              </div>

              <div className="space-y-3">
                <MaskedHeading
                  as="h3"
                  text={benefit.title}
                  className="font-display text-2xl sm:text-3xl tracking-tight uppercase text-[#090A0A]"
                  interactiveMask={false}
                />
                <BlurText
                  text={benefit.description}
                  className="text-sm text-[#151818]/85 leading-relaxed"
                />
              </div>
            </SpotlightCard>
          ))}

          {/* 6th Architectural Summary Card */}
          <SpotlightCard
            index={5}
            enableTilt
            spotlightColor="rgba(198, 255, 0, 0.14)"
            className="p-7 bg-[#090A0A] text-[#F1F2EF] border border-[#090A0A] flex flex-col justify-between gap-8"
          >
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase text-[#C6FF00]">
                <CountUpTicker value={6} padTwoDigits /> · Cuddalore Old Town
              </p>
              <h3 className="font-display text-3xl tracking-tight uppercase text-white">
                <ShinyText
                  text="BUILT FOR EVERY FITNESS LEVEL."
                  variant="lime"
                  speed={3.4}
                />
              </h3>
            </div>
            <BlurText
              text="Whether you are starting your first week of structured exercise or refining years of training discipline, you belong on the floor."
              className="text-sm text-[#B8BCBA] leading-relaxed"
            />
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
