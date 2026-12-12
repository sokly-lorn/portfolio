export const PROFILE = {
  name: "Sokly Lorn",
  role: "Data Analyst",
  specialty: "Financial & Quantitative Modelling",
  location: "Based in Germany",
  nextLocation: "University of Verona, Italy",
  locationNote: "Based in Germany · Next semester: University of Verona, Italy",
  email: "lornsokly.lee@gmail.com",
  linkedin: "https://www.linkedin.com/in/sokly-lorn/",
  github: "https://github.com/sokly-lorn",
  cvPath: "/Sokly_Lorn_CV.pdf",
  cvFilename: "Sokly_Lorn_CV.pdf",
  summary:
    "Former Senior Data Analyst at PwC specializing in IFRS 9 credit risk modelling and R/Python automation. Currently pursuing the MATHS-DISC Erasmus Mundus Joint Master in Computational Finance & Circular Economy (Semester 1 in Germany → next semester at the University of Verona, Italy), and enthusiastic about financial modelling, quantitative methods, and data-driven risk solutions.",
} as const;

export type Scholarship = {
  id: string;
  title: string;
  issuer: string;
  period: string;
  badge: string;
  description: string;
  highlight: string;
  url?: string;
};

export const SCHOLARSHIPS_AND_HONOURS: Scholarship[] = [
  {
    id: "maths-disc",
    title: "Erasmus Mundus Joint Master — MATHS-DISC",
    issuer: "European Union · Mathematical Modelling, Simulation & Data Science",
    period: "Current",
    badge: "Erasmus Mundus",
    highlight: "Computational Finance & Circular Economy",
    url: "https://www.mathsdisc.eu/",
    description:
      "Full competitive EU joint master scholarship for Mathematical Modelling, Simulation and Data Science for Industrial and Societal Challenges — Semester 1 in Germany, continuing next semester at the University of Verona, Italy.",
  },
  {
    id: "daad-stem",
    title: "DAAD Study Scholarship (STEM)",
    issuer: "German Academic Exchange Service (DAAD)",
    period: "Awarded · Declined",
    badge: "DAAD STEM",
    highlight: "Fully Funded STEM Scholarship · Declined for MATHS-DISC",
    url: "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/?detail=57742130",
    description:
      "Selected for the fully funded DAAD STEM study scholarship by the German Academic Exchange Service; declined in favor of the MATHS-DISC Erasmus Mundus Joint Master.",
  },
  {
    id: "czech-gov",
    title: "Czech Government Scholarship",
    issuer: "Government of the Czech Republic",
    period: "Awarded · Declined",
    badge: "State Scholarship",
    highlight: "Fully Funded State Scholarship · Declined for MATHS-DISC",
    url: "https://mzv.gov.cz/phnompenh/en/development_cooperation_and_business/governmental_scholarships/index.html",
    description:
      "Selected for the fully funded Czech Government State Academic Scholarship; declined in favor of the MATHS-DISC Erasmus Mundus Joint Master.",
  },
  {
    id: "stipendium-hungaricum",
    title: "Stipendium Hungaricum Scholarship",
    issuer: "Tempus Public Foundation · Hungarian Ministry of Education",
    period: "2021 – 2024",
    badge: "Full BSc Award",
    highlight: "Budapest University of Technology & Economics",
    url: "https://stipendiumhungaricum.hu/",
    description:
      "Full undergraduate scholarship supporting the BSc in Mathematics at BME, completed with Excellent with Highest Honours (4.71 / 5.00).",
  },
  {
    id: "bsc-honours",
    title: "BSc in Mathematics — Excellent with Highest Honours",
    issuer: "Budapest University of Technology and Economics (BME)",
    period: "Aug 2021 – Jun 2024",
    badge: "4.71 / 5.00 GPA",
    highlight: "First-Class / Highest Honours",
    description:
      "Graduated with First-Class / Highest Honours. Bachelor Thesis: Aggregation Bias in Meta-Analysis.",
  },
];

