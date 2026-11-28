import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { SiteConfig } from '../../data/siteConfig';
import { ResilientImage } from '../ui/ResilientImage';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ShinyText } from '../ui/ShinyText';
import { BlurText } from '../ui/BlurText';
import { DecryptedText } from '../ui/DecryptedText';
import { SpotlightCard } from '../ui/SpotlightCard';

interface TrainingExperienceProps {
  config: SiteConfig;
  onSelectInterest: (topic: string) => void;
}

interface ExperienceCardData {
  id: string;
  index: string;
  category: string;
  headline: string;
  copy: string;
  image: string;
  alt: string;
  interestValue: string;
}

export const TrainingExperience: React.FC<TrainingExperienceProps> = ({
  config,
  onSelectInterest,
}) => {
  const cards: ExperienceCardData[] = [
    {
      id: 'strength',
      index: '01',
      category: 'Strength',
      headline: 'BUILD STRENGTH.',
      copy: 'Challenge yourself, build consistency, and work toward your strength goals.',
      image: config.images.strengthExperience,
      alt: 'Athlete performing heavy free-weight strength training under dramatic gym lighting',
      interestValue: 'Strength Training',
    },
    {
      id: 'performance',
      index: '02',
      category: 'Performance',
      headline: 'TRAIN WITH PURPOSE.',
      copy: 'Make every movement count and stay committed to your fitness journey.',
      image: config.images.performanceExperience,
      alt: 'Athlete performing a functional training movement with kettlebells',
      interestValue: 'Functional Training',
    },
  ];

  return (
    <section className="bg-[#090A0A] text-[#F1F2EF] py-20 lg:py-28 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading with MaskedHeading + DecryptedText + BlurText */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
              <DecryptedText text="02. The Training Experience" />
            </p>
            <MaskedHeading
              as="h2"
              text="NO EXCUSES. JUST"
              highlightText="RESULTS."
              className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-white text-balance"
              interactiveMask
            />
          </div>
          <BlurText
            text="Two complementary training mindsets built for every fitness level—whether your priority is foundational iron strength or functional daily stamina."
            className="text-sm text-[#B8BCBA] max-w-md"
          />
        </div>

        {/* Interactive Split-Screen 3D SpotlightCards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {cards.map((card, idx) => (
            <SpotlightCard
              key={card.id}
              index={idx}
              enableTilt
              spotlightColor="rgba(198, 255, 0, 0.18)"
              className="group relative min-h-[440px] sm:min-h-[500px] flex flex-col justify-between p-6 sm:p-10 bg-[#151818] border border-white/15 hover:border-[#C6FF00] transition-colors duration-200"
            >
              {/* Background Photograph with Scale on Hover */}
              <div className="absolute inset-0 z-0">
                <ResilientImage
                  src={card.image}
                  alt={card.alt}
                  containerClassName="w-full h-full"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090A0A] via-[#090A0A]/65 to-[#090A0A]/30"
                  aria-hidden="true"
                />
              </div>

              {/* Top Category Label & Hover Arrow */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F1F2EF]">
                  <span className="text-[#C6FF00] font-semibold">{card.index}.</span>
                  <ShinyText text={card.category} variant="lime" speed={3.2} />
                </div>
                <span
                  className="inline-flex items-center justify-center w-11 h-11 bg-[#090A0A]/80 border border-white/20 text-white group-hover:bg-[#C6FF00] group-hover:text-[#090A0A] group-hover:border-[#C6FF00] transition-colors duration-150"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              {/* Bottom Content & Action */}
              <div className="relative z-10 space-y-4 pt-24">
                <MaskedHeading
                  as="h3"
                  text={card.headline}
                  className="font-display text-4xl sm:text-5xl tracking-tight uppercase text-white"
                />
                <BlurText
                  text={card.copy}
                  className="text-sm sm:text-base text-[#F1F2EF]/90 max-w-md leading-relaxed"
                />
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectInterest(card.interestValue)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Enquire About {card.category}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
