import React from 'react';
import { FaIcon } from './FaIcon';
import { SectionStamp, TapeStrip } from './ScrapbookElements';
import { FlashLearnMockup, SkyScramblerMockup, SnakeGameMockup } from './InteractiveMockups';
import { ASSETS, PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectCaseStudy) => void;
}

const renderProjectVisual = (project: ProjectCaseStudy) => {
  switch (project.mockupType) {
    case 'ccg':
      return (
        <div className="relative">
          <TapeStrip variant="yellow" width={82} rotate={-9} className="-top-3 left-8" />
          <div className="border-2 border-[#171512] bg-[#0f0e0c] p-2 shadow-brutal-lg rotate-[1.2deg] hover:rotate-0 transition-transform duration-300">
            <img
              src={ASSETS.ccgMockup}
              alt="Christmas Card Generator ivory and crimson cotton card with emerald envelope"
              className="w-full h-auto object-cover aspect-[3/2] block"
              loading="lazy"
            />
          </div>
          <span className="hidden sm:inline-block absolute -bottom-3 -left-3 px-3 py-1 border-2 border-[#171512] bg-[#F6CB43] text-[#171512] font-hand text-xl font-bold shadow-brutal-sm -rotate-3">
            real SMTP email delivery!
          </span>
        </div>
      );
    case 'flashlearn':
      return (
        <div className="relative -rotate-[1deg] hover:rotate-0 transition-transform duration-300">
          <TapeStrip variant="mint" width={76} rotate={10} className="-top-3 right-8" />
          <FlashLearnMockup />
        </div>
      );
    case 'skyscrambler':
      return (
        <div className="relative rotate-[1deg] hover:rotate-0 transition-transform duration-300">
          <TapeStrip variant="pink" width={78} rotate={-8} className="-top-3 left-10" />
          <SkyScramblerMockup />
        </div>
      );
    case 'snake':
      return (
        <div className="relative -rotate-[0.8deg] hover:rotate-0 transition-transform duration-300">
          <TapeStrip variant="blue" width={78} rotate={7} className="-top-3 right-10" />
          <SnakeGameMockup />
        </div>
      );
  }
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenProject }) => {
  return (
    <section
      id="work"
      className="relative px-5 sm:px-10 md:px-14 py-20 md:py-24 border-b-2 border-[#171512]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <SectionStamp
            eyebrow="Pinned on GitHub @moniiv2"
            title="FEATURED WORK"
            accent="blue"
            align="left"
          />
          <p className="font-hand text-2xl text-[#171512] max-w-xs md:text-right rotate-1">
            Click any project to open the full editorial case study — or try the live previews right here!
          </p>
        </div>

        {/* Overlapping editorial black & yellow compositions */}
        <div className="space-y-16 md:space-y-20">
          {PROJECTS.map((project) => {
            const isDark = project.theme === 'dark';
            const cardBg = isDark ? 'bg-[#171512] text-[#F7F6F2]' : 'bg-[#F6CB43] text-[#171512]';
            const metaText = isDark ? 'text-[#F7F6F2]/75' : 'text-[#171512]/75';
            const borderCol = isDark ? 'border-[#171512]' : 'border-[#171512]';
            const chipClass = isDark
              ? 'border-[#F7F6F2]/30 text-[#F7F6F2] bg-[#F7F6F2]/10'
              : 'border-[#171512] text-[#171512] bg-[#F7F6F2]/70';

            return (
              <article
                key={project.id}
                className={`relative group ${project.featuredOffset}`}
              >
                {/* Overlapping folder tab on top */}
                <div className="flex items-end justify-between">
                  <div
                    className="inline-flex items-center gap-2.5 border-2 border-b-0 border-[#171512] px-4 py-1.5 font-mono-meta text-xs font-bold relative z-10"
                    style={{
                      backgroundColor: project.tabColor,
                      color: project.tabTextColor,
                    }}
                  >
                    <span>PROJECT {project.number}</span>
                    <span aria-hidden="true">·</span>
                    <span className="hidden sm:inline">{project.category}</span>
                  </div>
                  <span className="font-mono-meta text-[11px] text-[#3c3832] pb-1.5 hidden sm:inline">
                    {project.date}
                  </span>
                </div>

                {/* Main brutalist editorial slab */}
                <div
                  className={`relative border-2 ${borderCol} ${cardBg} p-6 sm:p-8 md:p-10 shadow-brutal-lg transition-transform duration-300 group-hover:-translate-y-1`}
                >
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-center ${
                      isDark ? '' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* Copy column */}
                    <div
                      className={`lg:col-span-5 space-y-5 ${
                        isDark ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-display text-6xl md:text-7xl leading-none opacity-25 select-none"
                          aria-hidden="true"
                        >
                          {project.number}
                        </span>
                        <span className={`font-mono-meta text-[10px] sm:hidden ${metaText}`}>
                          {project.date}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-4xl sm:text-5xl leading-[0.94] tracking-tight">
                          {project.title}
                        </h3>
                        <p className="mt-3 font-sans-editorial text-lg font-medium leading-snug">
                          {project.tagline}
                        </p>
                        <p className={`mt-3 text-sm leading-relaxed ${metaText}`}>
                          {project.summary}
                        </p>
                      </div>

                      {/* Stack stamps */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.stack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className={`px-2.5 py-0.5 border font-mono-meta text-[10px] font-semibold ${chipClass}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="inline-flex items-center gap-2.5 px-5 py-3 border-2 border-[#171512] font-mono-meta text-xs font-bold shadow-brutal-sm transition-all hover:-translate-y-0.5 cursor-pointer"
                          style={{
                            backgroundColor: project.accentColor,
                            color: project.accentTextColor,
                          }}
                        >
                          VIEW CASE STUDY
                          <FaIcon name="arrow-right" size={12} />
                        </button>

                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 px-4 py-3 border-2 font-mono-meta text-[11px] font-semibold transition-colors ${
                            isDark
                              ? 'border-[#F7F6F2]/40 text-[#F7F6F2] hover:bg-[#F7F6F2] hover:text-[#171512]'
                              : 'border-[#171512] text-[#171512] bg-white hover:bg-[#171512] hover:text-[#F6CB43]'
                          }`}
                        >
                          LIVE <FaIcon name="arrow-up-right" size={10} />
                        </a>

                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.shortTitle} GitHub repository`}
                          className={`w-10 h-10 border-2 flex items-center justify-center transition-colors ${
                            isDark
                              ? 'border-[#F7F6F2]/40 text-[#F7F6F2] hover:bg-[#F6CB43] hover:text-[#171512] hover:border-[#171512]'
                              : 'border-[#171512] text-[#171512] bg-white hover:bg-[#171512] hover:text-white'
                          }`}
                        >
                          <FaIcon name="github" size={16} />
                        </a>
                      </div>
                    </div>

                    {/* Visual / Interactive mockup column */}
                    <div
                      className={`lg:col-span-7 ${
                        isDark ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      {renderProjectVisual(project)}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
