export const portfolioConfig = {
  profileImage: '/profile.jpg',
  // Place your real PDF at /public/Vivetha_V_Resume.pdf (or update this path)
  resumeUrl: '/Vivetha_V_Resume.pdf',
  resumeFileName: 'Vivetha_V_Resume.pdf',
  // Set your Formspree or Web3Forms endpoint URL to enable live form submissions
  // Example Formspree: "https://formspree.io/f/your-form-id"
  contactFormEndpoint: '',
}

export const personalInfo = {
  name: 'Vivetha V.',
  shortName: 'VV',
  title: 'Software Developer | Python & Flutter Developer',
  roleLine: 'Software Developer | Python Developer | Flutter Developer',
  typingRoles: [
    'Software Developer',
    'Python FastAPI Developer',
    'Flutter Mobile Developer',
    'REST API & Web Developer',
  ],
  intro:
    'I am a passionate Software Developer with hands-on experience in developing mobile applications, web applications, REST APIs and database-driven solutions. I enjoy building practical applications and solving real-world problems using modern technologies.',
  experienceSummary: '10 Months',
  location: 'Trichy, Tamil Nadu, India',
  educationShort: 'B.Tech – AI & Data Science (2026)',
  email: 'vivetha97861@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vivetha-vijayakumar-b4809225a/',
  github: 'https://github.com/vivetha978611-code',
  isEmailPlaceholder: false,
  isLinkedinPlaceholder: false,
  isGithubPlaceholder: false,
}

export const heroHighlights = [
  { label: 'Experience', value: '10 Months' },
  { label: 'Core Focus', value: 'Python & Flutter' },
  { label: 'Education', value: 'B.Tech AI & DS (2026)' },
  { label: 'Location', value: 'Trichy, India' },
]