export type RoleProgression = {
  role: string;
  period: string;
  duration: string;
};

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  employmentMeta?: string;
  period: string;
  type: "Work" | "Academic Mobility" | "Training" | "Leadership";
  location: string;
  summary: string;
  progression?: RoleProgression[];
  bullets: string[];
  tags: string[];
  relatedProjectId?: string;
};

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "pwc",
    role: "Senior Data Analyst",
    organization: "PwC Cambodia",
    employmentMeta: "Full-time · 1 yr 9 mos",
    period: "Jan 2025 – Sep 2026",
    type: "Work",
    location: "Phnom Penh, Cambodia · Hybrid",
    summary:
      "Built, assessed, and automated IFRS 9 Expected Credit Loss (ECL) and financial risk modelling workflows using R and Python.",
    progression: [
      {
        role: "Senior Data Analyst",
        period: "Jul 2026 – Sep 2026",
        duration: "3 mos",
      },
      {
        role: "Data Analyst",
        period: "Jan 2025 – Jun 2026",
        duration: "1 yr 6 mos",
      },
    ],
    bullets: [
      "Analyzed financial data and built/assessed components of IFRS 9 Expected Credit Loss (ECL) models (PD, LGD, EAD, FL, EIR).",
      "Engineered R and Python automation pipelines to streamline risk modelling and analytical workflows.",
      "Built financial risk assessment models and delivered internal training on coding and data analysis best practices.",
    ],
    tags: ["IFRS 9 ECL", "PD / LGD / EAD", "EIR", "R", "Python", "Automation"],
    relatedProjectId: "ifrs9-ecl",
  },
  {
    id: "maybank",
    role: "Data and Credit Risk Trainee",
    organization: "Maybank (Cambodia) Plc.",
    period: "Oct 2024 – Jan 2025",
    type: "Work",
    location: "Credit Risk & Portfolio Reporting",
    summary:
      "Supported retail credit risk forecasting, Credit Dashboard initiatives, and automated trade reporting pipelines.",
    bullets: [
      "Prepared forward-looking retail portfolio reports to forecast credit risk and portfolio performance.",
      "Coordinated Credit Dashboard and credit risk optimization initiatives; automated trade reporting using Python and R.",
    ],
    tags: ["Credit Risk", "Retail Portfolio", "Credit Dashboard", "Python", "R"],
  },
];

export type EducationItem = {
  id: string;
  degree: string;
  degreeUrl?: string;
  institution: string;
  institutionUrl?: string;
  department?: string;
  departmentUrl?: string;
  location: string;
  period: string;
  distinction: string;
  details: string;
  semesterOne?: {
    label: string;
    university: string;
    universityUrl: string;
    major: string;
    majorUrl?: string;
  };
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "msc-maths-disc",
    degree: "Erasmus Mundus Joint Masters — MATHS-DISC",
    degreeUrl: "https://www.mathsdisc.eu/",
    institution: "Computational Finance & Circular Economy Track",
    location: "Germany (Semester 1) → University of Verona, Italy (Semester 2)",
    period: "Current",
    distinction: "Erasmus Mundus Joint Master Scholar",
    details:
      "Mathematical Modelling, Simulation and Data Science for Industrial and Societal Challenges, focusing on quantitative finance, numerical simulation, and data-driven modelling.",
    semesterOne: {
      label: "Semester 1 Mobility",
      university: "Bergische Universität Wuppertal",
      universityUrl: "https://www.uni-wuppertal.de/de/",
      major: "MSc in Computer Simulation in Science (CSiS)",
      majorUrl: "https://csis.uni-wuppertal.de/en/",
    },
  },
  {
    id: "bsc-bme",
    degree: "BSc in Mathematics",
    degreeUrl: "https://math.bme.hu/?language=en",
    institution: "Budapest University of Technology and Economics (BME)",
    institutionUrl: "https://www.bme.hu/en",
    department: "Institute of Mathematics",
    departmentUrl: "https://math.bme.hu/?language=en",
    location: "Budapest, Hungary",
    period: "Aug 2021 – Jun 2024",
    distinction: "Excellent with Highest Honours (First-Class Honours · 4.71 / 5.00)",
    details:
      "Bachelor Thesis: Aggregation Bias in Meta-Analysis. Supported by the Stipendium Hungaricum Scholarship.",
  },
];

