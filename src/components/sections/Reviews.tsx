import React from 'react';
import { Star, ExternalLink, ShieldCheck } from 'lucide-react';
import type { SiteConfig } from '../../data/siteConfig';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ShinyText } from '../ui/ShinyText';
import { BlurText } from '../ui/BlurText';
import { DecryptedText } from '../ui/DecryptedText';
import { CountUpTicker } from '../ui/CountUpTicker';
import { SpotlightCard } from '../ui/SpotlightCard';

interface ReviewsProps {
  config: SiteConfig;
}

export const Reviews: React.FC<ReviewsProps> = ({ config }) => {
  return (
    <section className="bg-[#151818] text-[#F1F2EF] py-20 lg:py-24 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Columns: Heading & Transparency Statement */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
                <DecryptedText text="07. Customer Feedback" />
              </p>
              <MaskedHeading
                as="h2"
                text="REAL EXPERIENCES"
                highlightText="MATTER."
                className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-white text-balance"
                interactiveMask
              />
              <BlurText
                text="We believe in complete transparency. Instead of displaying fabricated testimonials or invented quotes, we show our exact verified Google Business rating and invite you to read or leave genuine feedback on Google Maps."
                className="text-sm sm:text-base text-[#B8BCBA] max-w-xl leading-relaxed"
              />
            </div>

            <SpotlightCard
              index={1}
              className="p-5 bg-[#090A0A] border border-white/10 flex items-start gap-3.5"
            >
              <ShieldCheck className="w-5 h-5 text-[#C6FF00] shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs text-[#B8BCBA]">
                <p className="font-semibold text-white">
                  <ShinyText text="Verified Public Rating Policy" variant="lime" speed={3.6} />
                </p>
                <p>
                  Current listed rating for MASS FITNESS (Sivanandhapuram, Cuddalore Old Town) is{' '}
                  <strong className="text-white font-mono">
                    {config.googleRating.toFixed(1)} / 5
                  </strong>{' '}
                  across{' '}
                  <strong className="text-white font-mono">
                    {config.googleReviewCount}
                  </strong>{' '}
                  Google reviews. No unverified testimonials are published on this site.
                </p>
              </div>
            </SpotlightCard>
          </div>

          {/* Right 5 Columns: Accurate Rating Card & Direct Link */}
          <SpotlightCard
            index={2}
            enableTilt
            className="lg:col-span-5 p-8 bg-[#090A0A] border border-white/15 flex flex-col justify-between gap-8"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-[#777E80]">
                  Google Business Summary
                </span>
                <span className="text-xs font-mono text-[#C6FF00]">
                  Cuddalore, TN
                </span>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="font-display text-6xl sm:text-7xl text-white font-mono tabular-nums">
                  <CountUpTicker value={config.googleRating} decimals={1} />
                </span>
                <div className="space-y-1">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Rated ${config.googleRating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= Math.round(config.googleRating)
                            ? 'text-[#C6FF00] fill-[#C6FF00]'
                            : 'text-[#777E80]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs font-mono text-[#B8BCBA] tabular-nums">
                    Based on <CountUpTicker value={config.googleReviewCount} /> Google Reviews
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <a
                href={config.googleMapsListingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38] transition-colors whitespace-nowrap"
              >
                <span>Read Customer Reviews on Google</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <p className="text-[11px] text-[#777E80] text-center">
                Opens MASS FITNESS at 27, VIP Garden, Sivanandhapuram on Google Maps
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
