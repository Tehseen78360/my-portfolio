import React from 'react';
import { Briefcase, Building2, CheckSquare, Lightbulb, PencilLine } from 'lucide-react';
import { ExperienceItem } from '../types/portfolio';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  onEditExperience: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  experience,
  onEditExperience,
}) => {
  return (
    <section id="experience" className="py-20 lg:py-24 border-b border-[#E3E5F2] dark:border-[#1B2B47]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[#5B4BC4] dark:text-[#B8ADF8] mb-2">
              Professional Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white">
              Banking Internship &amp; Industry Exposure
            </h2>
            <p className="text-sm text-[#4A5873] dark:text-[#9CADCA] mt-2 max-w-2xl">
              Structured timeline for your banking internship. Update organization name, role, dates, responsibilities, and takeaways using the edit control.
            </p>
          </div>

          <button
            type="button"
            onClick={onEditExperience}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-[#DCE0EE] dark:border-[#233554] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <PencilLine className="w-3.5 h-3.5" />
            <span>Edit Experience</span>
          </button>
        </div>

        <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-[11px] sm:before:left-[19px] before:top-3 before:bottom-3 before:w-[1px] before:bg-[#D5D9EB] dark:before:bg-[#223556]">
          {experience.map((item) => (
            <article
              key={item.id}
              className="relative p-6 sm:p-8 rounded-2xl border border-[#E2E5F2] dark:border-[#1D2F4E] bg-white dark:bg-[#0B172B] transition-colors duration-200 hover:border-[#A79DF0] dark:hover:border-[#6A5ACD]"
            >
              {/* Timeline Marker */}
              <div
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[33px] top-7 w-6 h-6 rounded-full bg-[#ECE8FA] dark:bg-[#192B4E] border-2 border-[#7C6AE6] dark:border-[#B8ADF8] flex items-center justify-center"
              >
                <Briefcase className="w-3 h-3 text-[#0B192C] dark:text-[#B8ADF8]" />
              </div>

              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#ECEDF6] dark:border-[#182946]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#5B4BC4] dark:text-[#B8ADF8] mb-1">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Banking Sector Experience</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B192C] dark:text-white">
                    {item.position}
                  </h3>
                  <p className="text-base font-medium text-[#354664] dark:text-[#C5D1E6] mt-0.5">
                    {item.organization}
                  </p>
                </div>

                <span className="font-mono-tabular text-sm font-medium text-[#4A5873] dark:text-[#B8ADF8] whitespace-nowrap">
                  {item.duration}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-3">
                    <CheckSquare className="w-3.5 h-3.5 text-[#5B4BC4] dark:text-[#B8ADF8]" />
                    <span>Responsibilities</span>
                  </div>
                  <ul className="space-y-2 text-sm text-[#4A5873] dark:text-[#A9B8D4] leading-relaxed">
                    {item.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx}>{resp}</li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3">
                  <p className="text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-3">
                    Skills Learned
                  </p>
                  <ul className="space-y-2 text-sm text-[#4A5873] dark:text-[#A9B8D4]">
                    {item.skillsLearned.map((skill, sIdx) => (
                      <li key={sIdx}>{skill}</li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-3">
                    <Lightbulb className="w-3.5 h-3.5 text-[#5B4BC4] dark:text-[#B8ADF8]" />
                    <span>Professional Experience Gained</span>
                  </div>
                  <p className="text-sm text-[#4A5873] dark:text-[#A9B8D4] leading-relaxed">
                    {item.experienceGained}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
