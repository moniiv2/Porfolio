import { useEffect, useState } from 'react';
import { Navbar, type NavSectionId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { PlaygroundSection } from './components/PlaygroundSection';
import { ContactSection } from './components/ContactSection';
import { CaseStudyPage } from './components/CaseStudyPage';
import { FaIcon } from './components/FaIcon';
import { PROFILE, PROJECTS, type ProjectCaseStudy } from './data/portfolioData';

function getProjectFromHash(): ProjectCaseStudy | null {
  const hash = window.location.hash;
  if (hash.startsWith('#/case-study/')) {
    const id = hash.replace('#/case-study/', '');
    return PROJECTS.find((p) => p.id === id) ?? null;
  }
  return null;
}

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(() =>
    getProjectFromHash()
  );

  // Sync browser back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      const found = getProjectFromHash();
      setActiveProject(found);
      if (found) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Track active section via IntersectionObserver while on main page
  useEffect(() => {
    if (activeProject) return;
    const sectionIds: NavSectionId[] = ['home', 'about', 'work', 'playground', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeProject]);

  const handleNavigate = (section: NavSectionId) => {
    if (activeProject) {
      window.location.hash = `#${section}`;
      setActiveProject(null);
      window.setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenProject = (project: ProjectCaseStudy) => {
    setActiveProject(project);
    window.location.hash = `#/case-study/${project.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToPortfolio = () => {
    setActiveProject(null);
    window.location.hash = '#work';
    window.setTimeout(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <div className="min-h-screen px-2.5 sm:px-5 md:px-8 py-3 sm:py-6 md:py-8">
      {/* Main inset warm off-white ruled paper sheet sitting on outer grey grid */}
      <div className="paper-sheet max-w-[1320px] mx-auto overflow-x-clip">
        <Navbar
          activeSection={activeSection}
          isCaseStudyView={Boolean(activeProject)}
          onNavigate={handleNavigate}
        />

        <main className="relative z-10">
          {activeProject ? (
            <CaseStudyPage
              project={activeProject}
              onBack={handleBackToPortfolio}
              onSelectProject={handleOpenProject}
            />
          ) : (
            <div className="animate-page-in">
              <HeroSection
                onContactClick={() => handleNavigate('contact')}
                onExploreWork={() => handleNavigate('work')}
              />
              <AboutSection />
              <ProjectsSection onOpenProject={handleOpenProject} />
              <PlaygroundSection />
              <ContactSection />
            </div>
          )}
        </main>

        {/* Minimal Editorial Scrapbook Footer */}
        <footer className="relative z-10 border-t-2 border-[#171512] bg-[#171512] text-[#F7F6F2] px-5 sm:px-10 md:px-14 py-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full border-2 border-[#F6CB43] bg-[#F6CB43] text-[#171512] font-display text-sm flex items-center justify-center">
                {PROFILE.initials}
              </span>
              <span className="font-mono-meta text-[11px]">
                © {new Date().getFullYear()} {PROFILE.name} — BUILT WITH REACT, TS &amp; THREE.JS
              </span>
            </div>
            <div className="flex items-center gap-4 font-mono-meta text-[11px]">
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="inline-flex items-center gap-1.5 text-[#F6CB43] hover:underline cursor-pointer"
              >
                BACK TO TOP <FaIcon name="chevron-left" size={10} className="rotate-90" />
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F7F6F2] hover:text-[#A9DDC6]"
              >
                <FaIcon name="github" size={13} /> @MONIIV2
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
