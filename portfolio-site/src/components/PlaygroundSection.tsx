import React, { useEffect, useState } from 'react';
import { FaIcon } from './FaIcon';
import { SectionStamp, TapeStrip } from './ScrapbookElements';
import { CreativeCodingMockup, RpsMiniMockup } from './InteractiveMockups';
import { Playground3DToy } from './HeroCanvas3D';
import { ASSETS, PLAYGROUND_ITEMS, type PlaygroundItem } from '../data/portfolioData';

const renderCardBody = (item: PlaygroundItem) => {
  switch (item.type) {
    case 'rps':
      return <RpsMiniMockup />;
    case 'creative':
      return <CreativeCodingMockup />;
    case 'three-toy':
      return <Playground3DToy />;
    case 'sticker-timmy':
      return (
        <div className="border-2 border-[#171512] bg-white p-2 overflow-hidden">
          <img
            src={ASSETS.stickerTimmy}
            alt="Custom Timmy plaid folder icon"
            className="w-full h-44 object-contain bg-white"
            loading="lazy"
          />
        </div>
      );
    case 'sticker-star':
      return (
        <div className="border-2 border-[#171512] bg-[#FCE7F0] p-2 overflow-hidden">
          <img
            src={ASSETS.stickerStarFolder}
            alt="Pink folder icon with hand-painted yellow star"
            className="w-full h-44 object-contain"
            loading="lazy"
          />
        </div>
      );
    case 'github-avatar':
      return (
        <div className="border-2 border-[#171512] bg-[#FFFDF8] p-2 overflow-hidden">
          <img
            src={ASSETS.githubAvatar}
            alt="Monisola GitHub Snoopy avatar carrying love letters"
            className="w-full h-44 object-cover"
            loading="lazy"
          />
        </div>
      );
    case 'wheel':
      return (
        <div className="border-2 border-[#171512] bg-[#171512] p-5 flex flex-col items-center justify-center h-48 relative overflow-hidden">
          <div className="w-28 h-28 rounded-full border-4 border-[#F7F6F2] relative animate-slow-spin overflow-hidden">
            <div className="absolute inset-0 bg-[#F6CB43]" style={{ clipPath: 'polygon(50% 50%, 0 0, 100% 0)' }} />
            <div className="absolute inset-0 bg-[#3157D5]" style={{ clipPath: 'polygon(50% 50%, 100% 0, 100% 100%)' }} />
            <div className="absolute inset-0 bg-[#A9DDC6]" style={{ clipPath: 'polygon(50% 50%, 100% 100%, 0 100%)' }} />
            <div className="absolute inset-0 bg-[#F04C91]" style={{ clipPath: 'polygon(50% 50%, 0 100%, 0 0)' }} />
            <div className="absolute inset-[38%] rounded-full bg-[#171512] border-2 border-[#F7F6F2]" />
          </div>
          <span className="mt-3 font-mono-meta text-[10px] text-[#F6CB43]">
            SPIN TO DECIDE
          </span>
        </div>
      );
  }
};

