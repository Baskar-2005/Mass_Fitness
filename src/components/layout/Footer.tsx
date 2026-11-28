import React from 'react';
import { Phone, MessageSquare, MapPin, Settings, ExternalLink } from 'lucide-react';
import type { SiteConfig } from '../../data/siteConfig';

interface FooterProps {
  config: SiteConfig;
  onNavigate: (sectionId: string) => void;
  onOpenOwnerStudio: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  config,
  onNavigate,
  onOpenOwnerStudio,
}) => {
  const handleNav = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  const hasSocialLinks =
    Boolean(config.socialLinks.instagram) ||
    Boolean(config.socialLinks.facebook) ||
    Boolean(config.socialLinks.youtube);

  return (
    <footer className="bg-[#090A0A] text-[#F1F2EF] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <p className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
              {config.category} · Cuddalore Old Town
            </p>
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-white">
              {config.brandName}
            </h2>
            <p className="text-sm font-semibold tracking-wide text-[#F1F2EF]">
              {config.finalTagline}
            </p>
            <p className="text-sm text-[#B8BCBA] max-w-md leading-relaxed">
              {config.address.fullAddress}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={config.phoneTel}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#151818] text-white border border-white/15 hover:border-[#C6FF00] transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#C6FF00]" />
                <span>{config.phoneDisplay}</span>
              </a>
              <a
                href={config.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38] transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#777E80]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B8BCBA]">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => handleNav(e, 'hero')}
                  className="hover:text-[#C6FF00] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleNav(e, 'about')}
                  className="hover:text-[#C6FF00] transition-colors"
                >
                  About MASS FITNESS
                </a>
              </li>
              <li>
                <a
                  href="#programs"
                  onClick={(e) => handleNav(e, 'programs')}
                  className="hover:text-[#C6FF00] transition-colors"
                >
                  Training Categories
                </a>
              </li>
              <li>
                <a
                  href="#environment"
                  onClick={(e) => handleNav(e, 'environment')}
                  className="hover:text-[#C6FF00] transition-colors"
                >
                  Training Environment
                </a>
              </li>
              <li>
                <a
                  href="#membership"
                  onClick={(e) => handleNav(e, 'membership')}
                  className="hover:text-[#C6FF00] transition-colors"
                >
                  Membership Enquiry
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNav(e, 'contact')}
                  className="hover:text-[#C6FF00] transition-colors"
                >
                  Contact & Location
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Actions & Owner Studio Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#777E80]">
              Location & Management
            </h3>
            <p className="text-xs text-[#B8BCBA] leading-relaxed">
              Listed Closing Time: <strong className="text-white">{config.operatingInfo.listedClosingTime}</strong> · Listed Sunday Opening: <strong className="text-white">{config.operatingInfo.listedSundayOpening}</strong>
            </p>
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5">
              <a
                href={config.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-4 py-2.5 text-xs font-medium bg-[#151818] text-[#F1F2EF] border border-white/10 hover:border-[#C6FF00] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C6FF00]" />
                  <span>Get Google Maps Directions</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#777E80]" />
              </a>

              <button
                type="button"
                onClick={onOpenOwnerStudio}
                className="inline-flex items-center justify-between px-4 py-2.5 text-xs font-medium bg-[#151818] text-[#F1F2EF] border border-white/10 hover:border-[#C6FF00] transition-colors text-left cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Settings className="w-3.5 h-3.5 text-[#C6FF00]" />
                  <span>Configure Site Data (Owner Studio)</span>
                </span>
                <span className="font-mono text-[11px] text-[#C6FF00]">Edit</span>
              </button>
            </div>

            {/* Configurable Social Media Links */}
            <div className="pt-2">
              <p className="text-xs text-[#777E80] mb-2">Social Profiles</p>
              {hasSocialLinks ? (
                <div className="flex items-center gap-4 text-xs font-medium text-[#F1F2EF]">
                  {config.socialLinks.instagram && (
                    <a
                      href={config.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#C6FF00] underline underline-offset-4"
                    >
                      Instagram
                    </a>
                  )}
                  {config.socialLinks.facebook && (
                    <a
                      href={config.socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#C6FF00] underline underline-offset-4"
                    >
                      Facebook
                    </a>
                  )}
                  {config.socialLinks.youtube && (
                    <a
                      href={config.socialLinks.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#C6FF00] underline underline-offset-4"
                    >
                      YouTube
                    </a>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenOwnerStudio}
                  className="text-xs text-[#B8BCBA] hover:text-[#C6FF00] underline underline-offset-4 cursor-pointer"
                >
                  + Add official Instagram / social profiles in Owner Studio
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Dedicated Editorial Brand Statement Block */}
        <div className="pt-12 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
          <div>
            <p className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white leading-none select-none">
              MASS <span className="text-[#C6FF00]">FITNESS</span>
            </p>
          </div>
          <div className="text-xs text-[#777E80] space-y-1 lg:text-right">
            <p>
              © {new Date().getFullYear()} {config.brandName}, Cuddalore Old Town, Tamil Nadu 607003.
            </p>
            <p>
              Verified Google Rating: {config.googleRating.toFixed(1)} / 5 ({config.googleReviewCount} reviews) · All business details editable via Owner Studio.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
