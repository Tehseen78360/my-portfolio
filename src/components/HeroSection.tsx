import React from 'react';
import { ArrowDownRight, Download, FileUp, Sparkles } from 'lucide-react';
import { CvDocument } from '../types/portfolio';
import { NeuralBackdrop } from './NeuralBackdrop';
import { PortfolioImage } from './PortfolioImage';

interface HeroSectionProps {
  name: string;
  welcomeMessage: string;
  headline: string;
  heroIntro: string;
  profileImage: string;
  cv: CvDocument | null;
  isDark: boolean;
  onExploreProjects: () => void;
  onDownloadCv: () => void;
  onOpenCustomizerProfile: () => void;
}

const FOCUS_PILLARS = [
  {
    index: '01',
    title: 'Machine Learning',
    detail: 'Supervised modeling, cross-validation & tabular predictive analytics',
  },
  {
    index: '02',
    title: 'Deep Learning & AI',
    detail: 'Neural network architectures & applied AI API workflows',
  },
  {
    index: '03',
    title: 'Python & Data Science',
    detail: 'End-to-end preprocessing, exploratory modeling & visualization',
  },
  {
    index: '04',
    title: 'Banking Exposure',
    detail: 'Structured analytical rigor & real-world operational discipline',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  name,
  welcomeMessage,
  headline,
  heroIntro,
  profileImage,
  cv,
  isDark,
  onExploreProjects,
  onDownloadCv,
  onOpenCustomizerProfile,
}) => {
  return (
    <section
      id="home"
      className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden border-b border-[#E3E5F2] dark:border-[#1B2B47]"
    >
      <NeuralBackdrop isDark={isDark} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-center py-4 lg:py-8">
            <p className="text-sm font-medium tracking-wide text-[#5B4BC4] dark:text-[#B8ADF8] mb-3">
              {welcomeMessage}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#0B192C] dark:text-white leading-[1.08] mb-4">
              {name}
            </h1>

            <p className="font-display text-xl sm:text-2xl font-medium text-[#2A3B59] dark:text-[#D9D3FA] mb-6 leading-snug">
              {headline}
            </p>

            <p className="text-base sm:text-lg text-[#4A5873] dark:text-[#A9B8D4] max-w-2xl leading-relaxed mb-8">
              {heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium bg-[#0B192C] text-white hover:bg-[#172E50] dark:bg-[#B8ADF8] dark:text-[#07101F] dark:hover:bg-[#D0C8FC] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6AE6]"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium border border-[#C9CEE2] dark:border-[#2C3F63] bg-white/90 dark:bg-[#0D1B33]/90 text-[#0B192C] dark:text-white hover:border-[#7C6AE6] dark:hover:border-[#B8ADF8] hover:bg-[#F3F0FC] dark:hover:bg-[#132645] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6AE6]"
              >
                {cv ? <Download className="w-4 h-4" /> : <FileUp className="w-4 h-4" />}
                <span>{cv ? 'Download My CV' : 'Download / Upload CV'}</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#596883] dark:text-[#8E9FBF]">
              <span>Artificial Intelligence</span>
              <span aria-hidden="true">·</span>
              <span>Machine Learning</span>
              <span aria-hidden="true">·</span>
              <span>Data Science</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenCustomizerProfile}
                className="inline-flex items-center gap-1 text-[#5B4BC4] dark:text-[#B8ADF8] hover:underline cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Personalize Profile &amp; Upload CV</span>
              </button>
            </div>
          </div>

          {/* Right Editorial Portrait Column */}
          <div className="lg:col-span-5 flex items-stretch">
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#DFE2F0] dark:border-[#1E3152] bg-[#ECE9FA] dark:bg-[#0D1B33] min-h-[340px] lg:min-h-[420px]">
              <PortfolioImage
                src={profileImage}
                alt={`Profile portrait of ${name}`}
                fallbackTitle={name}
                className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07101F]/85 via-[#07101F]/35 to-transparent p-6">
                <p className="text-xs font-medium text-[#D9D3FA] tracking-wide">
                  Portfolio Profile
                </p>
                <p className="font-display text-lg font-semibold text-white mt-0.5 truncate">
                  {name}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Highlight Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-[#E3E5F2] dark:border-[#1B2B47] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FOCUS_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="group p-5 rounded-xl border border-[#E6E8F4] dark:border-[#1A2B48] bg-white/80 dark:bg-[#0B172B]/85 transition-colors duration-200 hover:border-[#9E92EC] dark:hover:border-[#7C6AE6]"
            >
              <span className="font-mono-tabular text-xs font-medium text-[#5B4BC4] dark:text-[#B8ADF8]">
                {pillar.index}
              </span>
              <h2 className="font-display text-base font-semibold text-[#0B192C] dark:text-white mt-1.5">
                {pillar.title}
              </h2>
              <p className="text-sm text-[#4A5873] dark:text-[#9CADCA] mt-1 leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
