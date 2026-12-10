export const profile = {
  name: 'Grace Tannuwijaya',
  role: 'UI/UX Designer',
  location: 'Jakarta, Indonesia',
  email: 'gracetannu21@gmail.com',
  campusEmail: 'grace.tannuwijaya@binus.ac.id',
  phone: '+6281289297034',
  linkedin: 'https://www.linkedin.com/in/grace-tannuwijaya-503096362',
  intro:
    'I design web and mobile products that turn complex business processes into clear, usable interfaces, from HR systems and travel booking to warehouse operations.',
  about: [
    'I am an Information Systems student at Bina Nusantara University with a strong interest in UI/UX design. My work sits where business process meets interface design: understanding how a system needs to work for users and stakeholders, then designing flows that make it feel simple.',
    'At SAU I have designed internal tools, HRIS modules, a public app store and operational systems end to end, from wireframes and user flows to design systems, prototypes and documentation that developers can build from.',
  ],
  stats: [
    { value: '10+', label: 'Products designed' },
    { value: '6', label: 'Industry projects at SAU' },
    { value: '1', label: 'Published paper' },
  ],
};

export type WorkProject = {
  title: string;
  period: string;
  type: string;
  summary: string;
  points: string[];
  tags: string[];
};

export const workProjects: WorkProject[] = [
  {
    title: 'MMKI KD Part Unpacking & Delivery System',
    period: 'Jul 2026 – Nov 2026',
    type: 'Operational web system',
    summary:
      'An operational system that manages vehicle KD parts at MMKI, from receiving and storage to unpacking, picking and delivery to the production line.',
    points: [
      'Designed UI/UX and prototypes for 20+ modules, from material handling to user management.',
      'Structured screens and user flows for the KD parts receiving-to-delivery process.',
      'Reviewed consistency between the UI/UX design and the deployed application.',
      'Created UI/UX documentation as a system guide for the project PIC.',
    ],
    tags: ['Dashboard', 'Warehouse', 'Documentation', 'Prototype'],
  },
  {
    title: 'Moover 2.0',
    period: 'Jul 2026 – Oct 2026',
    type: 'Mobile app · Driver & Admin',
    summary:
      'A mobile app that supports and monitors drivers who transport employees and company documents.',
    points: [
      'Designed Driver and Admin POV UI/UX for attendance, task reminders and trip history.',
      'Designed trip management flows: add, set destination, start, end and cancel trips.',
      'Designed admin features for driver scheduling, activity monitoring and contact support.',
      'Created interactions and animations, including pop-ups, notifications and a logo animation.',
      "Applied a mandatory passenger feedback rule before the driver's next trip.",
    ],
    tags: ['Mobile', 'Interaction', 'Animation', 'Business logic'],
  },
  {
    title: 'SAU App Market',
    period: 'Jun 2026 – Jul 2026',
    type: 'Web platform · User & Admin',
    summary:
      'A website where PT Siaga Abdi Utama publishes its mobile apps so users can browse and download them.',
    points: [
      'Designed User and Admin POV UI/UX for an app publishing platform and its management.',
      'Designed interaction pop-ups and revised the designs based on IT team feedback.',
    ],
    tags: ['Web', 'Admin dashboard', 'CMS'],
  },
  {
    title: 'Talenta Brilian',
    period: 'May 2026 – Jun 2026',
    type: 'Job platform',
    summary:
      'A job platform that helps candidates find jobs, track their profile strength and take assessments.',
    points: [
      'Designed UI/UX for job management, bookmarks, profile strength and assessments.',
      'Designed user flows for an easier job search and profile management.',
    ],
    tags: ['Web', 'Recruitment', 'User flow'],
  },
  {
    title: 'MySAU Lite Version',
    period: 'Mar 2026 – May 2026',
    type: 'HRIS',
    summary:
      'A Human Resource Information System for employee administration and data management.',
    points: [
      'Designed UI/UX for HRIS modules, including Weekly Plan, Repository and SPJ.',
      'Designed the Approval Center, including the Staff POV, to simplify approvals.',
      'Refined the design system for font sizes, table layouts and component consistency.',
    ],
    tags: ['HRIS', 'Approval flow', 'Design system'],
  },
  {
    title: 'SAU Travel V2',
    period: 'Feb 2026 – Mar 2026',
    type: 'Internal web tool',
    summary:
      'An internal website where employees request business travel: flights, trains and hotels.',
    points: [
      'Designed end-to-end UI/UX and a design system for an internal travel booking website.',
      'Designed SPJ validation, internal booking requests and an admin status tracking page.',
    ],
    tags: ['Web', 'Booking flow', 'Design system'],
  },
];

