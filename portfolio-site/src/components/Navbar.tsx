import React, { useState } from 'react';
import { FaIcon } from './FaIcon';
import { PROFILE } from '../data/portfolioData';
import type { FaIconName } from '../data/faIcons';

export type NavSectionId = 'home' | 'about' | 'work' | 'playground' | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  isCaseStudyView: boolean;
  onNavigate: (section: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; icon: FaIconName }[] = [
  { id: 'home', label: 'HOME', icon: 'house' },
  { id: 'about', label: 'ABOUT', icon: 'user' },
  { id: 'work', label: 'CASE STUDY', icon: 'folder-open' },
  { id: 'playground', label: 'PLAYGROUND', icon: 'flask' },
  { id: 'contact', label: 'CONTACT', icon: 'envelope' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isCaseStudyView,
  onNavigate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleClick = (id: NavSectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#171512] bg-[#F7F6F2]/95 backdrop-blur-xs">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-8 h-16">
        {/* Left: Circular personal mark */}
        <button
          type="button"
          onClick={() => handleClick('home')}
          className="group flex items-center gap-2.5 cursor-pointer"
          aria-label="Go to top — Monisola Bello"
        >
          <span className="w-10 h-10 rounded-full border-2 border-[#171512] bg-[#171512] text-[#F6CB43] font-display text-lg flex items-center justify-center shadow-brutal-sm transition-transform group-hover:-rotate-6">
            {PROFILE.initials}
          </span>
          <span className="hidden xl:inline font-mono-meta text-[11px] font-semibold text-[#171512]">
            MONISOLA.DEV
          </span>
        </button>

        {/* Center: Compact uppercase mono nav with dividers & yellow active state */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center border-2 border-[#171512] bg-[#FAF9F4] shadow-brutal-sm"
        >
          {NAV_ITEMS.map((item, idx) => {
            const isActive = isCaseStudyView
              ? item.id === 'work'
              : activeSection === item.id;
            return (
              <React.Fragment key={item.id}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-5 w-[1.5px] bg-[#171512]/25"
                  />
                )}
                <button
                  type="button"
                  onClick={() => handleClick(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 font-mono-meta text-[11px] font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F6CB43] text-[#171512]'
                      : 'text-[#171512] hover:bg-[#171512]/8'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <FaIcon name={item.icon} size={12} />
                  <span>{item.label}</span>
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Right: Circular social shortcuts + Contact CTA */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="w-8 h-8 rounded-full border-2 border-[#171512] bg-[#F7F6F2] text-[#171512] flex items-center justify-center hover:bg-[#F6CB43] transition-colors"
          >
            <FaIcon name="github" size={14} />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="w-8 h-8 rounded-full border-2 border-[#171512] bg-[#F7F6F2] text-[#171512] flex items-center justify-center hover:bg-[#A9DDC6] transition-colors"
          >
            <FaIcon name="linkedin" size={13} />
          </a>
          <a
            href={PROFILE.twitterUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="X / Twitter profile"
            className="w-8 h-8 rounded-full border-2 border-[#171512] bg-[#F7F6F2] text-[#171512] flex items-center justify-center hover:bg-[#F04C91] hover:text-white transition-colors"
          >
            <FaIcon name="x-twitter" size={13} />
          </a>

          <button
            type="button"
            onClick={() => handleClick('contact')}
            className="ml-1 inline-flex items-center gap-2 px-4 py-2 border-2 border-[#171512] bg-[#171512] text-[#F7F6F2] font-mono-meta text-[11px] font-semibold shadow-brutal-sm hover:bg-[#3157D5] transition-colors cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#F6CB43]" />
            CONTACT
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          className="lg:hidden w-10 h-10 border-2 border-[#171512] bg-[#F6CB43] text-[#171512] flex items-center justify-center shadow-brutal-sm cursor-pointer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          <FaIcon name={menuOpen ? 'xmark' : 'bars'} size={18} />
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t-2 border-[#171512] bg-[#F7F6F2] px-4 py-4 space-y-2 animate-page-in">
          {NAV_ITEMS.map((item) => {
            const isActive = isCaseStudyView
              ? item.id === 'work'
              : activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 border-2 border-[#171512] font-mono-meta text-xs font-semibold cursor-pointer ${
                  isActive ? 'bg-[#F6CB43] shadow-brutal-sm' : 'bg-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <FaIcon name={item.icon} size={14} />
                  {item.label}
                </span>
                <FaIcon name="chevron-right" size={11} />
              </button>
            );
          })}
          <div className="flex items-center gap-2 pt-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 border-2 border-[#171512] bg-[#171512] text-[#F6CB43] font-mono-meta text-xs font-semibold"
            >
              <FaIcon name="github" size={14} /> GITHUB @MONIIV2
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
