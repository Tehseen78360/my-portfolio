export type SkillCategory = 'Programming' | 'Artificial Intelligence' | 'Data and Analytics';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: number;
  iconName: string;
  note: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  subjects: string[];
  achievements: string[];
  isPlaceholder?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  image: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl: string;
  liveDemoUrl: string;
  category: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  position: string;
  duration: string;
  responsibilities: string[];
  skillsLearned: string[];
  experienceGained: string;
  isPlaceholder?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  completionDate: string;
  imageUrl?: string;
  credentialNote: string;
  isPlaceholder?: boolean;
}

export type BlogTopic =
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Deep Learning'
  | 'Python Programming'
  | 'Data Science'
  | 'Technology Trends'
  | 'Learning Journey';

export interface BlogArticle {
  id: string;
  title: string;
  topic: BlogTopic;
  shortDescription: string;
  publicationDate: string;
  readTime: string;
  image: string;
  content: string[];
}

export interface CvDocument {
  fileName: string;
  dataUrl: string;
  uploadedAt: string;
}

export interface PortfolioConfig {
  profile: {
    name: string;
    brandMark: string;
    welcomeMessage: string;
    headline: string;
    heroIntro: string;
    tagline: string;
    profileImage: string;
    aboutAcademic: string;
    aboutAiJourney: string;
    aboutMission: string;
  };
  contact: {
    email: string;
    linkedinUrl: string;
    githubUrl: string;
    location: string;
  };
  cv: CvDocument | null;
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  certificates: CertificateItem[];
  articles: BlogArticle[];
}
