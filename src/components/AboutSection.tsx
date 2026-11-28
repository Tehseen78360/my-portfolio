import React from 'react';
import { PencilLine } from 'lucide-react';
import { PortfolioImage } from './PortfolioImage';

interface AboutSectionProps {
  name: string;
  profileImage: string;
  aboutAcademic: string;
  aboutAiJourney: string;
  aboutMission: string;
  onEditAbout: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  name,
  profileImage,
  aboutAcademic,
  aboutAiJourney,
  aboutMission,
  onEditAbout,
}) => {
  return (
    <section id="about" className="py-20 lg:py-24 border-b border-[#E3E5F2] dark:border-[#1B2B47]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[#5B4BC4] dark:text-[#B8ADF8] mb-2">
              About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white">
              Analytical Curiosity Meets Applied Intelligence
            </h2>
          </div>

          <button
            type="button"
            onClick={onEditAbout}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-[#DCE0EE] dark:border-[#233554] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <PencilLine className="w-3.5 h-3.5" />
            <span>Edit Bio</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Profile Image */}
          <div className="lg:col-span-5 flex items-stretch">
            <div className="w-full rounded-2xl overflow-hidden border border-[#DFE2F0] dark:border-[#1E3152] bg-[#F1EFFA] dark:bg-[#0D1B33] min-h-[320px]">
              <PortfolioImage
                src={profileImage}
                alt={`Editorial portrait representing ${name}`}
                fallbackTitle={name}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right Column: Structured Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="p-6 rounded-xl border border-[#E6E8F4] dark:border-[#1A2B48] bg-white dark:bg-[#0B172B]">
                <h3 className="font-display text-lg font-semibold text-[#0B192C] dark:text-white mb-2">
                  01. Academic Background &amp; Analytical Foundation
                </h3>
                <p className="text-[15px] text-[#4A5873] dark:text-[#A9B8D4] leading-relaxed">
                  {aboutAcademic}
                </p>
              </div>

              <div className="p-6 rounded-xl border border-[#E6E8F4] dark:border-[#1A2B48] bg-white dark:bg-[#0B172B]">
                <h3 className="font-display text-lg font-semibold text-[#0B192C] dark:text-white mb-2">
                  02. Learning Journey in Python, AI &amp; Data Science
                </h3>
                <p className="text-[15px] text-[#4A5873] dark:text-[#A9B8D4] leading-relaxed">
                  {aboutAiJourney}
                </p>
              </div>

              <div className="p-6 rounded-xl border border-[#E6E8F4] dark:border-[#1A2B48] bg-white dark:bg-[#0B172B]">
                <h3 className="font-display text-lg font-semibold text-[#0B192C] dark:text-white mb-2">
                  03. Technology-Driven Real-World Problem Solving
                </h3>
                <p className="text-[15px] text-[#4A5873] dark:text-[#A9B8D4] leading-relaxed">
                  {aboutMission}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