export const PlaygroundSection: React.FC = () => {
  const [selected, setSelected] = useState<PlaygroundItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="playground"
      className="relative px-5 sm:px-10 md:px-14 py-20 md:py-24 border-b-2 border-[#171512]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionStamp
            eyebrow="Experiments, toys & side quests"
            title="JUST FOR FUN"
            accent="mint"
            align="left"
          />
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 border-2 border-[#171512] bg-[#F6CB43] px-3.5 py-1.5 font-mono-meta text-[11px] font-bold shadow-brutal-sm -rotate-2">
              <FaIcon name="flask" size={12} />
              CLICK ANY SCRAP TO INSPECT
            </span>
          </div>
        </div>

        {/* Playful asymmetrical collage grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8 items-start">
          {PLAYGROUND_ITEMS.map((item, idx) => {
            const isLightText = item.color === '#F7F6F2';
            const tapeVar =
              idx % 4 === 0
                ? 'yellow'
                : idx % 4 === 1
                  ? 'pink'
                  : idx % 4 === 2
                    ? 'mint'
                    : 'blue';

            return (
              <div
                key={item.id}
                onClick={() => setSelected(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(item);
                  }
                }}
                role="button"
                tabIndex={0}
                className={`relative border-2 border-[#171512] p-4 shadow-brutal transition-all duration-200 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-brutal-lg cursor-pointer text-left ${
                  item.id === 'rps-night-shift' ? 'lg:col-span-2' : ''
                }`}
                style={{
                  backgroundColor: item.bg,
                  color: item.color,
                  transform: `rotate(${item.rotate}deg)`,
                }}
              >
                <TapeStrip
                  variant={tapeVar}
                  width={68}
                  rotate={idx % 2 === 0 ? -11 : 10}
                  className="-top-3 left-1/2 -translate-x-1/2"
                />

                {/* Header meta */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 border font-mono-meta text-[10px] font-semibold ${
                      isLightText
                        ? 'border-[#F7F6F2]/40 bg-[#F7F6F2]/10'
                        : 'border-[#171512] bg-white/80'
                    }`}
                  >
                    <FaIcon name={item.icon} size={10} />
                    {item.tag}
                  </span>
                  <span className="font-mono-meta text-[10px] opacity-80">{item.year}</span>
                </div>

                {/* Live/Visual body */}
                {renderCardBody(item)}

                {/* Caption */}
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-2xl leading-none">{item.title}</h3>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed line-clamp-2 ${
                        isLightText ? 'text-[#F7F6F2]/80' : 'text-[#171512]/80'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                  <span
                    className={`w-8 h-8 border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                      isLightText
                        ? 'border-[#F7F6F2]/50 text-[#F7F6F2]'
                        : 'border-[#171512] bg-white text-[#171512]'
                    }`}
                  >
                    <FaIcon name="expand" size={12} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal Lightbox for detailed inspection */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#171512]/70 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="playground-modal-title"
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto border-[3px] border-[#171512] bg-[#F7F6F2] p-6 sm:p-8 shadow-brutal-lg animate-page-in"
            onClick={(e) => e.stopPropagation()}
          >
            <TapeStrip variant="yellow" width={88} rotate={-6} className="-top-3 left-8" />

            <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[#171512]">
              <div>
                <p className="font-mono-meta text-[11px] font-semibold text-[#3157D5]">
                  {selected.tag} · {selected.year}
                </p>
                <h3
                  id="playground-modal-title"
                  className="font-display text-4xl leading-none text-[#171512] mt-1"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="w-10 h-10 border-2 border-[#171512] bg-[#F04C91] text-white flex items-center justify-center shadow-brutal-sm cursor-pointer hover:bg-[#171512] transition-colors shrink-0"
                aria-label="Close modal"
              >
                <FaIcon name="xmark" size={16} />
              </button>
            </div>

            <div className="my-5">{renderCardBody(selected)}</div>

            <p className="text-[15px] leading-relaxed text-[#171512]">
              {selected.description}
            </p>

            <ul className="mt-4 space-y-2 border-2 border-[#171512] bg-white p-4">
              {selected.details.map((line, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#171512]">
                  <FaIcon name="check" size={12} className="text-[#3157D5] mt-1 shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              {selected.repoUrl && (
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-[#171512] bg-[#171512] text-[#F6CB43] font-mono-meta text-xs font-bold shadow-brutal-sm hover:bg-[#3157D5] hover:text-white transition-colors"
                >
                  <FaIcon name="github" size={14} />
                  VIEW ON GITHUB
                  <FaIcon name="arrow-up-right" size={10} />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-5 py-2.5 border-2 border-[#171512] bg-[#F6CB43] text-[#171512] font-mono-meta text-xs font-bold shadow-brutal-sm cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
