import React, { useState } from 'react';
import { MessageSquare, ArrowRight, Settings2 } from 'lucide-react';
import type { SiteConfig, ProgramItem } from '../../data/siteConfig';
import { filterProgramsByCategory } from '../../utils/validation';
import { ResilientImage } from '../ui/ResilientImage';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ShinyText } from '../ui/ShinyText';
import { BlurText } from '../ui/BlurText';
import { DecryptedText } from '../ui/DecryptedText';
import { SpotlightCard } from '../ui/SpotlightCard';

interface ProgramsProps {
  config: SiteConfig;
  onSelectProgramForEnquiry: (programTitle: string) => void;
  onOpenOwnerStudio: () => void;
}

const CATEGORIES: { id: 'all' | 'strength' | 'conditioning' | 'coaching'; label: string }[] = [
  { id: 'all', label: 'All Categories' },
  { id: 'strength', label: 'Strength' },
  { id: 'conditioning', label: 'Conditioning' },
  { id: 'coaching', label: 'Coaching' },
];

export const Programs: React.FC<ProgramsProps> = ({
  config,
  onSelectProgramForEnquiry,
  onOpenOwnerStudio,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'strength' | 'conditioning' | 'coaching'>('all');

  const filteredPrograms = filterProgramsByCategory(config.programs, activeCategory);

  const buildProgramWhatsAppUrl = (program: ProgramItem) => {
    const text = encodeURIComponent(
      `Hi MASS FITNESS, I would like to check availability and details for ${program.title} at your Sivanandhapuram, Cuddalore gym.`
    );
    return `https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${text}`;
  };

  return (
    <section
      id="programs"
      className="scroll-mt-16 bg-[#151818] text-[#F1F2EF] py-20 lg:py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
              <DecryptedText text="03. Training Discovery" />
            </p>
            <MaskedHeading
              as="h2"
              text="TRAINING CATEGORIES &"
              highlightText="FOCUS AREAS."
              className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-white text-balance"
              interactiveMask
            />
          </div>

          {/* Interactive Filter Tabs (Functional Segmented Buttons) */}
          <div
            role="tablist"
            aria-label="Filter training categories"
            className="flex items-center gap-1 p-1 bg-[#090A0A] border border-white/10 self-start lg:self-auto shrink-0 overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#C6FF00] text-[#090A0A]'
                      : 'text-[#B8BCBA] hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Transparent Owner Configuration Notice */}
        <div className="p-4 bg-[#090A0A] border border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#B8BCBA] leading-relaxed">
            <strong className="text-white">Transparency Note:</strong> Training categories below represent common fitness disciplines you can enquire about via WhatsApp. Specific coaching or program availability is confirmed directly with MASS FITNESS management.
          </p>
          <button
            type="button"
            onClick={onOpenOwnerStudio}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[#C6FF00] border border-[#C6FF00]/40 hover:bg-[#C6FF00] hover:text-[#090A0A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Configure Availability</span>
          </button>
        </div>

        {/* Asymmetric 12-Column Bento Grid with SpotlightCard & MaskedHeading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {filteredPrograms.map((program, idx) => (
            <SpotlightCard
              as="article"
              key={program.id}
              index={idx}
              enableTilt
              spotlightColor="rgba(198, 255, 0, 0.13)"
              className={`${program.spanClass} group relative bg-[#090A0A] border border-white/15 hover:border-[#C6FF00] transition-colors duration-200 flex flex-col justify-between overflow-hidden min-h-[340px]`}
            >
              {/* Optional Background Image with Scrim */}
              {program.image && (
                <div className="absolute inset-0 z-0">
                  <ResilientImage
                    src={program.image}
                    alt={`${program.title} at MASS FITNESS`}
                    containerClassName="w-full h-full"
                    className="object-cover opacity-45 group-hover:scale-105 group-hover:opacity-55 transition-all duration-500"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#090A0A] via-[#090A0A]/80 to-[#090A0A]/50"
                    aria-hidden="true"
                  />
                </div>
              )}

              {/* Card Body */}
              <div className="relative z-10 p-6 sm:p-8 flex-1 flex flex-col justify-between gap-8">
                {/* Top Metadata Line (Unboxed Text with · Separators) */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#B8BCBA]">
                  <div className="flex items-center gap-2">
                    <span className="text-[#C6FF00] font-semibold">{program.index}.</span>
                    <ShinyText text={program.categoryLabel} variant="silver" speed={3.8} />
                  </div>
                  <span>
                    {program.isConfirmedByOwner
                      ? 'Confirmed by Owner'
                      : 'Enquire to Confirm Availability'}
                  </span>
                </div>

                {/* Title, Summary & Focus Metadata */}
                <div className="space-y-4">
                  <MaskedHeading
                    as="h3"
                    text={program.title}
                    className="font-display text-3xl sm:text-4xl tracking-tight uppercase text-white"
                  />
                  <BlurText
                    text={program.summary}
                    className="text-sm text-[#F1F2EF]/85 leading-relaxed max-w-2xl"
                  />

                  {/* Unboxed Focus Areas */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#C6FF00]/90 pt-1">
                    {program.focusAreas.map((area, areaIdx) => (
                      <React.Fragment key={area}>
                        <span>{area}</span>
                        {areaIdx < program.focusAreas.length - 1 && (
                          <span className="text-[#777E80]" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <a
                    href={buildProgramWhatsAppUrl(program)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Enquiry</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProgramForEnquiry(program.title)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#151818] text-white border border-white/15 hover:border-[#C6FF00] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Prefill Visit Form</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C6FF00]" />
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
