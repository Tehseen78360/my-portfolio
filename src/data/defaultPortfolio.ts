import { PortfolioConfig } from '../types/portfolio';

export const DEFAULT_PORTFOLIO_CONFIG: PortfolioConfig = {
  profile: {
    name: '[YOUR NAME]',
    brandMark: '[YOUR NAME]',
    welcomeMessage: 'Welcome to my portfolio',
    headline: 'Aspiring AI & Machine Learning Enthusiast',
    heroIntro:
      'Focused on building practical, data-driven intelligence through Python, Machine Learning, and analytical problem-solving to tackle real-world challenges.',
    tagline:
      'Bridging analytical curiosity, Python engineering, and Machine Learning to build thoughtful real-world solutions.',
    profileImage: '/src/assets/images/portrait_profile_1795447245066.jpg',
    aboutAcademic:
      'I am a dedicated student with a growing academic foundation in computing, mathematics, and quantitative analysis. My coursework and independent study have shaped a structured approach to breaking down complex, ambiguous problems into measurable data questions.',
    aboutAiJourney:
      'My curiosity for Artificial Intelligence and Machine Learning led me into Python programming and the broader Data Science ecosystem. From cleaning raw tabular datasets and engineering meaningful features to training predictive models and evaluating error metrics, I enjoy every stage of the analytical pipeline.',
    aboutMission:
      'Beyond theory, I am passionate about exploring emerging AI technologies and APIs to turn models into accessible tools. My long-term goal is to design reliable, technology-based solutions that create measurable value across industry and society.',
  },
  contact: {
    email: '[your.email@example.com]',
    linkedinUrl: 'https://linkedin.com/in/your-profile',
    githubUrl: 'https://github.com/your-username',
    location: '[Your City, Country]',
  },
  cv: null,
  education: [
    {
      id: 'edu-1',
      degree: '[Degree Name — e.g., Bachelor of Science in Computer Science / Data Science]',
      institution: '[Institute or University Name]',
      duration: '[Academic Duration — e.g., 2022 – 2026]',
      subjects: [
        '[Subject 1 — e.g., Machine Learning & Pattern Recognition]',
        '[Subject 2 — e.g., Data Structures & Algorithms]',
        '[Subject 3 — e.g., Probability & Statistics]',
        '[Subject 4 — e.g., Database Management Systems]',
      ],
      achievements: [
        '[Academic Achievement 1 — e.g., Dean’s List / Scholarship Recipient]',
        '[Academic Achievement 2 — e.g., Capstone Project / Research Distinction]',
      ],
      isPlaceholder: true,
    },
    {
      id: 'edu-2',
      degree: '[Higher Secondary / Pre-University Qualification]',
      institution: '[College or School Name]',
      duration: '[Academic Duration — e.g., 2020 – 2022]',
      subjects: [
        '[Core Subject 1 — e.g., Mathematics]',
        '[Core Subject 2 — e.g., Computer Science]',
        '[Core Subject 3 — e.g., Physics / Economics]',
      ],
      achievements: [
        '[Academic Achievement — Replace with your own honors or distinction]',
      ],
      isPlaceholder: true,
    },
  ],
  skills: [
    {
      id: 'skill-python',
      name: 'Python',
      category: 'Programming',
      proficiency: 88,
      iconName: 'Terminal',
      note: 'Core language for scripting, data pipelines, and ML experimentation.',
    },
    {
      id: 'skill-html',
      name: 'HTML',
      category: 'Programming',
      proficiency: 85,
      iconName: 'Code2',
      note: 'Semantic document structure and accessible web interfaces.',
    },
    {
      id: 'skill-css',
      name: 'CSS',
      category: 'Programming',
      proficiency: 82,
      iconName: 'Palette',
      note: 'Responsive layouts, modern grid systems, and clean visual styling.',
    },
    {
      id: 'skill-js',
      name: 'JavaScript',
      category: 'Programming',
      proficiency: 78,
      iconName: 'Braces',
      note: 'Interactive frontend logic, DOM updates, and API integration.',
    },
    {
      id: 'skill-ai',
      name: 'Artificial Intelligence',
      category: 'Artificial Intelligence',
      proficiency: 84,
      iconName: 'Cpu',
      note: 'Applied intelligent workflows, prompt orchestration, and AI API integration.',
    },
    {
      id: 'skill-ml',
      name: 'Machine Learning',
      category: 'Artificial Intelligence',
      proficiency: 86,
      iconName: 'GitBranch',
      note: 'Supervised regression, classification, cross-validation, and model tuning.',
    },
    {
      id: 'skill-dl',
      name: 'Deep Learning',
      category: 'Artificial Intelligence',
      proficiency: 75,
      iconName: 'Network',
      note: 'Neural network fundamentals, layered architectures, and representation learning.',
    },
    {
      id: 'skill-da',
      name: 'Data Analysis',
      category: 'Data and Analytics',
      proficiency: 90,
      iconName: 'BarChart3',
      note: 'Exploratory analysis, trend identification, and structured insight synthesis.',
    },
    {
      id: 'skill-dv',
      name: 'Data Visualization',
      category: 'Data and Analytics',
      proficiency: 85,
      iconName: 'LineChart',
      note: 'Translating multivariate metrics into clear, decision-ready visual narratives.',
    },
    {
      id: 'skill-excel',
      name: 'Microsoft Excel',
      category: 'Data and Analytics',
      proficiency: 88,
      iconName: 'Table2',
      note: 'Pivot tables, lookup modeling, financial/operational spreadsheets, and reporting.',
    },
    {
      id: 'skill-dp',
      name: 'Data Preprocessing',
      category: 'Data and Analytics',
      proficiency: 87,
      iconName: 'Filter',
      note: 'Missing-value imputation, encoding, scaling, outlier handling, and feature engineering.',
    },
  ],
  projects: [
    {
      id: 'proj-academic',
      title: 'Student Academic Performance Prediction',
      shortDescription:
        'A machine learning project that predicts students’ academic performance using educational and demographic data.',
      detailedDescription:
        'Designed an end-to-end supervised learning workflow that examines study habits, attendance patterns, prior assessments, and demographic indicators to forecast academic outcomes early. The system helps identify learners who may benefit from timely academic support while highlighting the strongest predictive factors.',
      image: '/src/assets/images/project_academic_ml_1795447244683.jpg',
      technologies: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib'],
      keyFeatures: [
        'Automated data preprocessing pipeline handling categorical encoding and missing values',
        'Comparative evaluation across Linear Regression, Random Forest, and Gradient Boosting',
        'Feature importance interpretation linking study habits and attendance to predicted scores',
        'Cross-validated performance metrics (RMSE, MAE, R²) for reliable generalization',
      ],
      githubUrl: '#configure-github-student-performance',
      liveDemoUrl: '#configure-demo-student-performance',
      category: 'Machine Learning',
    },
    {
      id: 'proj-electricity',
      title: 'Electricity Demand Simulator',
      shortDescription:
        'A project focused on analyzing and simulating electricity demand using historical electricity consumption data.',
      detailedDescription:
        'Built an analytical forecasting and simulation model over historical electricity load records to study daily, weekly, and seasonal consumption rhythms. Enables scenario testing under varying demand baselines to support load planning and energy efficiency analysis.',
      image: '/src/assets/images/project_electricity_sim_1795447245090.jpg',
      technologies: ['Python', 'Time-Series Analysis', 'Pandas', 'Data Visualization', 'Regression'],
      keyFeatures: [
        'Temporal feature extraction capturing hourly peaks, weekday/weekend cycles, and seasonality',
        'Interactive scenario simulation for testing baseline vs. peak load fluctuations',
        'Visual comparison between historical consumption curves and simulated demand trajectories',
        'Anomaly inspection workflow for identifying unexpected consumption spikes',
      ],
      githubUrl: '#configure-github-electricity-simulator',
      liveDemoUrl: '#configure-demo-electricity-simulator',
      category: 'Data Science',
    },
    {
      id: 'proj-fmcg',
      title: 'FMCG Inventory Price Prediction',
      shortDescription:
        'A machine learning project focused on inventory analysis and price prediction.',
      detailedDescription:
        'Developed a predictive analytics solution tailored for Fast-Moving Consumer Goods (FMCG) datasets, connecting stock turnover rates, product categories, and seasonal market signals to forecast inventory pricing dynamics and reduce stock valuation uncertainty.',
      image: '/src/assets/images/project_fmcg_price_1795447245403.jpg',
      technologies: ['Python', 'Machine Learning', 'Feature Engineering', 'Excel', 'Seaborn'],
      keyFeatures: [
        'Inventory turnover and category-level pricing exploratory analysis',
        'Outlier detection and normalization across heterogeneous SKU pricing tiers',
        'Predictive regression modeling for estimating future unit price movements',
        'Structured reporting charts summarizing inventory margin and variance trends',
      ],
      githubUrl: '#configure-github-fmcg-pricing',
      liveDemoUrl: '#configure-demo-fmcg-pricing',
      category: 'Machine Learning',
    },
    {
      id: 'proj-ai-apps',
      title: 'AI-Powered Applications',
      shortDescription:
        'Applications developed using artificial intelligence tools and APIs.',
      detailedDescription:
        'A collection of practical web and productivity prototypes integrating modern AI APIs and structured prompt workflows to automate summarization, data extraction, and interactive user assistance with clean frontend engineering.',
      image: '/src/assets/images/project_ai_apps_1795447244770.jpg',
      technologies: ['JavaScript', 'HTML', 'CSS', 'AI APIs', 'Prompt Engineering'],
      keyFeatures: [
        'Modular API integration patterns with clean error handling and response formatting',
        'Responsive user interfaces designed for clarity, speed, and intuitive interaction',
        'Structured prompt templates tailored for analytical and productivity tasks',
        'Iterative evaluation of output reliability and user-centered workflow design',
      ],
      githubUrl: '#configure-github-ai-applications',
      liveDemoUrl: '#configure-demo-ai-applications',
      category: 'AI Applications',
    },
  ],
  experience: [
    {
      id: 'exp-banking',
      organization: '[Organization Name — Banking Institution]',
      position: '[Internship Position — e.g., Banking Operations / Data Analytics Intern]',
      duration: '[Duration — e.g., Month Year – Month Year]',
      responsibilities: [
        '[Responsibility 1 — Replace with your actual internship duties and workflows]',
        '[Responsibility 2 — e.g., Assisted with customer data verification, reporting, or Excel tracking]',
        '[Responsibility 3 — e.g., Supported cross-functional banking operations and documentation]',
      ],
      skillsLearned: [
        '[Skill 1 — e.g., Financial Data Handling & Accuracy]',
        '[Skill 2 — e.g., Microsoft Excel Reporting & Reconciliation]',
        '[Skill 3 — e.g., Professional Client & Team Communication]',
      ],
      experienceGained:
        '[Placeholder reflection: Describe the professional insights, workplace discipline, domain understanding of banking operations, and real-world problem-solving experience you gained during your internship.]',
      isPlaceholder: true,
    },
  ],
  certificates: [
    {
      id: 'cert-1',
      title: '[Certificate Title 1 — e.g., Machine Learning Specialization]',
      issuer: '[Issuing Organization — e.g., Coursera / Stanford / University]',
      completionDate: '[Completion Date — e.g., Month Year]',
      credentialNote: 'Placeholder certificate card — upload your official certificate image via Customize Portfolio.',
      isPlaceholder: true,
    },
    {
      id: 'cert-2',
      title: '[Certificate Title 2 — e.g., Python for Data Science & AI]',
      issuer: '[Issuing Organization — e.g., IBM / edX / Institute]',
      completionDate: '[Completion Date — e.g., Month Year]',
      credentialNote: 'Placeholder certificate card — upload your official certificate image via Customize Portfolio.',
      isPlaceholder: true,
    },
    {
      id: 'cert-3',
      title: '[Certificate Title 3 — e.g., Deep Learning & Neural Networks]',
      issuer: '[Issuing Organization — e.g., DeepLearning.AI / Kaggle]',
      completionDate: '[Completion Date — e.g., Month Year]',
      credentialNote: 'Placeholder certificate card — upload your official certificate image via Customize Portfolio.',
      isPlaceholder: true,
    },
  ],
  articles: [
    {
      id: 'blog-1',
      title: 'Why Data Preprocessing Determines 80% of Machine Learning Success',
      topic: 'Data Science',
      shortDescription:
        'Reflections from predictive modeling projects on missing values, feature scaling, and why clean tabular data consistently outperforms complex untuned models.',
      publicationDate: 'November 2026',
      readTime: '5 min read',
      image: '/src/assets/images/blog_data_journey_1795447245282.jpg',
      content: [
        'When beginning a machine learning project, it is tempting to jump straight into selecting algorithms—comparing gradient boosting ensembles against neural architectures. Yet across practical projects such as academic performance forecasting and FMCG price modeling, the largest leaps in validation accuracy consistently come before a single model is fit.',
        'Real-world datasets arrive with structural noise: skewed numeric distributions, inconsistent category labels, unrecorded missing fields, and subtle data leakage across time windows. Treating preprocessing as an engineering discipline rather than a quick preliminary step transforms how reliably a model generalizes.',
        'Three habits have anchored my workflow: first, auditing distributions and missingness visually before applying any transformation; second, wrapping encoders and scalers inside strict cross-validation pipelines to prevent leakage; and third, iterating on domain-informed feature engineering before tuning hyperparameters.',
        'Clean data rarely makes headlines, yet it remains the quiet foundation of trustworthy Artificial Intelligence systems.',
      ],
    },
    {
      id: 'blog-2',
      title: 'From Neural Foundations to Applied AI Interfaces',
      topic: 'Deep Learning',
      shortDescription:
        'Exploring how Deep Learning concepts connect with modern AI APIs to turn theoretical architectures into interactive, human-centered applications.',
      publicationDate: 'October 2026',
      readTime: '6 min read',
      image: '/src/assets/images/blog_deep_learning_1795447244441.jpg',
      content: [
        'Understanding the mathematical intuition behind neural networks—weight initialization, activation functions, backpropagation, and regularization—provides essential clarity even when building with high-level AI APIs.',
        'At the same time, a model only creates impact when people can interact with it effortlessly. Pairing Python analytical backends with clean HTML, CSS, and JavaScript interfaces bridges the gap between raw inference and real-world utility.',
        'As I continue exploring Deep Learning and AI-powered application workflows, I am focused on designing systems that remain transparent about uncertainty, fast in interaction, and genuinely helpful to everyday decision-makers.',
      ],
    },
    {
      id: 'blog-3',
      title: 'Lessons from My Learning Journey in Python & Quantitative Thinking',
      topic: 'Learning Journey',
      shortDescription:
        'How combining Python programming, Excel analytics, and real-world exposure in banking shaped my perspective on problem-solving.',
      publicationDate: 'September 2026',
      readTime: '4 min read',
      image: '/src/assets/images/blog_python_analytics_1795447245146.jpg',
      content: [
        'Transitioning from classroom syntax exercises to building complete predictive simulations taught me that programming is ultimately a tool for structured thinking.',
        'Working across Python scripts for time-series electricity simulation alongside structured spreadsheets in Microsoft Excel reinforced how different tools complement one another. Spreadsheets build intuition for row-level anomalies and operational constraints, while Python unlocks automation, reproducibility, and statistical modeling at scale.',
        'Pairing technical study with professional banking internship exposure also highlighted the importance of precision, clear documentation, and stakeholder communication—skills just as vital to an AI practitioner as writing clean code.',
      ],
    },
  ],
};
