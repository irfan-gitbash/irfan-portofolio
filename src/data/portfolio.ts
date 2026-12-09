export interface Project {
  id: string;
  index: string;
  title: string;
  category: "Full-Stack" | "Decision Support" | "AI & Expert Systems";
  year: string;
  role: string;
  summary: string;
  impact: string;
  stack: string[];
  accentLabel: string;
  image: string;
  challenge: string;
  solution: string;
  highlights: string[];
  liveUrl: string;
  repoUrl: string;
}

export interface Capability {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
}

export interface TrainingItem {
  id: string;
  year: string;
  type: "Dicoding" | "freeCodeCamp";
  badge: "Certification" | "Training";
  title: string;
  issuer: string;
  duration: string;
  credentialId: string;
  image: string;
  verifyUrl: string;
  summary: string;
  topics: string[];
}

export const PROFILE = {
  monogram: "IR",
  shortName: "IRFAN",
  fullName: "MUHAMMAD IRFAN SUHERMAN",
  title: "Full stack web developer | Front end engginer ",
  location: "East Jakarta, Indonesia",
  availability: "Available for Q1/Q2 select projects",
  email: "suhermanirfan23@gmail.com",
  whatsapp: {
    display: "+62 896-2997-3589",
    href: "https://wa.me/6289629973589?text=Halo%20Irfan%2C%20saya%20tertarik%20untuk%20berdiskusi%20mengenai%20proyek%20atau%20peluang%20kerja.",
  },
  linkedin: "https://www.linkedin.com/in/muhammad-irfan-suherman-7b7871194/",
  github: "https://github.com/irfan-gitbash",
  cvUrl: "/cv/CV-ATS-Muhammad-Irfan-Suherman.pdf",
  cvFileName: "CV-ATS-Muhammad-Irfan-Suherman.pdf",
  socials: [
    {
      label: "WhatsApp",
      href: "https://wa.me/6289629973589?text=Halo%20Irfan%2C%20saya%20tertarik%20untuk%20berdiskusi%20mengenai%20proyek%20atau%20peluang%20kerja.",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammad-irfan-suherman-7b7871194/",
    },
    { label: "GitHub", href: "https://github.com/irfan-gitbash" },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "smart-erte",
    index: "01",
    title: "SMART ERTE",
    category: "Full-Stack",
    year: "Jan 2026 — Present",
    role: "Full-Stack Developer · Smart Creative Technology",
    summary:
      "Web-based citizen environmental management (RT/RW) platform digitizing settlement administration, contribution billing, and real-time cash flow transparency.",
    impact: "Real-Time Cash Flow · SSR Mobile Speed",
    stack: ["JavaScript", "Node.js", "Next.js", "Tailwind CSS", "PHP / Laravel", "MySQL"],
    accentLabel: "CIVIC & FINANCE PLATFORM",
    image: "/images/projects/smart-erte.png",
    challenge:
      "RT administrators and citizens needed a centralized platform to replace manual spreadsheets for population records, dues tracking, and financial reports.",
    solution:
      "Built Next.js reusable App Router dashboards integrated with Laravel REST APIs, real-time income vs. expense visualization, and automated arrears validation.",
    highlights: [
      "Admin & Citizen Dashboard for population data, inventory, and RT profile settings",
      "Automated monthly dues status tracking (Paid, Unpaid, Late Pay) & cash balance recap",
      "Withdrawal ledger, activity news, emergency contacts, and SSR load optimization",
    ],
    liveUrl: "https://www.linkedin.com/in/muhammad-irfan-suherman-7b7871194/details/projects/",
    repoUrl: "https://github.com/irfan-gitbash",
  },
  {
    id: "si-taat",
    index: "02",
    title: "Sistem Administrasi Sekolah Terpadu (SI TAAT)",
    category: "Full-Stack",
    year: "Nov 2025 — Present",
    role: "Full-Stack Developer · Freelance | Self-Employed",
    summary:
      "Integrated school administration web system featuring QR code attendance scanning, learning schedules, student management, and automated reporting.",
    impact: "QR Attendance · Unified School Admin",
    stack: ["HTML", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
    accentLabel: "SCHOOL ADMINISTRATION",
    image: "/images/projects/si-taat.png",
    challenge:
      "School staff managed attendance, class schedules, and student administration across disconnected manual records that slowed daily operations.",
    solution:
      "Designed a responsive Tailwind CSS web interface with QR code attendance scanning, role-based academic modules, and instant summary reports.",
    highlights: [
      "QR Code Scanner module for rapid student & staff attendance verification",
      "Centralized learning schedules, student records, and digital report recaps",
      "Responsive layout tailored for both administrative desktops and mobile access",
    ],
    liveUrl: "https://www.linkedin.com/in/muhammad-irfan-suherman-7b7871194/details/projects/",
    repoUrl: "https://github.com/irfan-gitbash",
  },
  {
    id: "elearning-tk-ra-alhida",
    index: "03",
    title: "E-Learning System Sekolah — TK Ra-alhida",
    category: "Full-Stack",
    year: "Sep 2025 — Oct 2025",
    role: "Full-Stack Developer · Freelance | Self-Employed",
    summary:
      "Web-based e-learning system supporting digital school administration, online teaching schedules, lesson materials, billing, and teacher payroll.",
    impact: "Digital Learning & Payroll Analytics",
    stack: ["PHP", "Laravel", "Bootstrap", "MySQL"],
    accentLabel: "EDTECH & PAYROLL",
    image: "/images/projects/elearning-tk-ra-alhida.png",
    challenge:
      "Administrators, teachers, and students needed a unified system combining online learning activities with tuition billing and payroll tracking.",
    solution:
      "Built a Laravel web application featuring admin dashboards, teaching modules, payment & payroll tracking, visual appraisals, and real-time charts.",
    highlights: [
      "Complete academic management for classes, subjects, schedules, and lesson plans",
      "Integrated student tuition payment tracking and teacher payroll management",
      "Real-time visual charts and activity logs monitoring school operations",
    ],
    liveUrl: "https://www.linkedin.com/in/muhammad-irfan-suherman-7b7871194/details/projects/",
    repoUrl: "https://github.com/irfan-gitbash",
  },
  {
    id: "honda-ahass-diagnosis",
    index: "04",
    title: "Motorcycle Damage Diagnosis System — Honda AHASS Kemang",
    category: "AI & Expert Systems",
    year: "Aug 2025 — Sep 2025",
    role: "Software Developer · Freelance | Self-Employed",
    summary:
      "Desktop-based rule expert system implementing the Forward Chaining inference method to diagnose motorcycle malfunctions and guide workshop technicians.",
    impact: "Forward Chaining Expert Rules",
    stack: ["Java", "MySQL", "Forward Chaining"],
    accentLabel: "EXPERT SYSTEM",
    image: "/images/projects/honda-ahass-diagnosis.png",
    challenge:
      "Workshop mechanics needed structured, consistent fault diagnosis across recurring motorcycle symptoms without overlooking edge-case rules.",
    solution:
      "Engineered a rule-based Forward Chaining inference engine in Java backed by a relational MySQL knowledge base with diagnostic analytics.",
    highlights: [
      "Symptom-to-cause Forward Chaining rule evaluation for workshop troubleshooting",
      "Diagnostic history logs, popular motorcycle type stats, and pie chart breakdowns",
      "Structured MySQL knowledge base for symptoms, components, and repair actions",
    ],
    liveUrl: "https://www.linkedin.com/in/muhammad-irfan-suherman-7b7871194/details/projects/",
    repoUrl: "https://github.com/irfan-gitbash",
  },
  {
    id: "child-nutrition-posyandu",
    index: "05",
    title: "Child Nutrition Status Prediction System — Posyandu Rambutan B RW 07",
    category: "AI & Expert Systems",
    year: "Jul 2025",
    role: "Full-Stack Developer · Freelance | Self-Employed",
    summary:
      "Web-based healthcare prediction application applying the Naive Bayes algorithm with anthropometric parameters for real-time toddler nutritional status screening.",
    impact: "Naive Bayes Anthropometric Prediction",
    stack: ["Python", "HTML", "Tailwind CSS", "Naive Bayes"],
    accentLabel: "PREDICTIVE HEALTHCARE",
    image: "/images/projects/child-nutrition-posyandu.png",
    challenge:
      "Posyandu cadres needed rapid, accurate classification of toddler nutritional status from age, height, and weight measurements during community checkups.",
    solution:
      "Developed a Python predictive web application with a clean Tailwind CSS measurement form running real-time Naive Bayes classification.",
    highlights: [
      "Real-time nutritional classification using anthropometric age, weight, and height",
      "Clean, guided Posyandu input form built for quick field data entry",
      "Probabilistic Naive Bayes inference providing transparent status results",
    ],
    liveUrl: "https://www.linkedin.com/in/muhammad-irfan-suherman-7b7871194/details/projects/",
    repoUrl: "https://github.com/irfan-gitbash",
  },
  {
    id: "school-selection-dss",
    index: "06",
    title: "School Selection Decision Support System (DSS)",
    category: "Decision Support",
    year: "Jul 2025",
    role: "Full-Stack Developer · Freelance | Self-Employed",
    summary:
      "Web-based Decision Support System helping prospective students evaluate and select majors and schools through structured multi-criteria assessment.",
    impact: "Instant Assessment Visualization",
    stack: ["PHP", "Bootstrap", "JavaScript", "MySQL"],
    accentLabel: "DECISION SUPPORT SYSTEM",
    image: "/images/projects/school-selection-dss.png",
    challenge:
      "Prospective students and counselors struggled to weigh multiple school and major criteria objectively during enrollment consultations.",
    solution:
      "Created a data-driven native PHP assessment engine paired with an interactive Bootstrap and JavaScript consultation dashboard.",
    highlights: [
      "Guided consultation flow evaluating student interests, scores, and major criteria",
      "Instant ranked school/major recommendations with clear visual summaries",
      "Admin data management for school profiles, majors, and evaluation weights",
    ],
    liveUrl: "https://www.linkedin.com/in/muhammad-irfan-suherman-7b7871194/details/projects/",
    repoUrl: "https://github.com/irfan-gitbash",
  },
  {
    id: "skincare-recommendation",
    index: "07",
    title: "Real-Time Skincare Recommendation Dashboard",
    category: "AI & Expert Systems",
    year: "Jun 2025",
    role: "Full-Stack Developer · Freelance | Self-Employed",
    summary:
      "AI-powered expert recommendation web application generating personalized skincare routines through dynamic skin-type criteria management.",
    impact: "Dynamic Skin Criteria Analysis",
    stack: ["PHP", "Tailwind CSS", "JavaScript", "MySQL"],
    accentLabel: "RECOMMENDATION ENGINE",
    image: "/images/projects/skincare-recommendation.png",
    challenge:
      "Users needed tailored skincare product recommendations aligned with specific skin profiles, sensitivities, and concern priorities.",
    solution:
      "Implemented a real-time diagnosis and dynamic criteria management engine using native PHP, Tailwind CSS, and JavaScript.",
    highlights: [
      "Interactive skin profile assessment covering normal, oily, dry, sensitive, and combination skin",
      "Dynamic product criteria matching with instant care recommendations",
      "Clean, accessible consultation workflow and admin catalog management",
    ],
    liveUrl: "https://www.linkedin.com/in/muhammad-irfan-suherman-7b7871194/details/projects/",
    repoUrl: "https://github.com/irfan-gitbash",
  },
  {
    id: "ahp-decision-dashboard",
    index: "08",
    title: "Analytical Hierarchy Process (AHP) Decision Dashboard",
    category: "Decision Support",
    year: "May 2025",
    role: "Full-Stack Developer · Freelance | Self-Employed",
    summary:
      "Multi-criteria evaluation dashboard implementing the Analytical Hierarchy Process (AHP) with pairwise comparisons, consistency ratio validation, and automated reports.",
    impact: "Pairwise Matrix & Consistency Ratio",
    stack: ["PHP", "Bootstrap", "JavaScript", "MySQL"],
    accentLabel: "AHP EVALUATION",
    image: "/images/projects/ahp-decision-dashboard.png",
    challenge:
      "Loan and selection evaluators needed mathematically consistent weighting across multiple applicant criteria with auditable decision trails.",
    solution:
      "Built a full AHP computation dashboard featuring dynamic pairwise comparison matrices, automated Consistency Ratio (CR) checks, and printable reports.",
    highlights: [
      "Automated pairwise comparison calculation and eigenvector priority ranking",
      "Built-in Consistency Ratio (CR) validation preventing biased weight inputs",
      "Applicant management table with approval tracking and automatic reports",
    ],
    liveUrl: "https://www.linkedin.com/in/muhammad-irfan-suherman-7b7871194/details/projects/",
    repoUrl: "https://github.com/irfan-gitbash",
  },
  {
    id: "moora-learning-dss",
    index: "09",
    title: "Decision Support System for Learning Method Selection using MOORA",
    category: "Decision Support",
    year: "Apr 2025",
    role: "Full-Stack Developer · Freelance | Self-Employed",
    summary:
      "Multi-objective optimization Decision Support System utilizing the MOORA method to rank and visualize optimal learning methods across weighted criteria.",
    impact: "MOORA Multi-Objective Ranking",
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    accentLabel: "MOORA OPTIMIZATION",
    image: "/images/projects/moora-learning-dss.png",
    challenge:
      "Educators needed an objective method to compare multiple teaching approaches against benefit and cost evaluation criteria simultaneously.",
    solution:
      "Developed a MOORA computation dashboard with normalized decision matrices, interactive bar chart comparisons, and ranked outcome tables.",
    highlights: [
      "End-to-end MOORA normalization, optimization, and ranking pipeline",
      "Interactive visual bar charts comparing final Yi scores across learning methods",
      "CRUD management for criteria weights, alternatives, and evaluation records",
    ],
    liveUrl: "https://www.linkedin.com/in/muhammad-irfan-suherman-7b7871194/details/projects/",
    repoUrl: "https://github.com/irfan-gitbash",
  },
];

export const CAPABILITIES: Capability[] = [
  {
    number: "01",
    title: "Front-End & Microfrontend Architecture",
    subtitle: "Figma-to-code React.js & Next.js SSR interfaces",
    description:
      "Breaking down Figma UI/UX designs into reusable React.js and Next.js App Router components with Server-Side Rendering (SSR), responsive layouts, and step-by-step form validation.",
    deliverables: [
      "React.js & Next.js (SSR)",
      "Microfrontend Components",
      "Tailwind CSS & Bootstrap",
    ],
  },
  {
    number: "02",
    title: "Full-Stack Web & REST API Integration",
    subtitle: "End-to-end platforms backed by PHP, Laravel, Node.js & Python",
    description:
      "Building scalable business and civic systems—from RT/RW financial monitoring and school e-learning/payroll portals to Flask backends, Mockoon API mocking, and real-time dashboards.",
    deliverables: [
      "PHP (Laravel) & Python (Flask)",
      "REST API & Mockoon Integration",
      "MySQL, PostgreSQL & MongoDB",
    ],
  },
  {
    number: "03",
    title: "Performance Optimization, SIT & UAT Delivery",
    subtitle: "Up to 15% faster performance and reliable production releases",
    description:
      "Reducing render load and optimizing database queries while partnering with QA and stakeholders through System Integration Testing (SIT), User Acceptance Testing (UAT), and Go-Live support.",
    deliverables: [
      "15% Load & Query Optimization",
      "Autocomplete & Validation Flows",
      "SIT, UAT & Production Support",
    ],
  },
  {
    number: "04",
    title: "Decision Support Systems & Technical Evaluation",
    subtitle: "Algorithmic web apps and IT candidate technical screening",
    description:
      "Implementing AHP, MOORA, Naive Bayes, and Forward Chaining decision systems alongside technical recruitment evaluation—coding tests, portfolio reviews, and live coding sessions.",
    deliverables: [
      "AHP, MOORA & Naive Bayes DSS",
      "Forward Chaining Expert Rules",
      "Technical Coding Assessments",
    ],
  },
];

export const TECH_STACK = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Bootstrap",
  "Node.js",
  "PHP / Laravel",
  "Python / Flask",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Figma",
  "Mockoon",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "Des 2025 — PRESENT",
    role: "Full Stack Web Developer",
    company: "PT SMART CREATIVE TECHNOLOGY",
    location: "Jakarta",
    summary: `Building modular and reusable interface components using modern frameworks (such as React.js or Next.js) and CSS styling (Tailwind CSS or Bootstrap).
Optimizing client-side performance—including both client-side and server-side rendering—to ensure fast page load times.`,
  },
  {
    period: "Feb 2025 - Des 2025",
    role: "Full Stack Web Developer",
    company: "Freelance self employed",
    location: "Remote",
    summary:
      "Built real-time cloud observability dashboards, customer onboarding workflows, and modular TypeScript component libraries.",
  },
  {
    period: "Juli 2024 —  Feb 2025",
    role: "Frontend Developer",
    company: "PT. BANK NEGARA INDONESIA (Persero) Tbk",
    location: "Jakarta",
    summary: `Developing responsive and modern UI/UX interfaces by breaking down Figma designs into efficient, functional components, thereby accelerating the front-end implementation process.
Building reusable React.js 14.0 components within a micro-frontend architecture, ensuring system scalability and consistency.
Integrating backend APIs using Mockoon for stable mock testing, which significantly speeds up the development workflow.
Optimizing application performance by up to 15% through structural component improvements, reduced rendering overhead, and enhanced query performance.
Implementing Server-Side Rendering (SSR) to improve accessibility, load speeds, and application SEO.
Developing a fast and responsive autocomplete search feature to enhance the user experience.
Integrating backend APIs for real-time transaction summaries, credit monitoring, and validation of credit application workflows.
Implementing notification systems and data validation to support more accurate and seamless business processes.
Conducting System Integration Testing (SIT) to ensure all components function according to established standards.
Performing User Acceptance Testing (UAT) with stakeholders to guarantee that features align with business requirements.
Supporting users during the application launch, providing rapid solutions for production issues, and addressing bugs responsively to maintain system stability.`,
  },
];