export const TRAINING_AND_LEADERSHIP: ExperienceItem[] = [
  {
    id: "nix-pm",
    role: "Project Management Certificate (40 Hours)",
    organization: "NIX Learning and Development Center (NIX Tech Kft)",
    period: "Mar 2024 – May 2024",
    type: "Training",
    location: "Budapest, Hungary",
    summary:
      "Intensive 40-hour practical training covering Agile workflows, project planning, and software/analytical delivery management.",
    bullets: [
      "Trained in Agile delivery frameworks, sprint planning, stakeholder communication, and risk tracking.",
      "Applied structured project planning methods to software and analytical workflows.",
    ],
    tags: ["Agile", "Project Planning", "Delivery Management"],
  },
  {
    id: "erasmus-kaunas",
    role: "Erasmus+ Youth Exchange: Digital Transformation",
    organization: "Unique Projects (Youthpass Certified)",
    period: "Aug 2023",
    type: "Training",
    location: "Kaunas, Lithuania",
    summary:
      "European youth exchange focused on digital literacy, critical thinking, and applied digital tools across international cohorts.",
    bullets: [
      "Collaborated across multicultural European teams on digital literacy and applied digital transformation workshops.",
      "Earned official Youthpass certification for cross-cultural digital collaboration.",
    ],
    tags: ["Erasmus+", "Youthpass", "Digital Transformation"],
  },
  {
    id: "khu-volunteer",
    role: "Team Leader — 2025 Cambodia Volunteer Program",
    organization: "Kyung Hee University Volunteer Program",
    period: "Jan 2025",
    type: "Leadership",
    location: "Kampong Speu, Cambodia",
    summary:
      "Led team coordination and community outreach activities in partnership with Kyung Hee University volunteers.",
    bullets: [
      "Coordinated logistics, bilingual communication, and team execution for community outreach in Kampong Speu.",
    ],
    tags: ["Team Leadership", "Community Outreach", "Cross-Cultural"],
  },
  {
    id: "uefa-volunteer",
    role: "Social Responsibility & Accessibility Volunteer",
    organization: "UEFA Europa League Final",
    period: "May 2023",
    type: "Leadership",
    location: "Budapest, Hungary",
    summary:
      "Supported accessibility and social responsibility operations at the UEFA Europa League Final in Budapest.",
    bullets: [
      "Assisted spectators and supported inclusive accessibility initiatives during a major international sporting event.",
    ],
    tags: ["Accessibility", "Social Responsibility", "Operations"],
  },
];

export type ProjectCategory =
  | "Financial & Risk Modelling"
  | "High-Performance & Scientific Computing"
  | "In Progress";

