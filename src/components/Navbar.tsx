import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  brandName: string;
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  brandName,
  activeSection,
  isDark,
  onToggleTheme,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-[#E3E5F2] dark:border-[#1B2B47] bg-[#FAFBFD]/90 dark:bg-[#07101F]/90 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#0B192C] dark:text-white whitespace-nowrap shrink-0 max-w-[190px] truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6AE6] rounded"
        >
          {brandName}
        </a>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6AE6] rounded ${
                  isActive
                    ? 'text-[#0B192C] dark:text-[#C8BFF8]'
                    : 'text-[#4A5873] hover:text-[#0B192C] dark:text-[#A5B3CC] dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#7C6AE6] dark:bg-[#B8ADF8] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Theme Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE0EE] dark:border-[#233554] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] dark:hover:border-[#A79DF0] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6AE6]"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-[#0B192C] text-white hover:bg-[#172E50] dark:bg-[#B8ADF8] dark:text-[#07101F] dark:hover:bg-[#CFC6FC] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6AE6]"
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE0EE] dark:border-[#233554] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C6AE6]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E3E5F2] dark:border-[#1B2B47] bg-[#FAFBFD] dark:bg-[#07101F] px-4 py-4 shadow-lg">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#ECE8FA] text-[#0B192C] dark:bg-[#192A4A] dark:text-[#C8BFF8]'
                      : 'text-[#3F4D68] hover:bg-[#F1EFFA] dark:text-[#B4C1D9] dark:hover:bg-[#0D1B33]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-3 pt-3 border-t border-[#E3E5F2] dark:border-[#1B2B47] sm:hidden">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="flex w-full items-center justify-center px-4 py-2.5 text-sm font-medium rounded-lg bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F]"
            >
              Contact Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