export const aboutCards = [
  {
    title: 'Mobile Application Development',
    description:
      'Building clean, responsive cross-platform mobile applications using Flutter and Dart with smooth user flows and reliable state handling.',
    icon: 'Smartphone',
  },
  {
    title: 'Backend API Development',
    description:
      'Designing and building structured backend APIs with Python FastAPI and PHP (including CodeIgniter) to power web and mobile products.',
    icon: 'Server',
  },
  {
    title: 'Database Management',
    description:
      'Working with MySQL and phpMyAdmin to model tables, write queries, and manage relational data for real-world business modules.',
    icon: 'Database',
  },
  {
    title: 'REST API Integration & Testing',
    description:
      'Connecting frontend and mobile interfaces with REST APIs, validating payloads, handling responses, and testing endpoints using Postman.',
    icon: 'Plug',
  },
  {
    title: 'Debugging & Troubleshooting',
    description:
      'Identifying root causes across client and server code, resolving runtime bugs, and improving application stability and reliability.',
    icon: 'Bug',
  },
  {
    title: 'AI-Assisted Development Tools',
    description:
      'Leveraging modern AI tools to accelerate prototyping, explore implementation approaches, refine code quality, and solve problems efficiently.',
    icon: 'Sparkles',
  },
]

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'from-sky-500/20 to-blue-600/10',
    borderAccent: 'group-hover:border-sky-400/50',
    iconColor: 'text-sky-400',
    icon: 'Layout',
    description: 'Building responsive mobile and web user interfaces.',
    skills: [
      { name: 'Flutter', icon: 'Smartphone', tag: 'Cross-Platform UI' },
      { name: 'Dart', icon: 'Code2', tag: 'Mobile Language' },
      { name: 'HTML', icon: 'FileCode2', tag: 'Markup' },
      { name: 'CSS', icon: 'Palette', tag: 'Styling' },
      { name: 'JavaScript', icon: 'Braces', tag: 'Interactivity' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: 'from-violet-500/20 to-purple-600/10',
    borderAccent: 'group-hover:border-violet-400/50',
    iconColor: 'text-violet-400',
    icon: 'Server',
    description: 'Developing scalable APIs and server-side application logic.',
    skills: [
      { name: 'Python', icon: 'Terminal', tag: 'Core Language' },
      { name: 'FastAPI', icon: 'Zap', tag: 'API Framework' },
      { name: 'PHP', icon: 'Code', tag: 'Server Language' },
      { name: 'CodeIgniter', icon: 'Layers', tag: 'PHP Framework' },
      { name: 'REST API', icon: 'Network', tag: 'Integration' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'from-indigo-500/20 to-blue-600/10',
    borderAccent: 'group-hover:border-indigo-400/50',
    iconColor: 'text-indigo-400',
    icon: 'Database',
    description: 'Managing relational data models and database operations.',
    skills: [
      { name: 'MySQL', icon: 'Database', tag: 'Relational DB' },
      { name: 'phpMyAdmin', icon: 'Table2', tag: 'DB Administration' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: 'from-fuchsia-500/20 to-violet-600/10',
    borderAccent: 'group-hover:border-fuchsia-400/50',
    iconColor: 'text-fuchsia-400',
    icon: 'Wrench',
    description: 'Daily development, testing, version control, and cloud tools.',
    skills: [
      { name: 'VS Code', icon: 'FileCode', tag: 'Code Editor' },
      { name: 'Android Studio', icon: 'SmartphoneCharging', tag: 'Mobile IDE' },
      { name: 'Postman', icon: 'Send', tag: 'API Testing' },
      { name: 'Git', icon: 'GitBranch', tag: 'Version Control' },
      { name: 'Azure', icon: 'Cloud', tag: 'Cloud Fundamentals' },
    ],
  },
]

export const additionalKnowledge = [
  'Azure Fundamentals',
  'API Integration',
  'Debugging',
  'AI Tools',
]

export const experience = {
  position: 'Software Developer',
  duration: '9 Months',
  subtitle: 'Full-Stack Mobile, Web & API Development',
  responsibilities: [
    'Developed and maintained Flutter mobile applications.',
    'Developed backend APIs using Python FastAPI and PHP.',
    'Integrated REST APIs with mobile applications.',
    'Worked with MySQL database operations.',
    'Implemented application features and fixed bugs.',
    'Performed API testing and debugging.',
    'Worked on HRMS application modules.',
  ],
}

export const projects = [
  {
    id: 'hrms-mobile',
    number: '01',
    title: 'HRMS Mobile Application',
    category: 'Mobile',
    image: '', // Optional: add screenshot path like "/projects/hrms-mobile.png"
    visualType: 'hrms-mobile',
    shortDescription:
      'A cross-platform mobile workforce management application enabling employees to manage attendance, shifts, leave requests, payroll details, and profiles on the go.',
    fullDescription:
      'Built to streamline day-to-day HR operations on mobile devices, the HRMS Mobile Application connects a Flutter frontend to Python FastAPI REST endpoints backed by MySQL. It supports daily attendance tracking, check-in/check-out workflows, patrol monitoring, leave management, payroll viewing, and employee profile modules.',
    technologies: ['Flutter', 'Python FastAPI', 'REST API', 'MySQL', 'Azure'],
    features: [
      'Employee Attendance',
      'Check-in and Check-out',
      'Patrol Management',
      'Payroll Management',
      'Leave Management',
      'Employee Profile',
    ],
    highlights: [
      'Clean mobile-first interface built with Flutter and Dart',
      'REST API integration connecting client screens with FastAPI services',
      'Structured relational storage using MySQL',
      'Cloud deployment exposure with Azure fundamentals',
    ],
  },
  {
    id: 'ai-face-attendance',
    number: '02',
    title: 'AI Face Recognition Attendance System',
    category: 'AI / Mobile',
    image: '',
    visualType: 'face-recognition',
    shortDescription:
      'An automated attendance solution combining Flutter, ML Kit, Hikvision cameras, and PHP/MySQL backend services for face detection and employee identification.',
    fullDescription:
      'Designed to modernize manual attendance tracking, this system leverages face detection and matching workflows alongside Hikvision camera integration and Google ML Kit. Matched identities are logged automatically through PHP REST APIs into MySQL, supporting accurate employee identification and centralized data management.',
    technologies: [
      'Flutter',
      'PHP',
      'MySQL',
      'Hikvision Cameras',
      'ML Kit',
      'AI-Assisted Development',
    ],
    features: [
      'Face Detection',
      'Face Matching',
      'Employee Identification',
      'Automated Attendance',
      'Employee Data Management',
    ],
    highlights: [
      'Real-time camera workflow integration with Hikvision devices',
      'On-device face detection capabilities via ML Kit',
      'Automated attendance recording backed by PHP and MySQL',
      'Accelerated iteration using AI-assisted development tools',
    ],
  },
  {
    id: 'hrms-web',
    number: '03',
    title: 'HRMS Web Application',
    category: 'Web',
    image: '',
    visualType: 'hrms-web',
    shortDescription:
      'A web-based Human Resource Management System developed with PHP, HTML, CSS, JavaScript, and MySQL to manage employee records, attendance, leave, and payroll.',
    fullDescription:
      'Built for administrative HR workflows in the browser, the HRMS Web Application provides organized modules for managing employee directories, monitoring attendance logs, handling leave approvals, and processing payroll records using a PHP and MySQL backend served locally with XAMPP.',
    technologies: ['PHP', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'XAMPP'],
    features: [
      'Employee Management',
      'Attendance Management',
      'Leave Management',
      'Payroll Management',
    ],
    highlights: [
      'Database-driven web modules powered by PHP and MySQL',
      'Interactive browser-side behaviors using vanilla JavaScript',
      'Structured local development and testing workflow with XAMPP',
      'Focused administrative UI for core HR workflows',
    ],
  },
  {
    id: 'customer-onboarding-bank',
    number: '04',
    title: 'Customer Onboarding Bank Application',
    category: 'Web & API',
    image: '',
    visualType: 'bank-onboarding',
    shortDescription:
      'A digital banking customer onboarding solution streamlining new customer registration, KYC document collection, verification workflows, and account setup.',
    fullDescription:
      'Developed to simplify and digitize banking onboarding flows, this application guides prospective customers through structured multi-step registration, identity and document submission, validation checks, and onboarding status tracking integrated via backend APIs and relational database storage.',
    technologies: ['Flutter / Web', 'REST API', 'Python FastAPI / PHP', 'MySQL'],
    features: [
      'Digital Customer Registration',
      'Multi-Step Onboarding Flow',
      'KYC & Document Submission',
      'Form Validation & Verification',
      'Customer Profile Management',
      'Onboarding Status Tracking',
    ],
    highlights: [
      'Guided multi-step forms with client-side and server-side validation',
      'Secure API-driven data exchange for customer records and documents',
      'Clean workflow tracking from submission through review',
      'Database-backed storage designed for structured customer profiles',
    ],
  },
]

export const education = {
  degree: 'B.Tech – Artificial Intelligence and Data Science',
  graduationYear: '2026',
  location: 'Trichy, Tamil Nadu, India',
  focusAreas: [
    'Artificial Intelligence',
    'Data Science',
    'Software Engineering',
    'Database Systems',
  ],
}

export const achievements = [
  {
    id: 'first-rank-2024',
    type: 'Academic Excellence',
    title: 'First Rank (I – Rank) — AI & DS',
    issuer: 'CARE College of Engineering (Autonomous), Trichy',
    date: '27 April 2024',
    description:
      'Awarded a Certificate of Achievement and prize book for securing I – Rank in the Department of Artificial Intelligence and Data Science for the Academic Year 2023–2024.',
    image: '/achievements/first-rank-2024.png',
    credentialUrl: '',
  },
  {
    id: 'kabaddi-2025',
    type: 'Sports Achievement',
    title: '2nd Prize — Kabaddi (14th Annual Sports Meet)',
    issuer: 'CARE College of Engineering (Autonomous), Trichy',
    date: '15 February 2025',
    description:
      'Represented the Department of Artificial Intelligence and Data Science (III Year) and secured 2nd Prize in Kabaddi at the 14th Annual Sports Meet.',
    image: '/achievements/kabaddi-2nd-prize-2025.png',
    pdfUrl: '/certificates/Vivetha_V_Cert_1.pdf',
    credentialUrl: '',
  },
]

export const leadershipRoles = [
  {
    id: 'class-representative',
    title: 'Class Representative',
    organization: 'Department of AI & DS · CARE College of Engineering',
    badge: 'Leadership',
    icon: 'Users',
    description:
      'Served as Class Representative, acting as a bridge between students and faculty, coordinating academic communications, supporting class activities, and representing student feedback responsibly.',
  },
  {
    id: 'nss',
    title: 'NSS Volunteer',
    organization: 'National Service Scheme (NSS)',
    badge: 'Community Service',
    icon: 'HeartHandshake',
    description:
      'Active participant in National Service Scheme (NSS) initiatives, contributing to community service, teamwork, social awareness campaigns, and campus outreach programs.',
  },
]

export const certifications = [
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'AWS Academy · 20 Hours Training Badge',
    date: '02 April 2026',
    image: '/certificates/aws-cloud-foundations.png',
    pdfUrl: '/certificates/Vivetha_V_AWS.pdf',
    credentialUrl: 'https://www.credly.com/go/6a8uqhb4',
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]
