export interface HeroPhrase {
  top: string;
  bottom: string;
  eyebrow: string;
  summary: string;
}

export interface AboutHighlight {
  title: string;
  label: string;
}

export interface SkillItem {
  name: string;
  category: 'language' | 'capability';
  iconKey: string;
}

export interface RootMapItem {
  code: string;
  title: string;
  description: string;
  tag: string;
  iconKey: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  status: 'Existing Project' | 'Planned / Concept';
  isConcept: boolean;
  isIllustrativePreview: boolean;
  shortDescription: string;
  overview: string;
  objective: string;
  featuresLabel: string;
  features: string[];
  learningOutcomes: string[];
  technologies: string[];
  previewImage: string;
  galleryImages?: string[];
  liveUrl: string | null;
  githubUrl: string | null;
}

export const PROFILE = {
  brandMark: 'Abdul.',
  fullName: 'Abdul Rehman',
  firstName: 'ABDUL',
  lastName: 'REHMAN',
  roleLine:
    'Computer Science Student | Python Developer | Aspiring Software Developer | AI-Assisted Web Developer',
  location: 'Sargodha, Punjab, Pakistan',
  shortRegion: 'Sargodha, Pakistan',
  year: '2026',
  availability: 'Open to Collaboration and Learning Opportunities',
  shortAvailability: 'OPEN TO COLLABORATION',
  portraitOriginalPath: '/images/portrait/abdur-suit-original.jpg',
  portraitCutoutPath: '/images/portrait/abdur-suit-front.webp',
  portraitDepthPath: '/images/portrait/abdur-suit-depth.png',
  education: {
    institution: 'University of Sargodha',
    location: 'Sargodha, Pakistan',
    degree: 'BS Computer Science',
    shortDegree: 'BS Computer Science',
    status: 'Currently studying',
    statusDetail: 'Currently pursuing undergraduate studies.',
    academicFocus: [
      'Programming Fundamentals',
      'Object-Oriented Programming',
      'Software Development',
      'Problem Solving',
      'Computer Science Fundamentals',
      'Modern Web Technologies',
    ],
  },
  contact: {
    email: 'arjanjua02@gmail.com',
    phoneDisplay: '+923096251924',
    phoneHref: 'tel:+923096251924',
    whatsappUrl: 'https://wa.me/923096251924',
    whatsappLabel: 'Chat on WhatsApp',
    instagramUrl:
      'https://www.instagram.com/mani.janjua.507?jplx=YWtiNWNvZ21rZ2U1',
    instagramLabel: 'Connect on Instagram',
  },
} as const;

