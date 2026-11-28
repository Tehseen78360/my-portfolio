import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Settings2,
  X,
} from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { PortfolioImage } from './PortfolioImage';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onEditProjects: () => void;
  onPlaceholderLinkClick: (projectTitle: string, linkType: 'GitHub Repository' | 'Live Demo') => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onEditProjects,
  onPlaceholderLinkClick,
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const isPlaceholderUrl = (url: string) =>
    !url || url.startsWith('#') || url.trim() === '';

  const handleExternalClick = (
    e: React.MouseEvent,
    url: string,
    projectTitle: string,
    linkType: 'GitHub Repository' | 'Live Demo'
  ) => {
    if (isPlaceholderUrl(url)) {
      e.preventDefault();
      onPlaceholderLinkClick(projectTitle, linkType);
    }
  };

  return (
    <section
      id="projects"
      className="py-20 lg:py-24 bg-[#F5F6FA] dark:bg-[#091426] border-b border-[#E3E5F2] dark:border-[#1B2B47]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[#5B4BC4] dark:text-[#B8ADF8] mb-2">
              Featured Projects
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white">
              Applied Machine Learning &amp; AI Case Studies
            </h2>
            <p className="text-sm text-[#4A5873] dark:text-[#9CADCA] mt-2 max-w-2xl">
              Practical predictive modeling, time-series simulation, and intelligent web applications. Repository and live demo URLs are configurable anytime.
            </p>
          </div>

          <button
            type="button"
            onClick={onEditProjects}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-[#DCE0EE] dark:border-[#233554] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Configure Project Links</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-2xl overflow-hidden border border-[#E2E5F2] dark:border-[#1D2F4E] bg-white dark:bg-[#0C192F] transition-all duration-200 hover:-translate-y-1 hover:border-[#9E92EC] dark:hover:border-[#7C6AE6]"
            >
              {/* 4:3 Visual Preview */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE9FA] dark:bg-[#0A1426] border-b border-[#E6E8F4] dark:border-[#1A2B48]">
                <PortfolioImage
                  src={project.image}
                  alt={project.title}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07101F]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white text-[#0B192C] shadow-sm cursor-pointer"
                  >
                    <span>Inspect Full Breakdown</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#596883] dark:text-[#98A7C4] mb-2">
                    <span className="font-mono-tabular font-medium text-[#5B4BC4] dark:text-[#B8ADF8]">
                      Project {String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#0B192C] dark:text-white leading-snug mb-3">
                    {project.title}
                  </h3>

                  <p className="text-[15px] text-[#354664] dark:text-[#C5D1E6] leading-relaxed mb-3">
                    {project.shortDescription}
                  </p>
                  <p className="text-sm text-[#596883] dark:text-[#9CADCA] leading-relaxed mb-5">
                    {project.detailedDescription}
                  </p>

                  {/* Technologies Used (Clean Unboxed Typography) */}
                  <div className="mb-5">
                    <p className="text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1.5">
                      Technologies Used
                    </p>
                    <p className="font-mono-tabular text-xs text-[#5B4BC4] dark:text-[#B8ADF8] leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Key Features */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-2">
                      Key Features
                    </p>
                    <ul className="space-y-1.5">
                      {project.keyFeatures.slice(0, 3).map((feature, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2 text-sm text-[#4A5873] dark:text-[#A9B8D4]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#5B4BC4] dark:text-[#B8ADF8] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Row */}
                <div className="pt-5 border-t border-[#ECEDF6] dark:border-[#182946] flex flex-wrap items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target={isPlaceholderUrl(project.githubUrl) ? undefined : '_blank'}
                    rel={isPlaceholderUrl(project.githubUrl) ? undefined : 'noopener noreferrer'}
                    onClick={(e) =>
                      handleExternalClick(e, project.githubUrl, project.title, 'GitHub Repository')
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium border border-[#D4D8EB] dark:border-[#273B5E] bg-[#FAFBFD] dark:bg-[#0D1B33] text-[#0B192C] dark:text-white hover:border-[#7C6AE6] dark:hover:border-[#B8ADF8] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub Repository</span>
                  </a>

                  <a
                    href={project.liveDemoUrl}
                    target={isPlaceholderUrl(project.liveDemoUrl) ? undefined : '_blank'}
                    rel={isPlaceholderUrl(project.liveDemoUrl) ? undefined : 'noopener noreferrer'}
                    onClick={(e) =>
                      handleExternalClick(e, project.liveDemoUrl, project.title, 'Live Demo')
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium bg-[#0B192C] text-white hover:bg-[#172E50] dark:bg-[#B8ADF8] dark:text-[#07101F] dark:hover:bg-[#D0C8FC] transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="ml-auto text-xs font-medium text-[#5B4BC4] dark:text-[#B8ADF8] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Case Study Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07101F]/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0C192F] border border-[#DCE0EE] dark:border-[#233554] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 dark:bg-[#0B192C]/95 text-[#0B192C] dark:text-white border border-[#DCE0EE] dark:border-[#233554] flex items-center justify-center hover:border-[#7C6AE6] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] overflow-hidden bg-[#ECE9FA] dark:bg-[#0A1426]">
              <PortfolioImage
                src={selectedProject.image}
                alt={selectedProject.title}
                fallbackTitle={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[#5B4BC4] dark:text-[#B8ADF8] mb-1">
                {selectedProject.category}
              </p>
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold text-[#0B192C] dark:text-white mb-3"
              >
                {selectedProject.title}
              </h3>
              <p className="text-sm sm:text-base text-[#354664] dark:text-[#C5D1E6] leading-relaxed mb-4">
                {selectedProject.shortDescription}
              </p>
              <p className="text-sm text-[#4A5873] dark:text-[#A9B8D4] leading-relaxed mb-6">
                {selectedProject.detailedDescription}
              </p>

              <div className="mb-6">
                <h4 className="text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-2">
                  Technologies Used
                </h4>
                <p className="font-mono-tabular text-xs text-[#5B4BC4] dark:text-[#B8ADF8]">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-2.5">
                  All Key Features
                </h4>
                <ul className="space-y-2">
                  {selectedProject.keyFeatures.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#4A5873] dark:text-[#A9B8D4]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#5B4BC4] dark:text-[#B8ADF8] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#ECEDF6] dark:border-[#182946] flex flex-wrap items-center gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target={isPlaceholderUrl(selectedProject.githubUrl) ? undefined : '_blank'}
                  rel={isPlaceholderUrl(selectedProject.githubUrl) ? undefined : 'noopener noreferrer'}
                  onClick={(e) =>
                    handleExternalClick(
                      e,
                      selectedProject.githubUrl,
                      selectedProject.title,
                      'GitHub Repository'
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium border border-[#D4D8EB] dark:border-[#273B5E] text-[#0B192C] dark:text-white hover:border-[#7C6AE6]"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
                <a
                  href={selectedProject.liveDemoUrl}
                  target={isPlaceholderUrl(selectedProject.liveDemoUrl) ? undefined : '_blank'}
                  rel={isPlaceholderUrl(selectedProject.liveDemoUrl) ? undefined : 'noopener noreferrer'}
                  onClick={(e) =>
                    handleExternalClick(
                      e,
                      selectedProject.liveDemoUrl,
                      selectedProject.title,
                      'Live Demo'
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F]"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
