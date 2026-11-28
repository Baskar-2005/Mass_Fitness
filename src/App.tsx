import React, { useState, useEffect } from 'react';
import { INITIAL_SITE_CONFIG, type SiteConfig } from './data/siteConfig';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { OwnerConfigModal } from './components/layout/OwnerConfigModal';
import { Hero } from './components/sections/Hero';
import { BrandIntro } from './components/sections/BrandIntro';
import { TrainingExperience } from './components/sections/TrainingExperience';
import { Programs } from './components/sections/Programs';
import { GymEnvironment } from './components/sections/GymEnvironment';
import { WhyMass } from './components/sections/WhyMass';
import { Membership } from './components/sections/Membership';
import { Reviews } from './components/sections/Reviews';
import { CTA } from './components/sections/CTA';
import { Contact } from './components/sections/Contact';
import { ScrollProgress } from './components/ui/ScrollProgress';

const STORAGE_KEY = 'mass_fitness_cuddalore_config_v1';

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...INITIAL_SITE_CONFIG, ...parsed };
      }
    } catch {
      // Fallback to verified initial config
    }
    return INITIAL_SITE_CONFIG;
  });

  const [activeSection, setActiveSection] = useState<string>('hero');
  const [prefilledInterest, setPrefilledInterest] = useState<string>('Membership Enquiry');
  const [ownerStudioOpen, setOwnerStudioOpen] = useState<boolean>(false);

  useEffect(() => {
    const sectionIds = ['hero', 'about', 'programs', 'environment', 'membership', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectTopicForForm = (topicTitle: string) => {
    setPrefilledInterest(topicTitle);
    handleNavigate('contact');
  };

  const handleSaveConfig = (updated: SiteConfig) => {
    setConfig(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetConfig = () => {
    setConfig(INITIAL_SITE_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#090A0A] text-[#F1F2EF] flex flex-col">
      <ScrollProgress />
      <Navbar
        config={config}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {/* Section 01: Cinematic Hero */}
        <Hero config={config} onNavigate={handleNavigate} />

        {/* Section 02: Brand Introduction (Concrete Light Editorial Contrast) */}
        <BrandIntro config={config} onNavigate={handleNavigate} />

        {/* Section 03: The Training Experience (Interactive 3D Split-Screen) */}
        <TrainingExperience
          config={config}
          onSelectInterest={handleSelectTopicForForm}
        />

        {/* Section 04: Fitness Programs (Editable Bento Grid) */}
        <Programs
          config={config}
          onSelectProgramForEnquiry={handleSelectTopicForForm}
          onOpenOwnerStudio={() => setOwnerStudioOpen(true)}
        />

        {/* Section 05: Training Environment (Interactive Visual Showcase & Lightbox) */}
        <GymEnvironment config={config} />

        {/* Section 06: Why MASS FITNESS? (Concrete Light Editorial Pillars) */}
        <WhyMass config={config} />

        {/* Section 07: Membership & Enquiry */}
        <Membership
          config={config}
          onSelectTopicForForm={handleSelectTopicForForm}
          onOpenOwnerStudio={() => setOwnerStudioOpen(true)}
        />

        {/* Section 08: Customer Feedback (Verified 3.9/5 · 15 Google Reviews) */}
        <Reviews config={config} />

        {/* Section 09: Full-Width Call To Action */}
        <CTA config={config} onNavigate={handleNavigate} />

        {/* Section 10: Contact & Location */}
        <Contact
          config={config}
          prefilledInterest={prefilledInterest}
          onOpenOwnerStudio={() => setOwnerStudioOpen(true)}
        />
      </main>

      {/* Section 11: Premium Footer */}
      <Footer
        config={config}
        onNavigate={handleNavigate}
        onOpenOwnerStudio={() => setOwnerStudioOpen(true)}
      />

      {/* Business Owner Configuration Studio Modal */}
      <OwnerConfigModal
        isOpen={ownerStudioOpen}
        config={config}
        onClose={() => setOwnerStudioOpen(false)}
        onSaveConfig={handleSaveConfig}
        onResetConfig={handleResetConfig}
      />
    </div>
  );
}
