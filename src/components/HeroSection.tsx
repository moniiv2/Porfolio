import React from 'react';
import { FaIcon } from './FaIcon';
import { HeroCanvas3D } from './HeroCanvas3D';
import { HandArrow, StickerBadge, TapeStrip } from './ScrapbookElements';
import { ASSETS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onContactClick: () => void;
  onExploreWork: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onContactClick,
  onExploreWork,
}) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-5 sm:px-10 md:px-14 pt-8 pb-16 md:pt-12 md:pb-20 border-b-2 border-[#171512]"
    >
      {/* Subtle interactive Three.js floating tactile tokens */}
      <HeroCanvas3D />

      {/* Top row: availability pill + playful handwritten note */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 border-2 border-[#171512] bg-[#A9DDC6] font-mono-meta text-[11px] font-semibold shadow-brutal-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-[#171512] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#171512]" />
            </span>
            {PROFILE.availability}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-hand text-xl text-[#171512] -rotate-2">
            <FaIcon name="sun" size={14} className="text-[#F6CB43]" />
            {PROFILE.subRole}
          </span>
        </div>

        {/* Handwritten intro line */}
        <div className="relative flex items-center justify-center gap-3 mb-3">
          <p className="font-hand text-3xl sm:text-4xl font-bold text-[#171512] -rotate-2">
            My name is
          </p>
          <HandArrow direction="down-right" className="w-10 h-9 -mb-3 hidden sm:block" />
        </div>

        {/* Oversized outlined frame holding bold condensed name + floating scrapbook stickers */}
        <div className="relative w-full max-w-4xl">
          {/* Floating left label */}
          <div
            className="hidden md:block absolute -top-6 -left-4 lg:-left-10 z-20 animate-float"
            style={{ ['--base-rot' as string]: '-6deg' }}
          >
            <StickerBadge
              label="Full Stack Engineer"
              bg="#3157D5"
              color="#F7F6F2"
              icon="code"
              rotate={-6}
              shape="rect"
            />
          </div>

          {/* Floating right handwritten sticker */}
          <div
            className="hidden md:block absolute -bottom-5 -right-2 lg:-right-8 z-20 animate-float-delayed"
            style={{ ['--base-rot' as string]: '5deg' }}
          >
            <div className="border-2 border-[#171512] bg-[#F04C91] text-[#F7F6F2] px-4 py-1.5 font-hand text-2xl font-bold shadow-brutal-sm rotate-5">
              Sweat the details.
            </div>
          </div>

          {/* Taped decorative corners on the name frame */}
          <TapeStrip variant="yellow" width={72} rotate={-14} className="-top-3 left-8 hidden sm:block" />
          <TapeStrip variant="mint" width={68} rotate={12} className="-bottom-3 right-12 hidden sm:block" />

          {/* Corner ink registration dots */}
          <span
            aria-hidden="true"
            className="absolute -top-2 -left-2 w-4 h-4 bg-[#F6CB43] border-2 border-[#171512] z-10"
          />
          <span
            aria-hidden="true"
            className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#F04C91] border-2 border-[#171512] z-10"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full bg-[#A9DDC6] border-2 border-[#171512] z-10"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-2 -right-2 w-4 h-4 bg-[#3157D5] border-2 border-[#171512] z-10"
          />

          <div className="border-[3px] border-[#171512] bg-[#F7F6F2]/92 px-4 sm:px-8 md:px-12 py-5 sm:py-7 md:py-9 shadow-brutal-lg text-center relative">
            <h1 className="font-display text-[clamp(3.3rem,11vw,8.4rem)] leading-[0.88] text-[#171512] tracking-tight select-none">
              <span className="block">{PROFILE.firstName}</span>
              <span className="block text-[#171512] mt-1">
                <span className="relative inline-block">
                  {PROFILE.lastName}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-1 h-3 sm:h-4 md:h-5 bg-[#F6CB43] -z-10 -rotate-1"
                  />
                </span>
              </span>
            </h1>
          </div>
        </div>

        {/* Mobile stickers row */}
        <div className="flex md:hidden flex-wrap justify-center gap-2 mt-6">
          <StickerBadge
            label="Full Stack Engineer"
            bg="#3157D5"
            color="#F7F6F2"
            icon="code"
            rotate={-2}
          />
          <span className="border-2 border-[#171512] bg-[#F04C91] text-[#F7F6F2] px-3 py-1 font-hand text-xl font-bold shadow-brutal-sm rotate-2">
            Sweat the details.
          </span>
        </div>

        {/* Value proposition flanked by two circular avatars */}
        <div className="mt-7 md:mt-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-center gap-6 md:gap-8">
          {/* Left circular avatar (studio portrait) */}
          <div className="hidden md:flex flex-col items-center -rotate-6 transition-transform hover:rotate-0">
            <div className="relative w-24 h-24 rounded-full border-[3px] border-[#171512] bg-[#F6CB43] p-1 shadow-brutal">
              <img
                src={ASSETS.portraitStudio}
                alt="Monisola Bello portrait"
                className="w-full h-full object-cover object-[50%_20%] rounded-full border border-[#171512]"
              />
              <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full border-2 border-[#171512] bg-[#F6CB43] flex items-center justify-center">
                <FaIcon name="star" size={12} className="text-[#171512]" />
              </span>
            </div>
            <span className="font-hand text-base text-[#171512] mt-1.5">that&apos;s me!</span>
          </div>

          {/* Center headline */}
          <div className="text-center">
            <p className="font-sans-editorial text-2xl sm:text-3xl md:text-[2.15rem] font-bold leading-[1.2] text-[#171512] max-w-2xl mx-auto">
              I design &amp; build digital experiences that feel{' '}
              <span className="marker-yellow">joyful</span>,{' '}
              <span className="marker-mint">sharp</span>, and{' '}
              <span className="marker-pink">human</span>.
            </p>
            <p className="mt-4 font-mono-meta text-xs text-[#3c3832] flex items-center justify-center gap-2 flex-wrap">
              <FaIcon name="graduation-cap" size={13} className="text-[#3157D5]" />
              <span>{PROFILE.university}</span>
              <span>·</span>
              <span>Always breaking, fixing &amp; learning</span>
            </p>
          </div>

          {/* Right circular avatar (her real GitHub Snoopy avatar!) */}
          <div className="hidden md:flex flex-col items-center rotate-6 transition-transform hover:rotate-0">
            <div className="relative w-24 h-24 rounded-full border-[3px] border-[#171512] bg-[#F04C91] p-1 shadow-brutal">
              <img
                src={ASSETS.githubAvatar}
                alt="Monisola GitHub avatar"
                className="w-full h-full object-cover rounded-full border border-[#171512]"
              />
              <span className="absolute -top-1 -left-1 w-7 h-7 rounded-full border-2 border-[#171512] bg-[#3157D5] text-white flex items-center justify-center">
                <FaIcon name="github" size={13} />
              </span>
            </div>
            <span className="font-hand text-base text-[#171512] mt-1.5">@moniiv2</span>
          </div>
        </div>

        {/* Mobile pair of circular avatars */}
        <div className="flex md:hidden items-center justify-center gap-4 mt-6">
          <img
            src={ASSETS.portraitStudio}
            alt="Monisola Bello portrait"
            className="w-16 h-16 object-cover object-[50%_20%] rounded-full border-2 border-[#171512] shadow-brutal-sm -rotate-3"
          />
          <FaIcon name="burst" size={18} className="text-[#F6CB43]" />
          <img
            src={ASSETS.githubAvatar}
            alt="Monisola GitHub avatar"
            className="w-16 h-16 object-cover rounded-full border-2 border-[#171512] shadow-brutal-sm rotate-3"
          />
        </div>

        {/* CTAs + decorative icons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onContactClick}
            className="group inline-flex items-center gap-3 px-7 py-3.5 border-2 border-[#171512] bg-[#171512] text-[#F7F6F2] font-mono-meta text-xs font-semibold shadow-brutal transition-all hover:-translate-y-0.5 hover:bg-[#3157D5] cursor-pointer"
          >
            <span className="w-6 h-6 rounded-full bg-[#F6CB43] text-[#171512] flex items-center justify-center transition-transform group-hover:rotate-12">
              <FaIcon name="paper-plane" size={11} />
            </span>
            CONTACT ME
          </button>

          <button
            type="button"
            onClick={onExploreWork}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 border-2 border-[#171512] bg-[#F7F6F2] text-[#171512] font-mono-meta text-xs font-semibold shadow-brutal transition-all hover:-translate-y-0.5 hover:bg-[#F6CB43] cursor-pointer"
          >
            <FaIcon name="folder-open" size={13} />
            SEE CASE STUDIES
            <FaIcon name="arrow-right" size={11} />
          </button>
        </div>

        {/* Tiny bottom doodle cue */}
        <div className="mt-10 flex items-center gap-3 text-[#3c3832]">
          <FaIcon name="asterisk" size={13} className="text-[#F04C91] animate-slow-spin" />
          <span className="font-hand text-xl">scroll down for the sketchbook</span>
          <FaIcon name="chevron-down" size={11} />
        </div>
      </div>
    </section>
  );
};
