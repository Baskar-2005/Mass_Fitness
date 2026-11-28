import React, { useState } from 'react';
import { X, Check, RotateCcw, Plus, Trash2 } from 'lucide-react';
import type { SiteConfig } from '../../data/siteConfig';
import { updateDayOperatingHours } from '../../utils/validation';

interface OwnerConfigModalProps {
  isOpen: boolean;
  config: SiteConfig;
  onClose: () => void;
  onSaveConfig: (updated: SiteConfig) => void;
  onResetConfig: () => void;
}

export const OwnerConfigModal: React.FC<OwnerConfigModalProps> = ({
  isOpen,
  config,
  onClose,
  onSaveConfig,
  onResetConfig,
}) => {
  const [activeTab, setActiveTab] = useState<'hours' | 'programs' | 'plans' | 'social'>('hours');
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [newPlanName, setNewPlanName] = useState('');
  const [newPlanDuration, setNewPlanDuration] = useState('');
  const [newPlanPrice, setNewPlanPrice] = useState('');
  const [newPlanNotes, setNewPlanNotes] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const handleDayChange = (day: string, hours: string, isVerified: boolean) => {
    setDraft((prev) => ({
      ...prev,
      operatingInfo: {
        ...prev.operatingInfo,
        schedule: updateDayOperatingHours(prev.operatingInfo.schedule, day, hours, isVerified),
      },
    }));
  };

  const handleToggleProgramConfirm = (programId: string) => {
    setDraft((prev) => ({
      ...prev,
      programs: prev.programs.map((p) =>
        p.id === programId ? { ...p, isConfirmedByOwner: !p.isConfirmedByOwner } : p
      ),
    }));
  };

  const handleAddConfirmedPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlanName.trim() || !newPlanPrice.trim()) return;
    setDraft((prev) => ({
      ...prev,
      confirmedPlans: [
        ...prev.confirmedPlans,
        {
          id: `plan-${Date.now()}`,
          name: newPlanName.trim(),
          duration: newPlanDuration.trim() || 'Monthly',
          priceText: newPlanPrice.trim(),
          notes: newPlanNotes.trim(),
        },
      ],
    }));
    setNewPlanName('');
    setNewPlanDuration('');
    setNewPlanPrice('');
    setNewPlanNotes('');
  };

  const handleRemovePlan = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      confirmedPlans: prev.confirmedPlans.filter((p) => p.id !== id),
    }));
  };

  const handleSave = () => {
    onSaveConfig(draft);
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-studio-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-3xl bg-[#151818] border border-white/15 text-[#F1F2EF] p-6 sm:p-8 my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#C6FF00]">
              MASS FITNESS · Business Owner Configuration
            </p>
            <h2 id="owner-studio-title" className="font-display text-2xl sm:text-3xl tracking-tight text-white mt-1">
              Update Verified Business Details
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Owner Configuration Studio"
            className="p-2 text-[#B8BCBA] hover:text-white border border-white/10 bg-[#090A0A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#090A0A] border border-white/10 my-5">
          <button
            type="button"
            onClick={() => setActiveTab('hours')}
            className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'hours'
                ? 'bg-[#C6FF00] text-[#090A0A]'
                : 'text-[#B8BCBA] hover:text-white'
            }`}
          >
            Operating Hours
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('programs')}
            className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'programs'
                ? 'bg-[#C6FF00] text-[#090A0A]'
                : 'text-[#B8BCBA] hover:text-white'
            }`}
          >
            Confirm Programs
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('plans')}
            className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'plans'
                ? 'bg-[#C6FF00] text-[#090A0A]'
                : 'text-[#B8BCBA] hover:text-white'
            }`}
          >
            Membership Plans
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('social')}
            className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'social'
                ? 'bg-[#C6FF00] text-[#090A0A]'
                : 'text-[#B8BCBA] hover:text-white'
            }`}
          >
            Contact & Social Links
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-6">
          {activeTab === 'hours' && (
            <div className="space-y-4">
              <p className="text-xs text-[#B8BCBA] leading-relaxed">
                Public listing confirms Sunday opening at 7:00 AM and a 9:00 PM closing time. Edit individual day timings below once confirmed by gym management.
              </p>
              <div className="space-y-3">
                {draft.operatingInfo.schedule.map((item) => (
                  <div
                    key={item.day}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center p-3 bg-[#090A0A] border border-white/10"
                  >
                    <label
                      htmlFor={`hours-${item.day}`}
                      className="sm:col-span-3 text-xs font-semibold text-white"
                    >
                      {item.day}
                    </label>
                    <div className="sm:col-span-6">
                      <input
                        id={`hours-${item.day}`}
                        type="text"
                        value={item.hours}
                        onChange={(e) =>
                          handleDayChange(item.day, e.target.value, true)
                        }
                        className="w-full px-3 py-2 text-xs bg-[#151818] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleDayChange(item.day, item.hours, !item.isVerified)
                        }
                        className={`px-2.5 py-1 text-[11px] font-mono border cursor-pointer ${
                          item.isVerified
                            ? 'border-[#C6FF00] text-[#C6FF00]'
                            : 'border-white/20 text-[#777E80]'
                        }`}
                      >
                        {item.isVerified ? 'Confirmed' : 'Unconfirmed'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'programs' && (
            <div className="space-y-4">
              <p className="text-xs text-[#B8BCBA] leading-relaxed">
                By default, training categories are presented as configurable suggestions so no unverified service claims are made. Toggle any program to mark it as officially confirmed on the public floor.
              </p>
              <div className="space-y-3">
                {draft.programs.map((program) => (
                  <div
                    key={program.id}
                    className="flex items-center justify-between gap-4 p-3.5 bg-[#090A0A] border border-white/10"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {program.index}. {program.title}
                      </p>
                      <p className="text-xs text-[#777E80]">{program.categoryLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleProgramConfirm(program.id)}
                      className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        program.isConfirmedByOwner
                          ? 'bg-[#C6FF00] text-[#090A0A] border-[#C6FF00]'
                          : 'bg-[#151818] text-[#B8BCBA] border-white/15 hover:text-white'
                      }`}
                    >
                      {program.isConfirmedByOwner
                        ? 'Confirmed Available'
                        : 'Mark as Confirmed'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'plans' && (
            <div className="space-y-5">
              <p className="text-xs text-[#B8BCBA] leading-relaxed">
                No membership prices are invented by default. When the owner confirms official plans and rates, add them here to display verified membership cards in the Membership section.
              </p>

              <form onSubmit={handleAddConfirmedPlan} className="p-4 bg-[#090A0A] border border-white/10 space-y-3">
                <p className="text-xs font-semibold text-white">Add Confirmed Membership Plan</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="plan-name" className="block text-[11px] text-[#B8BCBA] mb-1">
                      Plan Title
                    </label>
                    <input
                      id="plan-name"
                      type="text"
                      placeholder="e.g. Monthly Gym Access"
                      value={newPlanName}
                      onChange={(e) => setNewPlanName(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#151818] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="plan-duration" className="block text-[11px] text-[#B8BCBA] mb-1">
                      Duration
                    </label>
                    <input
                      id="plan-duration"
                      type="text"
                      placeholder="e.g. 1 Month / 3 Months"
                      value={newPlanDuration}
                      onChange={(e) => setNewPlanDuration(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#151818] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="plan-price" className="block text-[11px] text-[#B8BCBA] mb-1">
                      Confirmed Fee
                    </label>
                    <input
                      id="plan-price"
                      type="text"
                      placeholder="e.g. ₹1,200 / month"
                      value={newPlanPrice}
                      onChange={(e) => setNewPlanPrice(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#151818] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 items-end">
                  <div className="w-full">
                    <label htmlFor="plan-notes" className="block text-[11px] text-[#B8BCBA] mb-1">
                      Inclusions / Notes
                    </label>
                    <input
                      id="plan-notes"
                      type="text"
                      placeholder="e.g. Full floor access, unisex batch hours"
                      value={newPlanNotes}
                      onChange={(e) => setNewPlanNotes(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#151818] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Plan</span>
                  </button>
                </div>
              </form>

              {draft.confirmedPlans.length > 0 && (
                <div className="space-y-2">
                  {draft.confirmedPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className="flex items-center justify-between p-3 bg-[#090A0A] border border-white/10"
                    >
                      <div>
                        <p className="text-xs font-semibold text-white">
                          {plan.name} · <span className="text-[#C6FF00] font-mono">{plan.priceText}</span> ({plan.duration})
                        </p>
                        {plan.notes && <p className="text-[11px] text-[#B8BCBA]">{plan.notes}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemovePlan(plan.id)}
                        aria-label={`Remove ${plan.name}`}
                        className="p-1.5 text-[#B8BCBA] hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'social' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="owner-phone" className="block text-xs text-[#B8BCBA] mb-1">
                    Display Phone Number
                  </label>
                  <input
                    id="owner-phone"
                    type="text"
                    value={draft.phoneDisplay}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, phoneDisplay: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#090A0A] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="owner-whatsapp" className="block text-xs text-[#B8BCBA] mb-1">
                    WhatsApp Number (Digits with Country Code)
                  </label>
                  <input
                    id="owner-whatsapp"
                    type="text"
                    value={draft.whatsappNumber}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        whatsappNumber: e.target.value,
                        whatsappUrl: `https://wa.me/${e.target.value.replace(/\D/g, '')}`,
                      }))
                    }
                    className="w-full px-3 py-2 text-xs bg-[#090A0A] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="owner-instagram" className="block text-xs text-[#B8BCBA] mb-1">
                  Official Instagram Profile URL (Optional)
                </label>
                <input
                  id="owner-instagram"
                  type="url"
                  placeholder="https://instagram.com/..."
                  value={draft.socialLinks.instagram}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      socialLinks: { ...prev.socialLinks, instagram: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#090A0A] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="owner-facebook" className="block text-xs text-[#B8BCBA] mb-1">
                  Official Facebook Page URL (Optional)
                </label>
                <input
                  id="owner-facebook"
                  type="url"
                  placeholder="https://facebook.com/..."
                  value={draft.socialLinks.facebook}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      socialLinks: { ...prev.socialLinks, facebook: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 text-xs bg-[#090A0A] border border-white/15 text-white focus:border-[#C6FF00] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onResetConfig();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#B8BCBA] hover:text-white border border-white/10 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Verified Defaults</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#B8BCBA] hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold bg-[#C6FF00] text-[#090A0A] hover:bg-[#d5ff38] cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{savedNotice ? 'Changes Saved' : 'Save Configuration'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