export type ProjectItem = {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: "Completed" | "In Progress / Refactoring";
  summary: string;
  methodology: string[];
  stack: string[];
  githubUrl?: string;
  repoName?: string;
  featured: boolean;
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "ifrs9-ecl",
    title: "IFRS 9 Expected Credit Loss (ECL) & EIR Optimization",
    subtitle: "Quantitative Credit Risk Framework",
    category: "Financial & Risk Modelling",
    status: "Completed",
    summary:
      "End-to-end quantitative credit risk framework covering Staging, Probability of Default (PD), Exposure at Default (EAD), Loss Given Default (LGD), forward-looking macroeconomic adjustments, and Effective Interest Rate (EIR) optimization across payment categories.",
    methodology: [
      "Credit staging logic (Stage 1 / Stage 2 / Stage 3) aligned with IFRS 9 significant increase in credit risk criteria.",
      "Component-level modelling and validation of PD, LGD, EAD, and forward-looking (FL) macroeconomic overlays.",
      "Effective Interest Rate (EIR) optimization routines across structured payment categories automated in R and Python.",
    ],
    stack: ["R", "Python", "Statistical Modelling", "IFRS 9", "PD / LGD / EAD", "EIR"],
    featured: true,
  },
  {
    id: "hpc-dam-break-2d",
    title: "2D Dam-Break High-Performance Computing Simulation",
    subtitle: "Parallelized Numerical PDE Solver",
    category: "High-Performance & Scientific Computing",
    status: "Completed",
    summary:
      "Parallelized 2D dam-break numerical solver leveraging OpenMP shared-memory parallelism for shallow-water / fluid flow dynamics and reproducible post-processing in Jupyter.",
    methodology: [
      "Discretized 2D dam-break governing partial differential equations using structured grid numerical schemes in C++.",
      "Accelerated time-stepping loops with OpenMP shared-memory parallelism for multi-core performance.",
      "Analyzed simulation outputs and wave propagation profiles through Jupyter notebooks.",
    ],
    stack: ["C++", "OpenMP", "Numerical PDEs", "Jupyter", "HPC"],
    githubUrl: "https://github.com/sokly-lorn/HPC-Dam-Break-2D",
    repoName: "HPC-Dam-Break-2D",
    featured: true,
  },
  {
    id: "stock-prediction",
    title: "Stock Price Prediction — Statistical Baselines vs. Deep Learning",
    subtitle: "Comparative Time-Series & Classification Study",
    category: "In Progress",
    status: "In Progress / Refactoring",
    summary:
      "Comparative study benchmarking Logistic Regression and Random Forest baselines against LSTM neural networks for equity price movement modelling.",
    methodology: [
      "Constructs reproducible statistical and ensemble baselines (Logistic Regression, Random Forest) using scikit-learn.",
      "Compares baseline generalization against sequence-based LSTM architectures built in Keras.",
      "Currently undergoing code refactoring and evaluation pipeline standardization.",
    ],
    stack: ["Python", "scikit-learn", "Keras", "LSTM", "Time Series"],
    githubUrl: "https://github.com/sokly-lorn/Stock-Prediction",
    repoName: "Stock-Prediction",
    featured: true,
  },
  {
    id: "house-price-prediction",
    title: "House Price Valuation & Predictive Modelling",
    subtitle: "Exploratory Analysis & Econometric Regression",
    category: "In Progress",
    status: "In Progress / Refactoring",
    summary:
      "Exploratory feature analysis and regression modelling for residential real-estate valuation using classical statistical inference and machine learning workflows.",
    methodology: [
      "Performs exploratory data analysis, missing-value diagnostics, and feature engineering in pandas.",
      "Benchmarks interpretable regression models in Statsmodels alongside predictive estimators in scikit-learn.",
      "Currently undergoing feature pipeline cleanup and documentation refactoring.",
    ],
    stack: ["Python", "pandas", "scikit-learn", "Statsmodels", "Regression"],
    githubUrl: "https://github.com/sokly-lorn/House-Price-Prediction",
    repoName: "House-Price-Prediction",
    featured: true,
  },
];

export const TECH_STACK = [
  {
    category: "Languages",
    items: ["Python", "R", "C++", "MATLAB", "SQL (MySQL)"],
  },
  {
    category: "Quantitative, Statistical & ML Libraries",
    items: ["NumPy", "pandas", "SciPy", "Statsmodels", "scikit-learn", "Keras"],
  },
  {
    category: "Tools & Reporting",
    items: ["LaTeX", "Excel (Financial Modelling)", "Power BI", "RStudio", "Git", "VS Code"],
  },
] as const;

export const SPOKEN_LANGUAGES = [
  { language: "Khmer", level: "Native", progress: 100 },
  { language: "English", level: "C1 — Advanced", progress: 90 },
  { language: "Chinese", level: "B2 — Upper Intermediate", progress: 72 },
  { language: "French", level: "A1–A2 — Elementary", progress: 35 },
] as const;

export const MOBILITY_JOURNEY = [
  {
    step: "01",
    place: "Budapest, Hungary",
    period: "2021 – 2024",
    detail: "BSc in Mathematics (Highest Honours, 4.71/5.00) at BME · Stipendium Hungaricum · NIX PM Certificate · UEFA Volunteer",
  },
  {
    step: "02",
    place: "Kaunas, Lithuania",
    period: "Aug 2023",
    detail: "Erasmus+ Youth Exchange: Digital Transformation (Youthpass Certified)",
  },
  {
    step: "03",
    place: "Cambodia",
    period: "Oct 2024 – Sep 2026",
    detail: "Maybank Credit Risk Trainee → PwC Cambodia (Data Analyst → Senior Data Analyst, IFRS 9 ECL) · Team Leader, Kyung Hee University Volunteer Program",
  },
  {
    step: "04",
    place: "Germany",
    period: "Current (Sem. 1)",
    detail: "MATHS-DISC Erasmus Mundus Joint Master · Bergische Universität Wuppertal — MSc in Computer Simulation in Science (CSiS)",
  },
  {
    step: "05",
    place: "Verona, Italy",
    period: "Next Semester",
    detail: "Continuing MATHS-DISC Erasmus Mundus Mobility at the University of Verona",
  },
] as const;
