import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Braces,
  Code2,
  Cpu,
  Filter,
  GitBranch,
  LineChart,
  Network,
  Palette,
  Settings2,
  Table2,
  Terminal,
} from 'lucide-react';
import { SkillCategory, SkillItem } from '../types/portfolio';

interface SkillsSectionProps {
  skills: SkillItem[];
  onManageSkills: () => void;
}

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Programming',
  'Artificial Intelligence',
  'Data and Analytics',
];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Terminal,
  Code2,
  Palette,
  Braces,
  Cpu,
  GitBranch,
  Network,
  BarChart3,
  LineChart,
  Table2,
  Filter,
};

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, onManageSkills }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return skills;
    return skills.filter((s) => s.category === selectedCategory);
  }, [skills, selectedCategory]);

  return (
    <section id="skills" className="py-20 lg:py-24 border-b border-[#E3E5F2] dark:border-[#1B2B47]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-[#5B4BC4] dark:text-[#B8ADF8] mb-2">
              Technical Skills
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white">
              Core Engineering, AI &amp; Analytics Stack
            </h2>
          </div>

          <button
            type="button"
            onClick={onManageSkills}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-[#DCE0EE] dark:border-[#233554] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Manage Skills</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-[#EEF0F8] dark:bg-[#0D1B33] border border-[#E0E3F0] dark:border-[#1B2E4E] mb-10"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F] shadow-sm'
                    : 'text-[#4A5873] hover:text-[#0B192C] dark:text-[#A5B3CC] dark:hover:text-white'
                }`}
              >
                {category === 'All' ? 'All Skills' : category}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill) => {
            const IconComponent = ICON_MAP[skill.iconName] || Cpu;
            return (
              <div
                key={skill.id}
                className="group p-6 rounded-xl border border-[#E4E7F4] dark:border-[#1C2E4C] bg-white dark:bg-[#0B172B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9A8EEB] dark:hover:border-[#7C6AE6]"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#F0EDFC] dark:bg-[#172848] text-[#0B192C] dark:text-[#C8BFF8] flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold text-[#0B192C] dark:text-white truncate">
                        {skill.name}
                      </h3>
                      <p className="text-xs text-[#596883] dark:text-[#8E9FBF] truncate">
                        {skill.category}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-tabular text-sm font-medium text-[#5B4BC4] dark:text-[#B8ADF8] shrink-0">
                    {skill.proficiency}%
                  </span>
                </div>

                {/* Progress Indicator */}
                <div
                  className="h-2 w-full rounded-full bg-[#ECEEF7] dark:bg-[#162642] overflow-hidden mb-3"
                  role="progressbar"
                  aria-valuenow={skill.proficiency}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${skill.name} proficiency ${skill.proficiency}%`}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0B192C] to-[#7C6AE6] dark:from-[#7C6AE6] dark:to-[#C8BFF8] transition-all duration-300"
                    style={{ width: `${Math.min(100, Math.max(0, skill.proficiency))}%` }}
                  />
                </div>

                <p className="text-xs text-[#4A5873] dark:text-[#9CADCA] leading-relaxed">
                  {skill.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
