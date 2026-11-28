import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Compass, Phone, MapPin, Star } from 'lucide-react';
import gsap from 'gsap';
import type { SiteConfig } from '../../data/siteConfig';
import { MagneticButton } from '../ui/MagneticButton';
import { ResilientImage } from '../ui/ResilientImage';
import { MaskedHeading } from '../ui/MaskedHeading';
import { ShinyText } from '../ui/ShinyText';
import { BlurText } from '../ui/BlurText';
import { DecryptedText } from '../ui/DecryptedText';
import { CountUpTicker } from '../ui/CountUpTicker';
import { useScrollInView } from '../../hooks/useScrollInView';

interface HeroProps {
  config: SiteConfig;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ config, onNavigate }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 45 });
  const { ref: ctaGroupRef, isInView: isCtaInView } = useScrollInView<HTMLDivElement>({
    threshold: 0.15,
    once: false,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-lime-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.95,
          delay: 0.3,
          ease: 'expo.out',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-16 flex flex-col justify-between bg-[#090A0A] text-[#F1F2EF] overflow-hidden border-b border-white/10"
    >
      {/* Background Hero Photography with Scrim & Cursor Spotlight */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src={config.images.hero}
          alt="Athletic male and female members training at MASS FITNESS in Cuddalore"
          priority
          containerClassName="w-full h-full"
          className="object-cover object-right scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#090A0A] via-[#090A0A]/88 to-[#090A0A]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#090A0A] via-transparent to-[#090A0A]/60"
          aria-hidden="true"
        />
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, rgba(198, 255, 0, 0.11), transparent 70%)`,
          }}
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:py-24 flex-1 flex items-center">
        <div className="max-w-2xl space-y-6">
          {/* Unboxed Location & Category Metadata with DecryptedText */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#B8BCBA]">
            <DecryptedText
              text="Cuddalore, Tamil Nadu"
              className="text-[#C6FF00]"
            />
            <span aria-hidden="true">·</span>
            <span>Sivanandhapuram</span>
            <span aria-hidden="true">·</span>
            <span>{config.category}</span>
          </div>

          {/* Primary Display Headline with React Bits MaskedHeading + ShinyText */}
          <div className="space-y-1">
            <MaskedHeading
              as="h1"
              text="BUILT NOT BORN."
              className="font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.94] tracking-tight uppercase text-white text-balance"
              interactiveMask
            />
          </div>

          {/* Supporting Line with React Bits ShinyText */}
          <p className="text-sm sm:text-base font-semibold uppercase tracking-wider">
            <ShinyText
              text="YOUR STRENGTH. YOUR DISCIPLINE. YOUR JOURNEY."
              variant="lime"
              speed={3.6}
            />
          </p>

          {/* Animated Electric-Lime Rule */}
          <div
            className="hero-lime-line h-0.5 w-28 bg-[#C6FF00] origin-left"
            aria-hidden="true"
          />

          {/* Core Description with React Bits BlurText */}
          <BlurText
            text={`Every rep counts. Every session matters. Step into ${config.brandName} and make strength part of your lifestyle.`}
            className="text-base sm:text-lg text-[#F1F2EF]/90 leading-relaxed max-w-xl"
          />

          {/* Primary & Secondary CTAs */}
          <div
            ref={ctaGroupRef}
            style={{
              opacity: isCtaInView ? 1 : 0,
              transform: isCtaInView ? 'translateY(0px)' : 'translateY(18px)',
              transition: 'opacity 500ms cubic-bezier(0.16, 1, 0.3, 1) 180ms, transform 500ms cubic-bezier(0.16, 1, 0.3, 1) 180ms',
            }}
            className="pt-3 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              variant="primary"
              onClick={() => onNavigate('contact')}
            >
              <span>Start Your Journey</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              onClick={() => onNavigate('environment')}
            >
              <Compass className="w-4 h-4 text-[#C6FF00]" />
              <span>Explore The Gym</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Verified Local Strip Below Hero Split */}
      <div className="relative z-10 border-t border-white/10 bg-[#090A0A]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="text-xs font-mono text-[#777E80] uppercase">Location</p>
            <p className="text-sm font-medium text-white flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C6FF00] shrink-0" />
              <span>VIP Garden, Sivanandhapuram</span>
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-mono text-[#777E80] uppercase">Listed Schedule</p>
            <p className="text-sm font-medium text-white font-mono tabular-nums whitespace-nowrap">
              Sun {config.operatingInfo.listedSundayOpening} · Closes {config.operatingInfo.listedClosingTime}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-mono text-[#777E80] uppercase">Google Rating</p>
            <p className="text-sm font-medium text-white font-mono tabular-nums flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-[#C6FF00] fill-[#C6FF00] shrink-0" />
              <span>
                <CountUpTicker value={config.googleRating} decimals={1} /> / 5 (
                <CountUpTicker value={config.googleReviewCount} /> Verified Reviews)
              </span>
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-mono text-[#777E80] uppercase">Direct Front Desk</p>
            <a
              href={config.phoneTel}
              className="text-sm font-semibold text-[#C6FF00] hover:underline font-mono tabular-nums inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{config.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
