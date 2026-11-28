import React, { useState } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import type { SiteConfig, GalleryItem } from '../../data/siteConfig';
import { ResilientImage } from '../ui/ResilientImage';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ShinyText } from '../ui/ShinyText';
import { DecryptedText } from '../ui/DecryptedText';
import { SpotlightCard } from '../ui/SpotlightCard';

interface GymEnvironmentProps {
  config: SiteConfig;
}

export const GymEnvironment: React.FC<GymEnvironmentProps> = ({ config }) => {
  const [selectedZone, setSelectedZone] = useState<'all' | 'strength' | 'conditioning' | 'facility'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items: GalleryItem[] =
    selectedZone === 'all'
      ? config.gallery
      : config.gallery.filter((item) => item.zone === selectedZone);

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + items.length) % items.length);
  };

  const showNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % items.length);
  };

  return (
    <section
      id="environment"
      className="scroll-mt-16 bg-[#090A0A] text-[#F1F2EF] py-20 lg:py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Heading & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
              <DecryptedText text="04. Training Environment" />
            </p>
            <MaskedHeading
              as="h2"
              text="YOUR SPACE. YOUR PACE."
              highlightText="YOUR PROGRESS."
              className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-tight uppercase text-white text-balance"
              interactiveMask
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter training environment themes"
            className="flex items-center gap-1 p-1 bg-[#151818] border border-white/10 self-start lg:self-auto shrink-0 overflow-x-auto max-w-full"
          >
            {(
              [
                { id: 'all', label: 'All Themes' },
                { id: 'strength', label: 'Strength & Weights' },
                { id: 'conditioning', label: 'Conditioning' },
                { id: 'facility', label: 'Training Culture' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selectedZone === tab.id}
                onClick={() => {
                  setSelectedZone(tab.id);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedZone === tab.id
                    ? 'bg-[#C6FF00] text-[#090A0A]'
                    : 'text-[#B8BCBA] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Honest Photography Disclosure Notice */}
        <div className="p-4 bg-[#151818] border border-white/10 flex items-center gap-3 text-xs text-[#B8BCBA]">
          <Camera className="w-4 h-4 text-[#C6FF00] shrink-0" />
          <p>
            <strong className="text-white">Visual Showcase Notice:</strong> Images below represent our training themes (weight training, workout stations, and unisex athletic conditioning). Replaceable with on-site MASS FITNESS Cuddalore photographs at any time.
          </p>
        </div>

        {/* Interactive Asymmetric Gallery Grid with SpotlightCard */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {items.map((item, idx) => (
            <SpotlightCard
              as="figure"
              key={item.id}
              index={idx}
              enableTilt
              spotlightColor="rgba(198, 255, 0, 0.16)"
              className={`${item.aspectClass} group relative min-h-[300px] sm:min-h-[360px] bg-[#151818] border border-white/15 hover:border-[#C6FF00] transition-colors overflow-hidden flex flex-col justify-between`}
            >
              <div className="absolute inset-0 z-0">
                <ResilientImage
                  src={item.image}
                  alt={`${item.title} — ${item.caption}`}
                  containerClassName="w-full h-full"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090A0A] via-[#090A0A]/35 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Top Bar with Index & Lightbox Trigger */}
              <div className="relative z-10 p-5 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#F1F2EF] bg-[#090A0A]/80 px-2.5 py-1 border border-white/10">
                  {item.index} · <ShinyText text={item.zoneLabel} variant="lime" speed={3.5} />
                </span>
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`Inspect ${item.title} in full screen`}
                  className="inline-flex items-center justify-center w-9 h-9 bg-[#090A0A]/85 text-white border border-white/20 hover:bg-[#C6FF00] hover:text-[#090A0A] hover:border-[#C6FF00] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom Caption */}
              <figcaption className="relative z-10 p-6 space-y-1">
                <MaskedHeading
                  as="h3"
                  text={item.title}
                  className="font-display text-2xl sm:text-3xl tracking-tight uppercase text-white"
                />
                <p className="text-xs text-[#B8BCBA]">{item.caption}</p>
              </figcaption>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && items[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[lightboxIndex].title}
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs font-mono text-[#B8BCBA]">
              <span className="text-[#C6FF00]">{items[lightboxIndex].index}</span> ·{' '}
              <span>{items[lightboxIndex].zoneLabel}</span> ·{' '}
              <span>
                {lightboxIndex + 1} of {items.length}
              </span>
            </div>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image lightbox"
              className="p-2.5 bg-[#151818] text-white border border-white/15 hover:border-[#C6FF00] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 my-4 flex items-center justify-center overflow-hidden">
            <div className="max-w-5xl w-full max-h-[72vh] aspect-video border border-white/15 overflow-hidden">
              <ResilientImage
                src={items[lightboxIndex].image}
                alt={items[lightboxIndex].title}
                containerClassName="w-full h-full"
                className="object-contain bg-[#090A0A]"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div>
              <h3 className="font-display text-2xl uppercase text-white">
                {items[lightboxIndex].title}
              </h3>
              <p className="text-xs text-[#B8BCBA]">{items[lightboxIndex].caption}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#151818] text-white border border-white/15 hover:border-[#C6FF00] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38] cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