export type CaseStudy = {
  no: string;
  title: string;
  year: string;
  kind: string;
  role: string;
  description: string;
  screens: string[];
  device: 'phone' | 'kiosk';
};

export const caseStudies: CaseStudy[] = [
  {
    no: '01',
    title: 'Fojo',
    year: '2024',
    kind: 'Individual project',
    role: 'Designer, prototype maker and arranger',
    description:
      'A job search app featuring openings from well-known companies, where users can also interact and share information about jobs.',
    screens: ['/img/fojo-1.jpg', '/img/fojo-2.jpg', '/img/fojo-3.jpg'],
    device: 'phone',
  },
  {
    no: '02',
    title: 'JoBest',
    year: '2024',
    kind: 'Group project',
    role: 'Application design prototype maker and arranger',
    description:
      'A job search app for fresh graduates and job seekers, open to anyone aged 17+ with or without experience. It pairs job listings with ATS-friendly CV templates and skill bootcamps, and gives HR teams their own view for posting vacancies and classes.',
    screens: ['/img/jobest-1.jpg', '/img/jobest-2.jpg', '/img/jobest-3.jpg'],
    device: 'phone',
  },
  {
    no: '03',
    title: 'Sit & Eat',
    year: '2024',
    kind: 'Group project',
    role: 'Overall user interface builder and designer',
    description:
      'A self-ordering kiosk for Indonesian restaurants. Customers order on their own and the order goes straight to the kitchen, bringing the fast-food kiosk experience to everyday restaurants.',
    screens: ['/img/sitneat-1.jpg', '/img/sitneat-2.jpg', '/img/sitneat-3.jpg'],
    device: 'kiosk',
  },
  {
    no: '04',
    title: 'Lokaspot',
    year: '2025',
    kind: 'Group project',
    role: 'UI/UX designer',
    description:
      'An on-demand locker rental app that lets customers store their belongings safely and temporarily at strategic locations.',
    screens: ['/img/lokaspot-1.jpg', '/img/lokaspot-2.jpg', '/img/lokaspot-3.jpg'],
    device: 'phone',
  },
];

export const experience = [
  {
    org: 'PT Siaga Abdi Utama (SAU)',
    role: 'UI/UX Designer Intern',
    period: 'Feb 2026 – Jan 2027',
    points: [
      'Design user interfaces for web and mobile applications with a focus on usability.',
      'Create wireframes, user flows and interactive prototypes in Figma.',
      'Build design systems and reusable UI components for consistency.',
      'Translate business requirements into design solutions with developers and stakeholders.',
    ],
  },
];

export const achievements = [
  {
    title: 'AI Assisted Evaluation of Weakly Supervised Indonesian Sentiment Classifiers',
    meta: 'Author · BTS-I2C Conference, Universitas Muhammadiyah Jember',
    period: 'Feb 2026 – Dec 2026',
  },
];

export const education = [
  {
    school: 'Bina Nusantara University',
    detail: 'Undergraduate, Information Systems · GPA 3.52/4.00',
    period: '2023 – Present',
  },
  {
    school: 'Regina Pacis Jakarta Senior High School',
    detail: 'Mathematics and Natural Sciences',
    period: '2020 – 2023',
  },
];

export const organizations = [
  {
    org: 'Teach For Indonesia Student Community (TFISC)',
    role: 'Coordinator of Community Program: Health & Environment',
    period: 'Jan 2025 – Present',
  },
  {
    org: 'Teach For Indonesia Student Community (TFISC)',
    role: 'Activist, Community Program: Health & Environment',
    period: 'Mar 2024 – Jan 2025',
  },
  {
    org: 'Himpunan Sistem Informasi BINUS',
    role: 'Business Funding Staff, Digital Indonesia Competition 2025',
    period: 'Jul 2024 – Feb 2025',
  },
  {
    org: 'BINUS University',
    role: 'Treasurer of Rumpun Day · Freshman Partner · BIC Public Relations',
    period: 'Oct 2023 – Sep 2025',
  },
];

export const tools = ['Figma', 'Visual Paradigm', 'VS Code', 'Google Workspace', 'Microsoft Office', 'Canva'];
