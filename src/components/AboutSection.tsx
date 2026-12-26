import React from 'react';
import { FaIcon } from './FaIcon';
import {
  HandArrow,
  HandwrittenSquiggle,
  SectionStamp,
  TapeStrip,
} from './ScrapbookElements';
import {
  ASSETS,
  PROFILE,
  SKILL_STICKERS,
  STACK_STAMPS,
} from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section
      id='about'
      className='relative px-5 sm:px-10 md:px-14 py-20 md:py-24 border-b-2 border-[#171512]'
    >
      <div className='max-w-6xl mx-auto'>
        <SectionStamp eyebrow='About me' title="WHAT'S UP?" accent='pink' />

        {/* Asymmetrical 3-column editorial notebook spread */}
        <div className='mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start'>
          {/* LEFT: Large taped portrait photo */}
          <div className='lg:col-span-4 relative'>
            <div className='relative bg-white p-3 pb-5 border-2 border-[#171512] shadow-brutal-lg -rotate-2 hover:rotate-0 transition-transform duration-300'>
              <TapeStrip
                variant='yellow'
                width={88}
                rotate={-10}
                className='-top-3 left-6'
              />
              <TapeStrip
                variant='mint'
                width={66}
                rotate={14}
                className='-bottom-3 right-5'
              />
              <div className='overflow-hidden border border-[#171512] aspect-[4/5]'>
                <img
                  src={ASSETS.portraitStudio}
                  alt='Studio portrait of Monisola Bello'
                  className='w-full h-full object-cover object-[50%_20%]'
                  loading='lazy'
                />
              </div>
              <div className='mt-3 flex items-center justify-between px-1'>
                <p className='font-hand text-2xl font-semibold text-[#171512]'>
                  Hi, that&apos;s me!
                </p>
                <span className='font-mono-meta text-[10px] text-[#3c3832]'>
                  FIG. 01
                </span>
              </div>
            </div>
            <HandArrow
              direction='down-right'
              className='hidden lg:block w-16 h-12 absolute -right-10 top-12 z-20'
              stroke='#3157D5'
            />
          </div>

          {/* MIDDLE: Handwritten & editorial personal introduction */}
          <div className='lg:col-span-5 lg:px-3 pt-2'>
            <div className='inline-flex items-center gap-2 border-2 border-[#171512] bg-[#F6CB43] px-3 py-1 font-mono-meta text-[11px] font-semibold mb-5 shadow-brutal-sm -rotate-1'>
              <FaIcon name='thumbtack' size={11} />
              QUICK INTRO · KWASU CS GRAD
            </div>

            <div className='space-y-4 font-body text-[15.5px] leading-relaxed text-[#171512]'>
              {PROFILE.bioParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-sans-editorial text-lg font-medium leading-snug'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            <div className='my-5'>
              <HandwrittenSquiggle className='w-40 h-4' stroke='#F04C91' />
            </div>

            {/* Quirky handwritten pull-quote from her original About.jsx! */}
            <blockquote className='relative border-2 border-[#171512] bg-[#FAF9F4] p-4 shadow-brutal-sm rotate-[0.8deg]'>
              <FaIcon
                name='quote-left'
                size={18}
                className='text-[#3157D5] mb-1 block'
              />
              <p className='font-hand text-2xl sm:text-[1.7rem] font-bold leading-tight text-[#171512]'>
                &ldquo;Always breaking, fixing, and learning — and honestly, you
                probably want me in your office.&rdquo;
              </p>
              <footer className='mt-2 font-mono-meta text-[10px] text-[#3c3832]'>
                — MONISOLA BELLO · FULL STACK BUILDER
              </footer>
            </blockquote>

            {/* Small facts row */}
            <div className='mt-6 grid grid-cols-2 gap-3'>
              <div className='border-2 border-[#171512] bg-[#A9DDC6] p-3 shadow-brutal-sm'>
                <p className='font-display text-3xl leading-none text-[#171512]'>
                  04
                </p>
                <p className='font-mono-meta text-[10px] mt-1 font-semibold'>
                  FEATURED BUILDS
                </p>
              </div>
            </div>

            {/* RIGHT: Smaller workspace flatlay + cute folder sticker */}
            <div className='lg:col-span-3 flex flex-col gap-6 lg:pt-10'>
              <div className='relative bg-white p-2.5 pb-4 border-2 border-[#171512] shadow-brutal rotate-[2.5deg] hover:rotate-0 transition-transform duration-300'>
                <TapeStrip
                  variant='pink'
                  width={72}
                  rotate={8}
                  className='-top-3 right-5'
                />
                <div className='overflow-hidden border border-[#171512] aspect-[4/3]'>
                  <img
                    src={ASSETS.aboutWorkspace}
                    alt="Overhead flatlay of Monisola's notebook wireframes, laptop, iced coffee, highlighter, and masking tape"
                    className='w-full h-full object-cover'
                    loading='lazy'
                  />
                </div>
                <p className='font-hand text-xl text-[#171512] mt-2 text-center'>
                  desk fuel: coffee + wireframes
                </p>
              </div>

              {/* Secondary sticky card using her real cute Timmy folder icon */}
              <div className='relative border-2 border-[#171512] bg-[#F7F6F2] p-3 shadow-brutal-sm -rotate-2 flex items-center gap-3'>
                <TapeStrip
                  variant='blue'
                  width={54}
                  rotate={-12}
                  className='-top-2.5 -left-2'
                />
                <img
                  src={ASSETS.stickerTimmy}
                  alt='Playful plaid folder sticker'
                  className='w-14 h-12 object-cover border border-[#171512] bg-white shrink-0'
                  loading='lazy'
                />
                <div>
                  <p className='font-hand text-xl font-bold leading-none text-[#171512]'>
                    curiosity first
                  </p>
                  <p className='font-mono-meta text-[10px] text-[#3c3832] mt-1'>
                    code, play, repeat
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Capabilities — Colorful Scrapbook Stickers (NOT ordinary pill tags!) */}
          <div className='mt-20 pt-12 border-t-2 border-dashed border-[#171512]/35'>
            <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9'>
              <div>
                <p className='font-hand text-2xl font-bold text-[#3157D5]'>
                  What I bring to the table
                </p>
                <h3 className='font-display text-3xl sm:text-4xl text-[#171512] leading-none mt-1'>
                  CAPABILITY STICKER SHEET
                </h3>
              </div>
              <span className='font-mono-meta text-[11px] text-[#3c3832] flex items-center gap-1.5'>
                <FaIcon
                  name='wand-sparkles'
                  size={12}
                  className='text-[#F04C91]'
                />
                HOVER TO UN-TILT &amp; PEEL
              </span>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6'>
              {SKILL_STICKERS.map((skill) => {
                const shapeStyle =
                  skill.shape === 'jagged'
                    ? 'sticker-jagged px-6 py-6'
                    : skill.shape === 'tab'
                      ? 'rounded-t-2xl rounded-b-none px-5 py-5'
                      : 'px-5 py-5';

                return (
                  <div
                    key={skill.id}
                    className={`relative border-2 border-[#171512] shadow-brutal transition-all duration-200 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-brutal-lg ${shapeStyle}`}
                    style={{
                      backgroundColor: skill.bg,
                      color: skill.color,
                      transform: `rotate(${skill.rotate}deg)`,
                    }}
                  >
                    <div className='flex items-start justify-between gap-3'>
                      <span
                        className='w-11 h-11 border-2 border-[#171512] flex items-center justify-center shrink-0'
                        style={{
                          backgroundColor:
                            skill.color === '#F7F6F2' ||
                            skill.color === '#F6CB43'
                              ? '#F7F6F2'
                              : '#171512',
                          color:
                            skill.color === '#F7F6F2' ||
                            skill.color === '#F6CB43'
                              ? '#171512'
                              : '#F6CB43',
                        }}
                      >
                        <FaIcon name={skill.icon} size={19} />
                      </span>
                      <FaIcon
                        name='asterisk'
                        size={12}
                        className='opacity-55 mt-1'
                      />
                    </div>
                    <h4 className='font-display text-2xl leading-tight mt-4'>
                      {skill.label}
                    </h4>
                    <p className='font-mono-meta text-[11px] mt-1.5 opacity-90 font-medium'>
                      {skill.sublabel}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Tech stack ink stamps */}
            <div className='mt-10 flex flex-wrap items-center gap-2.5'>
              <span className='font-hand text-2xl font-bold text-[#171512] mr-2'>
                Daily toolkit →
              </span>
              {STACK_STAMPS.map((tool, idx) => (
                <span
                  key={tool}
                  className='px-3 py-1 border border-[#171512] bg-[#FAF9F4] font-mono-meta text-[11px] font-semibold text-[#171512] transition-transform hover:-translate-y-0.5'
                  style={{ transform: `rotate(${idx % 2 === 0 ? -1 : 1}deg)` }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
