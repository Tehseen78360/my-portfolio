import React, { useState } from 'react';
import {
  Check,
  Download,
  FileUp,
  ImagePlus,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  BlogArticle,
  BlogTopic,
  CertificateItem,
  EducationItem,
  ExperienceItem,
  PortfolioConfig,
  SkillCategory,
  SkillItem,
} from '../types/portfolio';

export type CustomizerTab =
  | 'profile'
  | 'education'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'certificates'
  | 'blog'
  | 'contact';

interface PortfolioCustomizerProps {
  isOpen: boolean;
  activeTab: CustomizerTab;
  config: PortfolioConfig;
  onClose: () => void;
  onChangeTab: (tab: CustomizerTab) => void;
  onUpdateConfig: (updater: (prev: PortfolioConfig) => PortfolioConfig) => void;
  onResetDefaults: () => void;
}

const TABS: Array<{ id: CustomizerTab; label: string }> = [
  { id: 'profile', label: 'Profile & CV' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming',
  'Artificial Intelligence',
  'Data and Analytics',
];

const BLOG_TOPICS: BlogTopic[] = [
  'Artificial Intelligence',
  'Machine Learning',
  'Deep Learning',
  'Python Programming',
  'Data Science',
  'Technology Trends',
  'Learning Journey',
];

export const PortfolioCustomizer: React.FC<PortfolioCustomizerProps> = ({
  isOpen,
  activeTab,
  config,
  onClose,
  onChangeTab,
  onUpdateConfig,
  onResetDefaults,
}) => {
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<SkillCategory>('Artificial Intelligence');
  const [newSkillProficiency, setNewSkillProficiency] = useState(80);

  const [newArticleTitle, setNewArticleTitle] = useState('');
  const [newArticleTopic, setNewArticleTopic] = useState<BlogTopic>('Artificial Intelligence');
  const [newArticleSummary, setNewArticleSummary] = useState('');
  const [newArticleBody, setNewArticleBody] = useState('');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const notify = (message: string) => {
    setSavedNotice(message);
    setTimeout(() => setSavedNotice(null), 2200);
  };

  const readFileAsDataUrl = (file: File, onDone: (url: string) => void) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onDone(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readFileAsDataUrl(file, (dataUrl) => {
      onUpdateConfig((prev) => ({
        ...prev,
        cv: {
          fileName: file.name,
          dataUrl,
          uploadedAt: new Date().toLocaleDateString(),
        },
      }));
      notify(`CV "${file.name}" uploaded — Download My CV is now active.`);
    });
  };

  const handleProfilePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readFileAsDataUrl(file, (dataUrl) => {
      onUpdateConfig((prev) => ({
        ...prev,
        profile: { ...prev.profile, profileImage: dataUrl },
      }));
      notify('Profile photo updated.');
    });
  };

  const handleCertificateImageUpload = (
    certId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readFileAsDataUrl(file, (dataUrl) => {
      onUpdateConfig((prev) => ({
        ...prev,
        certificates: prev.certificates.map((c) =>
          c.id === certId ? { ...c, imageUrl: dataUrl, isPlaceholder: false } : c
        ),
      }));
      notify('Certificate image uploaded.');
    });
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    const newSkill: SkillItem = {
      id: `skill-${Date.now()}`,
      name: newSkillName.trim(),
      category: newSkillCategory,
      proficiency: newSkillProficiency,
      iconName: 'Cpu',
      note: 'Custom added technical capability.',
    };
    onUpdateConfig((prev) => ({ ...prev, skills: [...prev.skills, newSkill] }));
    setNewSkillName('');
    setNewSkillProficiency(80);
    notify(`Added "${newSkill.name}" to Skills.`);
  };

  const handleAddEducation = () => {
    const newEdu: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: '[New Degree / Certification]',
      institution: '[University or Institute Name]',
      duration: '[Start Year – End Year]',
      subjects: ['[Relevant Subject 1]', '[Relevant Subject 2]'],
      achievements: ['[Academic Achievement]'],
      isPlaceholder: true,
    };
    onUpdateConfig((prev) => ({ ...prev, education: [...prev.education, newEdu] }));
    notify('Added new education entry.');
  };

  const handleAddExperience = () => {
    const newExp: ExperienceItem = {
      id: `exp-${Date.now()}`,
      organization: '[Organization Name]',
      position: '[Position Title]',
      duration: '[Month Year – Month Year]',
      responsibilities: ['[Key Responsibility 1]', '[Key Responsibility 2]'],
      skillsLearned: ['[Skill Learned 1]', '[Skill Learned 2]'],
      experienceGained: '[Summary of professional experience gained.]',
      isPlaceholder: true,
    };
    onUpdateConfig((prev) => ({ ...prev, experience: [...prev.experience, newExp] }));
    notify('Added new experience entry.');
  };

  const handleAddCertificate = () => {
    const newCert: CertificateItem = {
      id: `cert-${Date.now()}`,
      title: '[New Certificate Title]',
      issuer: '[Issuing Organization]',
      completionDate: '[Completion Date]',
      credentialNote: 'Upload your certificate image above to replace the placeholder preview.',
      isPlaceholder: true,
    };
    onUpdateConfig((prev) => ({ ...prev, certificates: [...prev.certificates, newCert] }));
    notify('Added certificate slot.');
  };

  const handlePublishArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArticleTitle.trim() || !newArticleSummary.trim()) return;
    const paragraphs = newArticleBody
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    const article: BlogArticle = {
      id: `blog-${Date.now()}`,
      title: newArticleTitle.trim(),
      topic: newArticleTopic,
      shortDescription: newArticleSummary.trim(),
      publicationDate: new Date().toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
      readTime: `${Math.max(2, Math.ceil((paragraphs.join(' ').split(' ').length || 120) / 180))} min read`,
      image: '/src/assets/images/blog_deep_learning_1795447244441.jpg',
      content: paragraphs.length > 0 ? paragraphs : [newArticleSummary.trim()],
    };
    onUpdateConfig((prev) => ({ ...prev, articles: [article, ...prev.articles] }));
    setNewArticleTitle('');
    setNewArticleSummary('');
    setNewArticleBody('');
    notify('Published new article to Blog.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-config.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported portfolio-config.json.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customize Portfolio Content"
      className="fixed inset-0 z-50 flex justify-end bg-[#07101F]/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl h-full bg-white dark:bg-[#0B172B] border-l border-[#DCE0EE] dark:border-[#1E3152] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E3E5F2] dark:border-[#1B2B47] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B192C] dark:text-white">
              Portfolio Studio Editor
            </h2>
            <p className="text-xs text-[#596883] dark:text-[#98A7C4]">
              Changes save automatically in your browser.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#DCE0EE] dark:border-[#24375A] text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={onResetDefaults}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#DCE0EE] dark:border-[#24375A] text-[#4A5873] dark:text-[#A9B8D4] hover:border-rose-400 hover:text-rose-600 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close customizer"
              className="w-9 h-9 rounded-lg border border-[#DCE0EE] dark:border-[#24375A] flex items-center justify-center text-[#0B192C] dark:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 py-2.5 border-b border-[#E3E5F2] dark:border-[#1B2B47] flex items-center gap-1.5 overflow-x-auto bg-[#F7F8FC] dark:bg-[#081223]">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F]'
                  : 'text-[#4A5873] hover:text-[#0B192C] dark:text-[#A5B3CC] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {savedNotice && (
          <div className="mx-6 mt-4 px-4 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 text-xs font-medium text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>{savedNotice}</span>
          </div>
        )}

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl border border-[#E2E5F2] dark:border-[#1E3152] bg-[#FAFBFD] dark:bg-[#081223] space-y-4">
                <p className="text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA]">
                  CV / Resume Upload (Enables “Download My CV”)
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F] cursor-pointer">
                    <FileUp className="w-3.5 h-3.5" />
                    <span>{config.cv ? 'Replace CV File' : 'Upload CV (PDF / DOCX)'}</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf"
                      onChange={handleCvUpload}
                      className="sr-only"
                    />
                  </label>
                  {config.cv && (
                    <span className="text-xs text-[#4A5873] dark:text-[#A9B8D4]">
                      Active: <strong>{config.cv.fileName}</strong>
                    </span>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#E2E5F2] dark:border-[#1E3152] bg-[#FAFBFD] dark:bg-[#081223] space-y-3">
                <p className="text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA]">
                  Profile Photo
                </p>
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-[#DCE0EE] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white cursor-pointer">
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Upload Profile Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfilePhotoUpload}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    value={config.profile.name}
                    onChange={(e) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        profile: {
                          ...prev.profile,
                          name: e.target.value,
                          brandMark: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#081223] text-[#0B192C] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1">
                    Professional Headline
                  </label>
                  <input
                    type="text"
                    value={config.profile.headline}
                    onChange={(e) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, headline: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#081223] text-[#0B192C] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1">
                  Hero Introduction
                </label>
                <textarea
                  rows={3}
                  value={config.profile.heroIntro}
                  onChange={(e) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, heroIntro: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#081223] text-[#0B192C] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1">
                  About: Academic Background
                </label>
                <textarea
                  rows={3}
                  value={config.profile.aboutAcademic}
                  onChange={(e) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, aboutAcademic: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#081223] text-[#0B192C] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1">
                  About: Python, AI &amp; Data Science Journey
                </label>
                <textarea
                  rows={3}
                  value={config.profile.aboutAiJourney}
                  onChange={(e) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, aboutAiJourney: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#081223] text-[#0B192C] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1">
                  About: Real-World Problem-Solving Goal
                </label>
                <textarea
                  rows={3}
                  value={config.profile.aboutMission}
                  onChange={(e) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, aboutMission: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#081223] text-[#0B192C] dark:text-white"
                />
              </div>
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#4A5873] dark:text-[#A9B8D4]">
                  Edit your real degree details, subjects (comma-separated), and achievements.
                </p>
                <button
                  type="button"
                  onClick={handleAddEducation}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Entry</span>
                </button>
              </div>

              {config.education.map((edu, idx) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-xl border border-[#E2E5F2] dark:border-[#1E3152] bg-[#FAFBFD] dark:bg-[#081223] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#5B4BC4] dark:text-[#B8ADF8]">
                      Education #{idx + 1}
                    </span>
                    {config.education.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateConfig((prev) => ({
                            ...prev,
                            education: prev.education.filter((e) => e.id !== edu.id),
                          }))
                        }
                        className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        education: prev.education.map((item) =>
                          item.id === edu.id ? { ...item, degree: e.target.value } : item
                        ),
                      }))
                    }
                    placeholder="Degree Name"
                    className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          education: prev.education.map((item) =>
                            item.id === edu.id ? { ...item, institution: e.target.value } : item
                          ),
                        }))
                      }
                      placeholder="University / Institute"
                      className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                    />
                    <input
                      type="text"
                      value={edu.duration}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          education: prev.education.map((item) =>
                            item.id === edu.id ? { ...item, duration: e.target.value } : item
                          ),
                        }))
                      }
                      placeholder="Duration (e.g., 2022 – 2026)"
                      className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                    />
                  </div>
                  <input
                    type="text"
                    value={edu.subjects.join(', ')}
                    onChange={(e) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        education: prev.education.map((item) =>
                          item.id === edu.id
                            ? {
                                ...item,
                                subjects: e.target.value
                                  .split(',')
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : item
                        ),
                      }))
                    }
                    placeholder="Subjects (comma separated)"
                    className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                  />
                  <textarea
                    rows={2}
                    value={edu.achievements.join('\n')}
                    onChange={(e) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        education: prev.education.map((item) =>
                          item.id === edu.id
                            ? {
                                ...item,
                                achievements: e.target.value
                                  .split('\n')
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : item
                        ),
                      }))
                    }
                    placeholder="Achievements (one per line)"
                    className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddSkill}
                className="p-4 rounded-xl border border-[#E2E5F2] dark:border-[#1E3152] bg-[#FAFBFD] dark:bg-[#081223] space-y-3"
              >
                <p className="text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA]">
                  Add New Skill
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    placeholder="Skill name (e.g., PyTorch)"
                    className="px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                  />
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value as SkillCategory)}
                    className="px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                  >
                    {SKILL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={10}
                      max={100}
                      value={newSkillProficiency}
                      onChange={(e) => setNewSkillProficiency(Number(e.target.value))}
                      className="w-20 px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                    />
                    <button
                      type="submit"
                      className="flex-1 px-3 py-2 rounded-lg text-xs font-medium bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F] cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </form>

              <div className="space-y-3">
                {config.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-3.5 rounded-xl border border-[#E2E5F2] dark:border-[#1E3152] flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#081223]"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#0B192C] dark:text-white truncate">
                        {skill.name}
                      </p>
                      <p className="text-xs text-[#596883] dark:text-[#98A7C4]">{skill.category}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={skill.proficiency}
                        onChange={(e) =>
                          onUpdateConfig((prev) => ({
                            ...prev,
                            skills: prev.skills.map((s) =>
                              s.id === skill.id
                                ? { ...s, proficiency: Number(e.target.value) }
                                : s
                            ),
                          }))
                        }
                        aria-label={`${skill.name} proficiency`}
                        className="w-24 accent-[#7C6AE6]"
                      />
                      <span className="font-mono-tabular text-xs font-medium w-9 text-right text-[#0B192C] dark:text-[#C8BFF8]">
                        {skill.proficiency}%
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateConfig((prev) => ({
                            ...prev,
                            skills: prev.skills.filter((s) => s.id !== skill.id),
                          }))
                        }
                        aria-label={`Remove ${skill.name}`}
                        className="text-rose-600 hover:text-rose-700 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-4">
              <p className="text-xs text-[#4A5873] dark:text-[#A9B8D4]">
                Configure real GitHub repository URLs and Live Demo URLs for each project.
              </p>
              {config.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-4 rounded-xl border border-[#E2E5F2] dark:border-[#1E3152] bg-[#FAFBFD] dark:bg-[#081223] space-y-3"
                >
                  <p className="text-sm font-semibold text-[#0B192C] dark:text-white">
                    {proj.title}
                  </p>
                  <div>
                    <label className="block text-[11px] font-medium text-[#596883] dark:text-[#98A7C4] mb-1">
                      GitHub Repository URL
                    </label>
                    <input
                      type="url"
                      value={proj.githubUrl}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === proj.id ? { ...p, githubUrl: e.target.value } : p
                          ),
                        }))
                      }
                      placeholder="https://github.com/username/repo"
                      className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#596883] dark:text-[#98A7C4] mb-1">
                      Live Demo URL
                    </label>
                    <input
                      type="url"
                      value={proj.liveDemoUrl}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === proj.id ? { ...p, liveDemoUrl: e.target.value } : p
                          ),
                        }))
                      }
                      placeholder="https://your-demo-url.com"
                      className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#4A5873] dark:text-[#A9B8D4]">
                  Update your banking internship details without touching code.
                </p>
                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Role</span>
                </button>
              </div>

              {config.experience.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="p-4 rounded-xl border border-[#E2E5F2] dark:border-[#1E3152] bg-[#FAFBFD] dark:bg-[#081223] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#5B4BC4] dark:text-[#B8ADF8]">
                      Experience #{idx + 1}
                    </span>
                    {config.experience.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateConfig((prev) => ({
                            ...prev,
                            experience: prev.experience.filter((item) => item.id !== exp.id),
                          }))
                        }
                        className="text-xs text-rose-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={exp.organization}
                    onChange={(e) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        experience: prev.experience.map((item) =>
                          item.id === exp.id ? { ...item, organization: e.target.value } : item
                        ),
                      }))
                    }
                    placeholder="Organization Name"
                    className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={exp.position}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          experience: prev.experience.map((item) =>
                            item.id === exp.id ? { ...item, position: e.target.value } : item
                          ),
                        }))
                      }
                      placeholder="Internship Position"
                      className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                    />
                    <input
                      type="text"
                      value={exp.duration}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          experience: prev.experience.map((item) =>
                            item.id === exp.id ? { ...item, duration: e.target.value } : item
                          ),
                        }))
                      }
                      placeholder="Duration"
                      className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={exp.responsibilities.join('\n')}
                    onChange={(e) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        experience: prev.experience.map((item) =>
                          item.id === exp.id
                            ? {
                                ...item,
                                responsibilities: e.target.value
                                  .split('\n')
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : item
                        ),
                      }))
                    }
                    placeholder="Responsibilities (one per line)"
                    className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                  />
                  <input
                    type="text"
                    value={exp.skillsLearned.join(', ')}
                    onChange={(e) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        experience: prev.experience.map((item) =>
                          item.id === exp.id
                            ? {
                                ...item,
                                skillsLearned: e.target.value
                                  .split(',')
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              }
                            : item
                        ),
                      }))
                    }
                    placeholder="Skills Learned (comma separated)"
                    className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                  />
                  <textarea
                    rows={2}
                    value={exp.experienceGained}
                    onChange={(e) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        experience: prev.experience.map((item) =>
                          item.id === exp.id ? { ...item, experienceGained: e.target.value } : item
                        ),
                      }))
                    }
                    placeholder="Professional Experience Gained"
                    className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#4A5873] dark:text-[#A9B8D4]">
                  Upload your real certificate images and edit titles, issuers, and dates.
                </p>
                <button
                  type="button"
                  onClick={handleAddCertificate}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Certificate</span>
                </button>
              </div>

              {config.certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="p-4 rounded-xl border border-[#E2E5F2] dark:border-[#1E3152] bg-[#FAFBFD] dark:bg-[#081223] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#ECE8FA] dark:bg-[#172848] text-[#0B192C] dark:text-[#C8BFF8] cursor-pointer">
                      <ImagePlus className="w-3.5 h-3.5" />
                      <span>{cert.imageUrl ? 'Replace Image' : 'Upload Certificate Image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleCertificateImageUpload(cert.id, e)}
                        className="sr-only"
                      />
                    </label>
                    {config.certificates.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateConfig((prev) => ({
                            ...prev,
                            certificates: prev.certificates.filter((c) => c.id !== cert.id),
                          }))
                        }
                        className="text-xs text-rose-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={cert.title}
                    onChange={(e) =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        certificates: prev.certificates.map((c) =>
                          c.id === cert.id ? { ...c, title: e.target.value } : c
                        ),
                      }))
                    }
                    placeholder="Certificate Title"
                    className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={cert.issuer}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          certificates: prev.certificates.map((c) =>
                            c.id === cert.id ? { ...c, issuer: e.target.value } : c
                          ),
                        }))
                      }
                      placeholder="Issuing Organization"
                      className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                    />
                    <input
                      type="text"
                      value={cert.completionDate}
                      onChange={(e) =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          certificates: prev.certificates.map((c) =>
                            c.id === cert.id ? { ...c, completionDate: e.target.value } : c
                          ),
                        }))
                      }
                      placeholder="Completion Date"
                      className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'blog' && (
            <div className="space-y-6">
              <form
                onSubmit={handlePublishArticle}
                className="p-4 rounded-xl border border-[#E2E5F2] dark:border-[#1E3152] bg-[#FAFBFD] dark:bg-[#081223] space-y-3"
              >
                <p className="text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA]">
                  Publish New Article
                </p>
                <input
                  type="text"
                  value={newArticleTitle}
                  onChange={(e) => setNewArticleTitle(e.target.value)}
                  placeholder="Article Title"
                  required
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                />
                <select
                  value={newArticleTopic}
                  onChange={(e) => setNewArticleTopic(e.target.value as BlogTopic)}
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                >
                  {BLOG_TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={newArticleSummary}
                  onChange={(e) => setNewArticleSummary(e.target.value)}
                  placeholder="Short description"
                  required
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                />
                <textarea
                  rows={4}
                  value={newArticleBody}
                  onChange={(e) => setNewArticleBody(e.target.value)}
                  placeholder="Full article paragraphs (separate paragraphs with Enter)"
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-medium bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F] cursor-pointer"
                >
                  Publish Article
                </button>
              </form>

              <div className="space-y-3">
                {config.articles.map((art) => (
                  <div
                    key={art.id}
                    className="p-3.5 rounded-xl border border-[#E2E5F2] dark:border-[#1E3152] flex items-center justify-between gap-3 bg-white dark:bg-[#081223]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B192C] dark:text-white truncate">
                        {art.title}
                      </p>
                      <p className="text-xs text-[#596883] dark:text-[#98A7C4]">
                        {art.topic} · {art.publicationDate}
                      </p>
                    </div>
                    {config.articles.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateConfig((prev) => ({
                            ...prev,
                            articles: prev.articles.filter((a) => a.id !== art.id),
                          }))
                        }
                        aria-label={`Delete ${art.title}`}
                        className="text-rose-600 p-1 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={config.contact.email}
                  onChange={(e) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, email: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#081223] text-[#0B192C] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  value={config.contact.linkedinUrl}
                  onChange={(e) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, linkedinUrl: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1">
                  GitHub Profile URL
                </label>
                <input
                  type="url"
                  value={config.contact.githubUrl}
                  onChange={(e) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, githubUrl: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B192C] dark:text-[#E8E4FA] mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={config.contact.location}
                  onChange={(e) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, location: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg text-sm border border-[#D5D9EC] dark:border-[#24375A] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-white"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
