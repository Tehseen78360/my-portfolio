import React, { useEffect, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { NAV_ITEMS, Navbar } from './components/Navbar';
import { CustomizerTab, PortfolioCustomizer } from './components/PortfolioCustomizer';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { DEFAULT_PORTFOLIO_CONFIG } from './data/defaultPortfolio';
import { PortfolioConfig } from './types/portfolio';

const STORAGE_KEY = 'ai_ml_portfolio_config_v1';
const THEME_STORAGE_KEY = 'ai_ml_portfolio_theme_v1';

export default function App() {
  const [config, setConfig] = useState<PortfolioConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PORTFOLIO_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // Fall back to default config if storage is unavailable
    }
    return DEFAULT_PORTFOLIO_CONFIG;
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme) return savedTheme === 'dark';
    } catch {
      // Ignore storage error
    }
    return false;
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [customizerOpen, setCustomizerOpen] = useState<boolean>(false);
  const [customizerTab, setCustomizerTab] = useState<CustomizerTab>('profile');
  const [noticeModal, setNoticeModal] = useState<{
    title: string;
    message: string;
    actionLabel: string;
    targetTab: CustomizerTab;
  } | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage error
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const openCustomizerAt = (tab: CustomizerTab) => {
    setCustomizerTab(tab);
    setCustomizerOpen(true);
  };

  const handleDownloadCv = () => {
    if (config.cv?.dataUrl) {
      const link = document.createElement('a');
      link.href = config.cv.dataUrl;
      link.download = config.cv.fileName || 'CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    setNoticeModal({
      title: 'Upload Your CV to Enable Instant Download',
      message:
        'No CV file has been uploaded yet. Upload your PDF or Word CV in the Portfolio Studio Editor, and the "Download My CV" button will immediately download your file for recruiters.',
      actionLabel: 'Upload CV Now',
      targetTab: 'profile',
    });
  };

  const handlePlaceholderProjectLink = (
    projectTitle: string,
    linkType: 'GitHub Repository' | 'Live Demo'
  ) => {
    setNoticeModal({
      title: `Configure ${linkType}`,
      message: `The ${linkType} link for "${projectTitle}" is currently set to a placeholder. Add your real URL in the Projects configuration tab to make this button open directly.`,
      actionLabel: 'Set Project URL',
      targetTab: 'projects',
    });
  };

  const handleResetDefaults = () => {
    setConfig(DEFAULT_PORTFOLIO_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#0B192C] dark:bg-[#07101F] dark:text-[#F4F6FB] transition-colors duration-200">
      <Navbar
        brandName={config.profile.brandMark || config.profile.name}
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={navigateToSection}
      />

      <main>
        <HeroSection
          name={config.profile.name}
          welcomeMessage={config.profile.welcomeMessage}
          headline={config.profile.headline}
          heroIntro={config.profile.heroIntro}
          profileImage={config.profile.profileImage}
          cv={config.cv}
          isDark={isDark}
          onExploreProjects={() => navigateToSection('projects')}
          onDownloadCv={handleDownloadCv}
          onOpenCustomizerProfile={() => openCustomizerAt('profile')}
        />

        <AboutSection
          name={config.profile.name}
          profileImage={config.profile.profileImage}
          aboutAcademic={config.profile.aboutAcademic}
          aboutAiJourney={config.profile.aboutAiJourney}
          aboutMission={config.profile.aboutMission}
          onEditAbout={() => openCustomizerAt('profile')}
        />

        <EducationSection
          education={config.education}
          onEditEducation={() => openCustomizerAt('education')}
        />

        <SkillsSection
          skills={config.skills}
          onManageSkills={() => openCustomizerAt('skills')}
        />

        <ProjectsSection
          projects={config.projects}
          onEditProjects={() => openCustomizerAt('projects')}
          onPlaceholderLinkClick={handlePlaceholderProjectLink}
        />

        <ExperienceSection
          experience={config.experience}
          onEditExperience={() => openCustomizerAt('experience')}
        />

        <CertificatesSection
          certificates={config.certificates}
          ownerName={config.profile.name}
          onManageCertificates={() => openCustomizerAt('certificates')}
        />

        <BlogSection
          articles={config.articles}
          authorName={config.profile.name}
          onWriteArticle={() => openCustomizerAt('blog')}
        />

        <ContactSection
          contact={config.contact}
          onEditContact={() => openCustomizerAt('contact')}
        />
      </main>

      <Footer
        name={config.profile.name}
        tagline={config.profile.tagline}
        contact={config.contact}
        onNavigate={navigateToSection}
      />

      {/* Floating Portfolio Customizer Trigger */}
      <button
        type="button"
        onClick={() => openCustomizerAt('profile')}
        aria-label="Open Portfolio Customizer"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F] shadow-lg border border-white/15 dark:border-[#07101F]/15 hover:scale-[1.02] transition-transform cursor-pointer whitespace-nowrap"
      >
        <SlidersHorizontal className="w-3.5 h-3.5" />
        <span>Customize Portfolio</span>
      </button>

      {/* Actionable Placeholder Notice Modal */}
      {noticeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07101F]/70 backdrop-blur-sm"
          onClick={() => setNoticeModal(null)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#0C192F] border border-[#DCE0EE] dark:border-[#233554] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setNoticeModal(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-lg border border-[#DCE0EE] dark:border-[#233554] flex items-center justify-center text-[#0B192C] dark:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3
              id="notice-modal-title"
              className="font-display text-lg font-bold text-[#0B192C] dark:text-white pr-8 mb-2"
            >
              {noticeModal.title}
            </h3>
            <p className="text-sm text-[#4A5873] dark:text-[#A9B8D4] leading-relaxed mb-6">
              {noticeModal.message}
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setNoticeModal(null)}
                className="px-4 py-2 rounded-lg text-xs font-medium border border-[#DCE0EE] dark:border-[#233554] text-[#4A5873] dark:text-[#A9B8D4] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = noticeModal.targetTab;
                  setNoticeModal(null);
                  openCustomizerAt(target);
                }}
                className="px-4 py-2 rounded-lg text-xs font-medium bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F] cursor-pointer"
              >
                {noticeModal.actionLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      <PortfolioCustomizer
        isOpen={customizerOpen}
        activeTab={customizerTab}
        config={config}
        onClose={() => setCustomizerOpen(false)}
        onChangeTab={setCustomizerTab}
        onUpdateConfig={setConfig}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
