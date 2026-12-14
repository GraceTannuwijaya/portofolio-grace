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
  slug: string;
  color: string;
  title: string;
  platform: string;
  povs: string;
  description: string;
  challenges: { title: string; text: string }[];
  images: string[];
  period: string;
  type: string;
  summary: string;
  points: string[];
  tags: string[];
};

export const workProjects: WorkProject[] = [
  {
    slug: 'mmki-kd-part',
    color: 'var(--sky)',
    title: 'MMKI KD Part Unpacking & Delivery System',
    platform: "Web application",
    povs: "Operator & admin modules",
    description:
      "The MMKI KD Part Unpacking & Delivery System is a web-based application that digitalizes how KD (Knock Down) parts are received, unpacked, stored, picked and delivered at MMKI. It aims to improve operational efficiency, reduce manual work and give better visibility of inventory and material movements. I prepared the UI/UX designs and comprehensive design documentation, including screen structures, user flows and descriptions of each interface. The modules cover Devanning & Storing, Unpacking, Picking, Delivery, Receiving, Supply Line, Shutter External, Stock Monitoring and Master Data Management. I also translated the Business Requirement Document (BRD) into English so the development team could clearly understand the requirements.",
    challenges: [
      { title: "Understanding operational processes", text: "Learning complex warehouse and logistics workflows and translating them into system requirements." },
      { title: "Managing multiple modules", text: "Organizing many operational features into structured, easy-to-understand interfaces." },
      { title: "Designing data-heavy interfaces", text: "Presenting large amounts of inventory and material information clearly and efficiently." },
      { title: "Keeping documentation consistent", text: "Making sure screen structures, user flows and descriptions align with the BRD." },
      { title: "Understanding technical requirements", text: "Turning detailed business requirements into practical UI/UX solutions with consistent terminology." },
    ],
    images: ['/img/work/mmki-kd-part-1.jpg', '/img/work/mmki-kd-part-2.jpg', '/img/work/mmki-kd-part-3.jpg', '/img/work/mmki-kd-part-4.jpg'],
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
    slug: 'moover',
    color: 'var(--mint)',
    title: 'Moover 2.0',
    platform: "Mobile application",
    povs: "4 Driver POV \u00b7 1 Admin POV \u00b7 1 Passenger POV",
    description:
      "Moover 2.0 is a driver management and operational monitoring app that supports the company's daily transportation activities. It helps monitor driver attendance, manage trip schedules, record travel activities and track trip history. I designed the UI/UX for both the Driver and Admin interfaces. The Driver side covers clock-in and clock-out, daily task reminders, starting and ending trips, adding destinations, trip history and time log history. The Admin side focuses on managing driver schedules, monitoring attendance and trips, managing app settings and handling contact support. I also designed interactive elements, feedback forms and success animations. A key business rule was that drivers must receive passenger feedback before they can continue to their next trip.",
    challenges: [
      { title: "Understanding operational workflows", text: "Understanding drivers' daily activities and translating them into system features." },
      { title: "Designing for different roles", text: "Creating interfaces that support the different responsibilities of drivers and admins." },
      { title: "Managing complex features", text: "Organizing attendance, trip management, schedules and history into intuitive workflows." },
      { title: "Handling business requirements", text: "Making sure features follow operational rules, including the passenger feedback requirement." },
      { title: "Improving user experience", text: "Designing clear interactions and feedback mechanisms that make the app easier to use." },
    ],
    images: ['/img/work/moover-1.jpg', '/img/work/moover-2.jpg', '/img/work/moover-3.jpg', '/img/work/moover-4.jpg', '/img/work/moover-5.jpg', '/img/work/moover-6.jpg'],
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
    slug: 'sau-app-market',
    color: 'var(--lilac)',
    title: 'SAU App Market',
    platform: "Web platform",
    povs: "User POV \u00b7 Admin POV",
    description:
      "SAU App Market is a web platform that showcases the mobile apps built by PT Siaga Abdi Utama, where users can explore app information and download them. I designed the UI/UX for both the User and Admin interfaces. The User side includes the app catalog, app details and download features, while the Admin side lets administrators manage app cards, add or edit app information, update descriptions and control app visibility. I also designed login requirements, save draft, logout confirmation and pop-up notifications. Throughout the project I joined design reviews and revised the designs based on IT team feedback so the final result met company requirements before deployment.",
    challenges: [
      { title: "Understanding user requirements", text: "Identifying what users and administrators need when accessing and managing app information." },
      { title: "Designing user and admin interfaces", text: "Creating consistent interfaces with different functions for each role." },
      { title: "Managing app content", text: "Designing flexible features for adding, editing, deleting and displaying app information." },
      { title: "Handling access permissions", text: "Separating features and download access for logged-in users and guests." },
      { title: "Design revisions", text: "Adjusting the design based on IT team feedback before deployment." },
    ],
    images: ['/img/work/sau-app-market-1.jpg', '/img/work/sau-app-market-2.jpg', '/img/work/sau-app-market-3.jpg', '/img/work/sau-app-market-4.jpg'],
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
    slug: 'talenta-brilian',
    color: 'var(--butter)',
    title: 'Talenta Brilian',
    platform: "Web platform",
    povs: "Job seeker POV",
    description:
      "Talenta Brilian is a web-based recruitment platform that helps job seekers explore career opportunities and manage their applications. Users can browse job vacancies, bookmark interesting positions, manage their profiles and complete assessments as part of the recruitment process. I designed the UI/UX to create a user-friendly, intuitive experience so users can easily navigate the platform and reach its main features. I also organized the interface structure and designed key components such as job listings, job details, profile strength indicators and assessment menus.",
    challenges: [
      { title: "Understanding recruitment processes", text: "Translating recruitment requirements into clear platform features." },
      { title: "Designing job browsing flows", text: "Making it easier for users to explore and find relevant jobs." },
      { title: "Organizing user profiles", text: "Presenting personal information and profile completion progress clearly." },
      { title: "Designing assessment features", text: "Creating an intuitive interface for the recruitment assessment process." },
      { title: "Maintaining design consistency", text: "Keeping the experience consistent and user-friendly across pages." },
    ],
    images: ['/img/work/talenta-brilian-1.jpg', '/img/work/talenta-brilian-2.jpg', '/img/work/talenta-brilian-3.jpg'],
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
    slug: 'mysau-lite',
    color: 'var(--peach)',
    title: 'MySAU Lite Version',
    platform: "Web application (HRIS)",
    povs: "Employee POV \u00b7 Admin POV",
    description:
      "MySAU Lite Version is a web-based Human Resource Information System (HRIS) that helps employees of PT Siaga Abdi Utama access and manage HR activities. It includes Weekly Plan, Repository, Surat Perintah Jalan (SPJ), Knowledge Hub and Data Worker Submission modules. I designed and improved the UI/UX to make the platform more accessible and user-friendly: designing employee and admin interfaces, organizing menu structures, improving table layouts, refining typography, and developing features such as SPJ submission, SPJ approval and the Approval Center. I also kept the design consistent and aligned each feature with the company's operational requirements.",
    challenges: [
      { title: "Understanding HR processes", text: "Translating employee administration processes into suitable system features." },
      { title: "Managing multiple modules", text: "Organizing different HR functions into a clear, structured interface." },
      { title: "Designing approval workflows", text: "Creating intuitive submission and approval processes for SPJ requests." },
      { title: "Improving data presentation", text: "Organizing tables and information so employee data is easier to read." },
      { title: "Maintaining design consistency", text: "Keeping layouts, typography and components consistent across all modules." },
    ],
    images: ['/img/work/mysau-lite-1.jpg', '/img/work/mysau-lite-2.jpg', '/img/work/mysau-lite-3.jpg', '/img/work/mysau-lite-4.jpg', '/img/work/mysau-lite-5.jpg', '/img/work/mysau-lite-6.jpg', '/img/work/mysau-lite-7.jpg'],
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
    slug: 'sau-travel',
    color: 'var(--pink-2)',
    title: 'SAU Travel V2',
    platform: "Web platform",
    povs: "4 User POV \u00b7 2 Admin POV",
    description:
      "SAU Travel V2 is a web platform that simplifies business travel booking for employees of PT Siaga Abdi Utama. Employees can submit travel requests and manage their trip arrangements, including flights, trains and hotels. I designed the UI/UX for the landing page, sign-in, travel search, search results, booking details, booking summary and e-ticket or receipt, and built a design system to keep the platform visually consistent. A key business process is validating the Surat Perintah Jalan (SPJ) number before a booking request is submitted. Instead of paying directly, employees submit booking requests for the company to process. An admin interface lets the team monitor requests by Pending, Approved and Rejected status.",
    challenges: [
      { title: "Understanding business requirements", text: "Translating business needs into clear system features and user flows." },
      { title: "Designing booking flows", text: "Creating simple, intuitive booking processes for flights, trains and hotels." },
      { title: "Adapting to changes", text: "Adjusting designs as business processes and booking requirements changed." },
      { title: "Balancing user and admin needs", text: "Meeting both employee and admin requirements within one connected system." },
      { title: "Design revisions", text: "Improving designs based on feedback from the IT Manager and project team." },
    ],
    images: ['/img/work/sau-travel-1.jpg', '/img/work/sau-travel-2.jpg', '/img/work/sau-travel-3.jpg', '/img/work/sau-travel-4.jpg', '/img/work/sau-travel-5.jpg', '/img/work/sau-travel-6.jpg'],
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
  color: string;
};

export const caseStudies: CaseStudy[] = [
  {
    no: '01',
    title: 'Fojo',
    color: 'var(--butter)',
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
    color: 'var(--sky)',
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
    color: 'var(--peach)',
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
    color: 'var(--mint)',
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