export const TRAININGS: TrainingItem[] = [
  {
    id: "dicoding-ai-basics",
    year: "2025",
    type: "Dicoding",
    badge: "Certification",
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    duration: "Valid until Jan 2028",
    credentialId: "MRZMNGYLLPYQ",
    image: "/images/certificates/cert-2.png",
    verifyUrl: "https://www.dicoding.com/certificates/MRZMNGYLLPYQ",
    summary:
      "Foundational artificial intelligence concepts, data representation, machine learning workflows, and deep learning essentials.",
    topics: ["Artificial Intelligence", "Machine Learning", "Data Concepts"],
  },
  {
    id: "dicoding-frontend-beginner",
    year: "2025",
    type: "Dicoding",
    badge: "Certification",
    title: "Belajar Membuat Front-End Web untuk Pemula",
    issuer: "Dicoding Indonesia",
    duration: "Valid until Jan 2028",
    credentialId: "NVP75G96OXR0",
    image: "/images/certificates/cert-3.png",
    verifyUrl: "https://www.dicoding.com/certificates/NVP75G96OXR0",
    summary:
      "Interactive front-end web engineering with DOM manipulation, browser event handling, and client-side Web Storage persistence.",
    topics: ["DOM Manipulation", "Events", "Web Storage", "Front-End"],
  },
  {
    id: "dicoding-javascript-basics",
    year: "2025",
    type: "Dicoding",
    badge: "Certification",
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Indonesia",
    duration: "Valid until Jan 2028",
    credentialId: "81P2L18JJZOY",
    image: "/images/certificates/cert-1.png",
    verifyUrl: "https://www.dicoding.com/certificates/81P2L18JJZOY",
    summary:
      "Core JavaScript language mechanics, functional programming, asynchronous patterns, modular code, and automated testing.",
    topics: ["JavaScript ES6+", "Async/Await", "OOP & FP", "Testing"],
  },
  {
    id: "dicoding-web-basics",
    year: "2024",
    type: "Dicoding",
    badge: "Certification",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    duration: "Valid until Oct 2027",
    credentialId: "53XEQY94YXRN",
    image: "/images/certificates/cert-4.png",
    verifyUrl: "https://www.dicoding.com/certificates/53XEQY94YXRN",
    summary:
      "Semantic HTML5 document structure, modern CSS layout with Flexbox, and responsive cross-device web styling.",
    topics: ["Semantic HTML5", "CSS3", "Flexbox", "Responsive Layout"],
  },
  {
    id: "fcc-js-algorithms",
    year: "2021",
    type: "freeCodeCamp",
    badge: "Certification",
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp.org",
    duration: "300 Hours",
    credentialId: "muhammadirfansuherman",
    image: "/images/certificates/cert-5.png",
    verifyUrl:
      "https://www.freecodecamp.org/certification/muhammadirfansuherman/javascript-algorithms-and-data-structures",
    summary:
      "Developer certification covering algorithmic problem solving, recursion, ES6, regular expressions, and data structures.",
    topics: ["Algorithms", "Data Structures", "JavaScript", "Problem Solving"],
  },
  {
    id: "fcc-responsive-web",
    year: "2021",
    type: "freeCodeCamp",
    badge: "Certification",
    title: "Responsive Web Design",
    issuer: "freeCodeCamp.org",
    duration: "300 Hours",
    credentialId: "muhammadirfansuherman",
    image: "/images/certificates/cert-6.png",
    verifyUrl:
      "https://www.freecodecamp.org/certification/muhammadirfansuherman/responsive-web-design",
    summary:
      "Developer certification in accessible web architecture, CSS Grid, Flexbox, typography, and fluid responsive design.",
    topics: ["Responsive Design", "CSS Grid", "Accessibility", "HTML/CSS"],
  },
];
