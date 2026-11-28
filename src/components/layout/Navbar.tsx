import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import type { SiteConfig } from '../../data/siteConfig';

interface NavbarProps {
  config: SiteConfig;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'programs', label: 'Programs' },
  { id: 'environment', label: 'Environment' },
  { id: 'membership', label: 'Membership' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  config,
  activeSection,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#090A0A]/95 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#090A0A]/90 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            className="font-display text-2xl tracking-tight text-white hover:text-[#C6FF00] transition-colors whitespace-nowrap shrink-0"
          >
            {config.brandName}
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8BCBA]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#C6FF00]'
                      : 'text-[#F1F2EF]/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-0.5 bg-[#C6FF00] transition-transform duration-150 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="px-4 py-2 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38] transition-colors whitespace-nowrap shrink-0"
            >
              Join Now
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#F1F2EF] hover:text-[#C6FF00] border border-white/15 bg-[#151818]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Sheet Navigation */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 pt-16 bg-[#090A0A] flex flex-col justify-between p-6 md:hidden overflow-y-auto"
        >
          <nav className="flex flex-col gap-4 mt-6">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="flex items-baseline justify-between py-3 border-b border-white/10 font-display text-3xl tracking-tight text-white hover:text-[#C6FF00] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#777E80]">0{idx + 1}</span>
              </a>
            ))}
          </nav>

          <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
            <p className="text-xs text-[#B8BCBA]">
              {config.address.fullAddress}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={config.phoneTel}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold border border-white/20 text-white hover:border-[#C6FF00] whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#C6FF00]" />
                <span>Call Gym</span>
              </a>
              <a
                href={config.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