export const PRELOADER_CONTENT = {
  topLeft: 'INITIALIZING SYSTEM',
  topRight: 'PORTFOLIO // 2026',
  subtitle: 'LOADING DIGITAL EXPERIENCE',
  bottomLeft: 'PREPARING PORTRAIT & ASSETS...',
  bottomRight: 'SECURE CONNECTION',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Focus', href: '#focus' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const;

export const HERO_PHRASES: HeroPhrase[] = [
  {
    top: 'PYTHON',
    bottom: 'DEVELOPER.',
    eyebrow: '// COMPUTER SCIENCE STUDENT',
    summary:
      'University of Sargodha — Building intelligent software and practical Python applications with clean problem-solving discipline.',
  },
  {
    top: 'CREATIVE',
    bottom: 'DEVELOPER.',
    eyebrow: '// TURNING IDEAS INTO REALITY',
    summary:
      'Transforming ideas into functional digital solutions by combining programming fundamentals, motion craft, and AI-assisted web workflows.',
  },
  {
    top: 'ASPIRING SOFTWARE',
    bottom: 'DEVELOPER.',
    eyebrow: '// ENGINEERING FUNDAMENTALS',
    summary:
      'Focused on Python, Java, object-oriented design, debugging rigor, and structured real-world applications.',
  },
  {
    top: 'BUILDING',
    bottom: 'DIGITAL EXPERIENCES.',
    eyebrow: '// AI-ASSISTED WEB DEVELOPMENT',
    summary:
      'Crafting responsive websites, interactive digital interfaces, and meaningful user-centered software.',
  },
];

export const HERO_ACTIONS = {
  greetingPrefix: "HI, I'M",
  greetingName: 'ABDUL REHMAN',
  primaryCta: 'Explore My Work',
  secondaryCta: "Let's Connect",
  navCta: 'Hire / Connect',
  scrollHint: 'SCROLL OR DRAG TO EXPLORE 360°',
} as const;

export const ABOUT_CONTENT = {
  badge: '// SYSTEM PROFILE',
  headingPrefix: "Hello, I'm",
  headingName: 'Abdul Rehman.',
  paragraphs: [
    'I am a Computer Science undergraduate at the University of Sargodha with a strong interest in Python programming, software development, and modern web technologies.',
    'I enjoy transforming ideas into functional digital solutions by combining programming fundamentals, logical problem-solving, and AI-assisted development workflows.',
    'My interests include building practical Python applications, responsive websites, interactive digital experiences, and exploring innovative approaches to software engineering. My goal is to become a versatile software developer capable of building reliable, visually engaging, and meaningful technology solutions.',
  ],
  highlights: [
    { title: 'University of Sargodha', label: 'UNIVERSITY' },
    { title: 'BS Computer Science', label: 'DEGREE' },
    { title: 'Software Development', label: 'SPECIALIZATION INTEREST' },
    { title: 'Python', label: 'PRIMARY LANGUAGE' },
    { title: 'Sargodha, Punjab', label: 'LOCATION' },
    { title: 'Open to Collaboration', label: 'AVAILABILITY' },
  ] as AboutHighlight[],
};

export const SKILLS_CONTENT = {
  badge: '// TECHNICAL ARSENAL',
  heading: 'My Technical Arsenal',
  subtitle:
    'Technologies and development approaches I use to turn ideas into functional digital solutions.',
  languages: [
    { name: 'Python', category: 'language', iconKey: 'python' },
    { name: 'Java', category: 'language', iconKey: 'java' },
    { name: 'HTML', category: 'language', iconKey: 'html5' },
    { name: 'CSS', category: 'language', iconKey: 'css3' },
  ] as SkillItem[],
  capabilities: [
    { name: 'Web Development', category: 'capability', iconKey: 'globe' },
    { name: 'Problem Solving', category: 'capability', iconKey: 'logic' },
    { name: 'Vibe Coding', category: 'capability', iconKey: 'wand' },
    { name: 'AI-Assisted Development', category: 'capability', iconKey: 'sparkles' },
    { name: 'Object-Oriented Programming', category: 'capability', iconKey: 'oop' },
    { name: 'Python Application Development', category: 'capability', iconKey: 'terminal' },
    { name: 'Responsive Web Design', category: 'capability', iconKey: 'layout' },
    { name: 'Debugging', category: 'capability', iconKey: 'bug' },
  ] as SkillItem[],
};

export const ROOT_MAP_CONTENT = {
  badge: '// DEVELOPMENT FOCUS',
  heading: 'Core Execution Roadmap',
  subtitle:
    'Foundational CS disciplines and practical engineering workflows guiding my undergraduate development journey.',
  items: [
    {
      code: '// ROOT 01',
      title: 'Python & Core Logic',
      description:
        'Structuring practical applications and calculators with clean functions, data organization, and reliable logic.',
      tag: 'Python Development',
      iconKey: 'python',
    },
    {
      code: '// ROOT 02',
      title: 'Object-Oriented Design',
      description:
        'Applying OOP principles across Python and Java to model real-world entities cleanly and maintainably.',
      tag: 'Java & OOP',
      iconKey: 'boxes',
    },
    {
      code: '// ROOT 03',
      title: 'Web Development',
      description:
        'Crafting structured HTML and CSS interfaces with clear visual hierarchy, responsive adaptation, and interactivity.',
      tag: 'HTML & CSS',
      iconKey: 'globe',
    },
    {
      code: '// ROOT 04',
      title: 'AI-Assisted Workflows',
      description:
        'Combining computer science fundamentals with AI-assisted development and vibe coding to iterate thoughtfully.',
      tag: 'Vibe Coding',
      iconKey: 'sparkles',
    },
  ] as RootMapItem[],
};

export const PROJECTS_CONTENT = {
  badge: '// PORTFOLIO WORK',
  heading: 'Featured Projects',
  subtitle:
    'Real personal builds and structured concept architectures exploring Python software and modern web commerce.',
  items: [
    {
      id: 'expense-tracker',
      number: 'PROJECT 01',
      title: 'Expense Tracker & Budget Calculator',
      category: 'Python Development | Personal Finance',
      status: 'Existing Project',
      isConcept: false,
      isIllustrativePreview: true,
      shortDescription:
        'A Python-based personal finance application designed to simplify expense recording, spending calculations, and financial organization through a structured and accessible user experience.',
      overview:
        'The Expense Tracker focuses on practical financial management by helping users organize spending records and calculate expenses efficiently. The project demonstrates the application of Python programming, mathematical operations, structured data handling, and logical problem-solving to a real-world use case.',
      objective:
        'Simplify personal expense tracking, budget balance checks, and daily/monthly spending calculations using clean Python logic.',
      featuresLabel: 'Project Scope (details not independently verified)',
      features: [
        'Expense calculation and financial balance computation',
        'Income and expense recording',
        'Transaction categorization for spending clarity',
        'Daily and monthly expense summaries',
        'Budget organization and spending analysis',
      ],
      learningOutcomes: [
        'Applying Python mathematical operations and structured data handling',
        'Translating personal finance workflows into logical problem-solving steps',
        'Designing clear output summaries for daily financial tracking',
      ],
      technologies: ['Python'],
      previewImage: '/images/projects/expense-tracker.png',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'mobile-commerce',
      number: 'PROJECT 02',
      title: 'Mobile Phone Sales & Purchase Management Website',
      category: 'Web Development | Mobile Commerce | Management System',
      status: 'Existing Project',
      isConcept: false,
      isIllustrativePreview: false,
      shortDescription:
        'A modern mobile phone commerce and management platform designed to streamline smartphone browsing, product organization, sales, and purchase-related workflows through a professional web interface.',
      overview:
        'This project (MOBIVANTA) focuses on creating a centralized digital experience for mobile phone products and commercial management. It combines structured product presentation, modern web design, responsive layouts, and practical business-oriented functionality.',
      objective:
        'Streamline smartphone catalog browsing, brand and PTA/condition filtering, and commercial sales and purchase workflows in one unified interface.',
      featuresLabel: 'Project Scope (details not independently verified)',
      features: [
        'Mobile phone product catalog with smartphone brand organization',
        'Product specifications, condition grades, and transparent pricing',
        'Search and multi-criteria filtering (Price Range, PTA Status, Condition)',
        'Sales management, purchase workflows, and inventory organization',
        'Responsive browsing and administrative product controls',
      ],
      learningOutcomes: [
        'Building multi-page e-commerce catalog and filter interfaces with HTML & CSS',
        'Structuring commercial product cards, pricing badges, and specifications clearly',
        'Accelerating responsive web UI iteration using AI-assisted development',
      ],
      technologies: ['HTML', 'CSS', 'Web Development', 'AI-Assisted Development'],
      previewImage: '/images/projects/mobivanta-hero.webp',
      galleryImages: [
        '/images/projects/mobivanta-hero.webp',
        '/images/projects/mobivanta-catalog.webp',
      ],
      liveUrl: null, // Centralized URL field — add deployed URL here to automatically enable Live Demo button
      githubUrl: null,
    },
    {
      id: 'student-management',
      number: 'PROJECT 03',
      title: 'Smart Student Management System',
      category: 'Python Development',
      status: 'Planned / Concept',
      isConcept: true,
      isIllustrativePreview: true,
      shortDescription:
        'A Python-based application concept designed to organize student information and simplify academic record-management tasks.',
      overview:
        'A planned application architecture focused on structuring student registration, attendance logs, and academic record lookup using clean Python data models.',
      objective:
        'Model academic record entities, search indexing, and modification workflows as an object-oriented Python software exercise.',
      featuresLabel: 'Proposed Capabilities (Concept)',
      features: [
        'Student registration and structured profile organization',
        'Academic data management and attendance records',
        'Fast student search and filtering functionality',
        'Record modification and administrative workflows',
      ],
      learningOutcomes: [
        'Applying Object-Oriented Programming to academic data modeling',
        'Planning CRUD record workflows and validation',
        'Structuring modular Python management utilities',
      ],
      technologies: ['Python', 'Problem Solving'],
      previewImage: '/images/projects/student-management.png',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'task-automation',
      number: 'PROJECT 04',
      title: 'Intelligent Task Automation Assistant',
      category: 'Python Automation',
      status: 'Planned / Concept',
      isConcept: true,
      isIllustrativePreview: true,
      shortDescription:
        'A productivity-focused Python project concept exploring how repetitive digital tasks can be automated through structured programming and efficient workflows.',
      overview:
        'A planned productivity utility designed to automate routine file organization, recurring task triggers, and readable activity digests using Python.',
      objective:
        'Explore deterministic automation rules, scheduled task execution, and clear activity tracking logs.',
      featuresLabel: 'Proposed Capabilities (Concept)',
      features: [
        'Automated file organization by rules and categories',
        'Repetitive digital task automation pipelines',
        'Task scheduling and workflow optimization',
        'Execution activity tracking summaries',
      ],
      learningOutcomes: [
        'Understanding filesystem automation and scheduling patterns',
        'Designing predictable dry-run and activity logging workflows',
        'Reducing manual effort through Python scripting',
      ],
      technologies: ['Python', 'Problem Solving'],
      previewImage: '/images/projects/task-automation.png',
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'ai-web-experience',
      number: 'PROJECT 05',
      title: 'AI-Assisted Interactive Web Experience',
      category: 'Vibe Coding | Creative Web Development',
      status: 'Planned / Concept',
      isConcept: true,
      isIllustrativePreview: true,
      shortDescription:
        'An experimental web development concept exploring AI-assisted programming, modern interface design, advanced web animations, and interactive digital experiences.',
      overview:
        'An exploratory frontend concept blending creative direction, responsive architecture, motion choreography, and AI-assisted prototyping.',
      objective:
        'Explore how AI-assisted development and vibe coding combine with strong UI fundamentals to craft interactive web experiences.',
      featuresLabel: 'Proposed Capabilities (Concept)',
      features: [
        'Creative interface design and responsive layouts',
        'Interactive modular UI components',
        'Advanced scroll-linked animation choreography',
        'AI-assisted creative development workflows',
      ],
      learningOutcomes: [
        'Balancing expressive visual motion with cross-device responsiveness',
        'Reviewing and refining AI-assisted code cleanly',
        'Designing cohesive multi-section motion systems',
      ],
      technologies: ['HTML', 'CSS', 'Web Development', 'AI-Assisted Development', 'Vibe Coding'],
      previewImage: '/images/projects/ai-web-experience.png',
      liveUrl: null,
      githubUrl: null,
    },
  ] as ProjectItem[],
};

export const CONTACT_CONTENT = {
  badge: '// LIVE DISPATCH NODE',
  watermark: 'CONTACT',
  heading: "Let's Build Something Meaningful.",
  description:
    "I'm open to learning opportunities, collaborative projects, software development, and creative digital experiences. Feel free to connect with me.",
  fallbackNotice:
    'Direct static dispatch: submitting prepares your formatted email in your mail client or lets you copy / send directly via WhatsApp.',
} as const;

export const FOOTER_CONTENT = {
  tagline: 'Designed with creativity. Built with code.',
  backToTop: 'Back to Top',
} as const;
