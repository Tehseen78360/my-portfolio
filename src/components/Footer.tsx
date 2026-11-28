import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS } from './Navbar';

interface FooterProps {
  name: string;
  tagline: string;
  contact: {
    email: string;
    linkedinUrl: string;
    githubUrl: string;
  };
  onNavigate: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  name,
  tagline,
  contact,
  onNavigate,
}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#07101F] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E3E5F2] dark:border-[#1B2B47]">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold text-[#0B192C] dark:text-white mb-2">
              {name}
            </p>
            <p className="text-sm text-[#4A5873] dark:text-[#9CADCA] max-w-md leading-relaxed">
              {tagline}
            </p>
          </div>

          <div className="md:col-span-5">
            <p className="text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-3">
              Quick Navigation
            </p>
            <nav aria-label="Footer Navigation" className="grid grid-cols-3 gap-x-4 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="text-sm text-[#4A5873] hover:text-[#0B192C] dark:text-[#9CADCA] dark:hover:text-[#C8BFF8] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-3">
              Connect
            </p>
            <div className="flex items-center gap-3">
              <a
                href={contact.email.includes('[') ? '#contact' : `mailto:${contact.email}`}
                onClick={(e) => {
                  if (contact.email.includes('[')) {
                    e.preventDefault();
                    onNavigate('contact');
                  }
                }}
                aria-label="Email"
                className="w-10 h-10 rounded-lg border border-[#DCE0EE] dark:border-[#233554] flex items-center justify-center text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (contact.linkedinUrl.includes('your-profile')) {
                    e.preventDefault();
                    onNavigate('contact');
                  }
                }}
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg border border-[#DCE0EE] dark:border-[#233554] flex items-center justify-center text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (contact.githubUrl.includes('your-username')) {
                    e.preventDefault();
                    onNavigate('contact');
                  }
                }}
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg border border-[#DCE0EE] dark:border-[#233554] flex items-center justify-center text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#596883] dark:text-[#8E9FBF]">
          <p>
            © {year} {name}. All rights reserved.
          </p>
          <p>Aspiring AI &amp; Machine Learning Portfolio</p>
        </div>
      </div>
    </footer>
  );
};
