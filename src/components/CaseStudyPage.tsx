import React from 'react';
import { FaIcon } from './FaIcon';
import { TapeStrip } from './ScrapbookElements';
import { FlashLearnMockup, SkyScramblerMockup, SnakeGameMockup } from './InteractiveMockups';
import { ASSETS, PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';

interface CaseStudyPageProps {
  project: ProjectCaseStudy;
  onBack: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  project,
  onBack,
  onSelectProject,
}) => {
  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const isDark = project.theme === 'dark';

  const renderShowcase = () => {
    switch (project.mockupType) {
      case 'ccg':
        return (
          <div className="border-2 border-[#171512] bg-[#171512] p-2.5 shadow-brutal-lg">
            <img
              src={ASSETS.ccgMockup}
              alt="Christmas Card Generator final showcase"
              className="w-full h-auto object-cover aspect-[3/2] block"
            />
          </div>
        );
      case 'flashlearn':
        return <FlashLearnMockup />;
      case 'skyscrambler':
        return <SkyScramblerMockup />;
      case 'snake':
        return <SnakeGameMockup />;
    }
  };

  return (
    <article className="animate-page-in px-5 sm:px-10 md:px-14 py-10 md:py-16">
      <div className="max-w-5xl mx-auto">
        {/* Back button */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 border-2 border-[#171512] bg-[#F7F6F2] font-mono-meta text-xs font-semibold shadow-brutal-sm hover:bg-[#F6CB43] transition-colors cursor-pointer mb-8"
        >
          <FaIcon name="arrow-left" size={12} />
          BACK TO PORTFOLIO
        </button>

        {/* 1. HERO TITLE & INTRO */}
        <div
          className={`relative border-2 border-[#171512] p-6 sm:p-10 shadow-brutal-lg ${
            isDark ? 'bg-[#171512] text-[#F7F6F2]' : 'bg-[#F6CB43] text-[#171512]'
          }`}
        >
          <TapeStrip variant="mint" width={88} rotate={-7} className="-top-3 left-8" />
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span
              className="px-3 py-1 border-2 border-[#171512] font-mono-meta text-xs font-bold"
              style={{ backgroundColor: project.tabColor, color: project.tabTextColor }}
            >
              CASE STUDY {project.number} · {project.category}
            </span>
            <span className="font-mono-meta text-xs opacity-80">{project.date}</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] tracking-tight">
            {project.title}
          </h1>
          <p className="mt-4 font-sans-editorial text-xl sm:text-2xl font-medium max-w-3xl leading-snug">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border-2 border-[#171512] font-mono-meta text-xs font-bold shadow-brutal-sm hover:-translate-y-0.5 transition-transform"
              style={{ backgroundColor: project.accentColor, color: project.accentTextColor }}
            >
              <FaIcon name="globe" size={12} />
              OPEN LIVE APP
              <FaIcon name="arrow-up-right" size={10} />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-3 border-2 font-mono-meta text-xs font-bold transition-colors ${
                isDark
                  ? 'border-[#F7F6F2]/40 text-[#F7F6F2] hover:bg-[#F7F6F2] hover:text-[#171512]'
                  : 'border-[#171512] bg-white text-[#171512] hover:bg-[#171512] hover:text-[#F6CB43]'
              }`}
            >
              <FaIcon name="github" size={14} />
              SOURCE CODE
            </a>
          </div>
        </div>

        {/* 2. PROJECT OVERVIEW STRIP */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 border-2 border-[#171512] bg-[#FAF9F4] shadow-brutal-sm">
          <div className="p-5 border-b-2 md:border-b-0 md:border-r-2 border-[#171512]">
            <p className="font-mono-meta text-[10px] text-[#3157D5] font-bold">ROLE</p>
            <p className="font-sans-editorial text-base font-bold mt-1">{project.role}</p>
          </div>
          <div className="p-5 border-b-2 md:border-b-0 md:border-r-2 border-[#171512]">
            <p className="font-mono-meta text-[10px] text-[#F04C91] font-bold">TIMELINE</p>
            <p className="font-sans-editorial text-base font-bold mt-1">{project.date}</p>
          </div>
          <div className="p-5">
            <p className="font-mono-meta text-[10px] text-[#171512] font-bold">TECH STACK</p>
            <p className="font-mono-meta text-[11px] mt-1 font-semibold leading-relaxed">
              {project.stack.join(' · ')}
            </p>
          </div>
        </div>

        <p className="mt-8 text-[17px] leading-relaxed text-[#171512] max-w-4xl">
          {project.overview}
        </p>

        {/* 8. Early hero interactive showcase */}
        <div className="mt-10 relative">
          <p className="font-hand text-2xl font-bold text-[#3157D5] mb-2">
            interactive preview ↓
          </p>
          {renderShowcase()}
        </div>

        {/* 3. THE PROBLEM & 4. RESEARCH & DISCOVERY */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border-2 border-[#171512] bg-white p-6 shadow-brutal -rotate-[0.6deg]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-[#171512] bg-[#F04C91] text-white font-mono-meta text-[10px] font-bold mb-3">
              <FaIcon name="bug" size={10} /> 01 · THE PROBLEM
            </span>
            <p className="text-[15px] leading-relaxed text-[#171512]">{project.problem}</p>
          </div>

          <div className="border-2 border-[#171512] bg-[#A9DDC6] p-6 shadow-brutal rotate-[0.6deg]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-[#171512] bg-[#171512] text-[#A9DDC6] font-mono-meta text-[10px] font-bold mb-3">
              <FaIcon name="compass" size={10} /> 02 · RESEARCH &amp; DISCOVERY
            </span>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#171512]">
              {project.research.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <FaIcon name="check" size={11} className="mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 5. DESIGN OBJECTIVES */}
        <section className="mt-14 border-2 border-[#171512] bg-[#FAF9F4] p-6 sm:p-8 shadow-brutal">
          <h2 className="font-display text-3xl sm:text-4xl text-[#171512] mb-5">
            03 · DESIGN OBJECTIVES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {project.objectives.map((obj, idx) => (
              <div
                key={idx}
                className="border-2 border-[#171512] bg-[#F6CB43] p-4 shadow-brutal-sm"
              >
                <span className="font-display text-3xl leading-none text-[#171512]/50">
                  0{idx + 1}
                </span>
                <p className="text-sm font-medium leading-relaxed text-[#171512] mt-2">
                  {obj}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. DESIGN & BUILD PROCESS */}
        <section className="mt-14">
          <h2 className="font-display text-3xl sm:text-4xl text-[#171512] mb-6">
            04 · PROCESS &amp; ARCHITECTURE
          </h2>
          <div className="space-y-4">
            {project.process.map((step, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center gap-3 border-2 border-[#171512] bg-white p-4 shadow-brutal-sm"
              >
                <span className="inline-block px-3 py-1 border-2 border-[#171512] bg-[#3157D5] text-white font-mono-meta text-xs font-bold shrink-0">
                  {step.step}
                </span>
                <p className="text-sm leading-relaxed text-[#171512]">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. WIREFRAMES & EXPLORATIONS (Blueprint flow diagram!) */}
        <section className="mt-14 blueprint-grid border-2 border-[#171512] p-6 sm:p-8 shadow-brutal relative">
          <TapeStrip variant="yellow" width={76} rotate={-9} className="-top-3 left-8" />
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <p className="font-hand text-2xl font-bold text-[#3157D5]">
                notebook flow sketch
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#171512]">
                05 · WIREFRAMES &amp; FLOW
              </h2>
            </div>
            <span className="font-mono-meta text-[10px] text-[#3157D5] font-semibold">
              BLUEPRINT REV. 2.0
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.wireframeNotes.map((node, idx) => (
              <div
                key={node.label}
                className="relative border-2 border-[#3157D5] bg-[#F7F6F2] p-4 shadow-brutal-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="w-9 h-9 border-2 border-[#171512] bg-[#F6CB43] flex items-center justify-center">
                    <FaIcon name={node.icon} size={15} />
                  </span>
                  <span className="font-mono-meta text-[10px] text-[#3157D5] font-bold">
                    STEP {idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-xl text-[#171512]">{node.label}</h3>
                <p className="text-xs text-[#3c3832] mt-1 leading-relaxed">{node.caption}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. IMPORTANT INTERACTIONS */}
        <section className="mt-14 border-2 border-[#171512] bg-[#171512] text-[#F7F6F2] p-6 sm:p-8 shadow-brutal">
          <h2 className="font-display text-3xl sm:text-4xl text-[#F6CB43] mb-5">
            06 · SIGNATURE INTERACTIONS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.interactions.map((inter, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 border border-[#F7F6F2]/25 bg-[#F7F6F2]/5 p-4"
              >
                <FaIcon name="bolt" size={14} className="text-[#F04C91] mt-0.5 shrink-0" />
                <p className="text-sm leading-relaxed">{inter}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 10. RESULTS & OUTCOMES */}
        <section className="mt-14">
          <h2 className="font-display text-3xl sm:text-4xl text-[#171512] mb-6">
            07 · OUTCOMES &amp; SNAPSHOT
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {project.stats.map((stat) => (
              <div
                key={stat.label}
                className="border-2 border-[#171512] p-5 shadow-brutal text-center"
                style={{
                  backgroundColor: stat.accent,
                  color:
                    stat.accent === '#171512' || stat.accent === '#3157D5' || stat.accent === '#F04C91'
                      ? '#F7F6F2'
                      : '#171512',
                }}
              >
                <p className="font-display text-4xl sm:text-5xl leading-none">{stat.value}</p>
                <p className="font-mono-meta text-[11px] font-bold mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 11. KEY LEARNINGS */}
        <section className="mt-14 border-2 border-[#171512] bg-[#FAF9F4] p-6 sm:p-8 shadow-brutal">
          <h2 className="font-display text-3xl sm:text-4xl text-[#171512] mb-4">
            08 · KEY LEARNINGS
          </h2>
          <ul className="space-y-3">
            {project.learnings.map((learning, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[15px] leading-relaxed">
                <span className="w-7 h-7 border-2 border-[#171512] bg-[#F6CB43] flex items-center justify-center shrink-0 mt-0.5">
                  <FaIcon name="lightbulb" size={12} />
                </span>
                <span>{learning}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* PREVIOUS / NEXT PROJECT NAVIGATION */}
        <nav
          aria-label="Case study pagination"
          className="mt-16 pt-8 border-t-2 border-dashed border-[#171512]/40 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="group border-2 border-[#171512] bg-white p-5 text-left shadow-brutal hover:bg-[#F6CB43] transition-colors cursor-pointer"
          >
            <span className="font-mono-meta text-[10px] font-bold text-[#3c3832] flex items-center gap-1.5">
              <FaIcon name="arrow-left" size={10} /> PREVIOUS PROJECT
            </span>
            <p className="font-display text-3xl text-[#171512] mt-1">
              {prevProject.number} · {prevProject.shortTitle}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="group border-2 border-[#171512] bg-[#171512] text-[#F7F6F2] p-5 text-right shadow-brutal hover:bg-[#3157D5] transition-colors cursor-pointer"
          >
            <span className="font-mono-meta text-[10px] font-bold text-[#F6CB43] flex items-center justify-end gap-1.5">
              NEXT PROJECT <FaIcon name="arrow-right" size={10} />
            </span>
            <p className="font-display text-3xl mt-1">
              {nextProject.number} · {nextProject.shortTitle}
            </p>
          </button>
        </nav>
      </div>
    </article>
  );
};
