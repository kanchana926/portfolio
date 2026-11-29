export const site = {
  name: "Kanchana Witharana",
  title: "Kanchana Witharana — Business Information Systems",
  description:
    "Kanchana Witharana — Business Information Systems undergraduate. Business analysis, UI/UX design, ERP consulting and ICT-driven systems.",
  location: "Colombo, Sri Lanka",
  url: "https://kanchanawitharana.vercel.app",
};

export const nav = [
  { label: "About", target: "about" },
  { label: "Education", target: "education" },
  { label: "Certificates", target: "certificates" },
  { label: "Skills", target: "skills" },
  { label: "Projects", target: "projects" },
  { label: "Leadership", target: "leadership" },
  { label: "Soft Skills", target: "soft-skills" },
  { label: "Contact", target: "contact" },
] as const;

export const resume = {
  href: "/resume/Kanchana-Sandeepa-Resume.pdf",
  fileName: "Kanchana-Sandeepa-Resume.pdf",
};

export const hero = {
  eyebrow: "External Entity — Source",
  firstName: "Kanchana",
  lastName: "Witharana",
  lead: "I turn business processes into working systems — gathering requirements, designing the interface, and building the logic that connects them. Currently studying Business Information Systems in Colombo, Sri Lanka.",
  ctas: {
    primary: { label: "View Projects →", target: "projects" },
    secondary: { label: "Contact Me", target: "contact" },
  },
  stats: [
    { value: "5", label: "MAJOR PROJECTS" },
    { value: "8", label: "CERTIFICATIONS" },
    { value: "2028", label: "EXPECTED GRADUATION" },
  ],
};

export const roles = [
  "Business Information Systems Undergraduate",
  "Aspiring Business Analyst",
  "UI/UX Designer",
  "Python & C# Developer",
  "ERP consultant",
];

export const tickerItems = [
  "Business Analysis",
  "Power BI",
  "Jira",
  "Microsoft Access",
  "Python",
  "C#",
  "SQL",
  "Figma",
  "UI/UX Design",
  "Agile",
  "System Design",
  "SAP S/4HANA",
];

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/kanchana-witharana-68103636b",
  email: "kanchanasandeepawitharana@gmail.com",
  github: "https://github.com/kanchana926",
  phone: "0761520891",
  phoneDisplay: "076-1520891",
};

export const about = {
  flowTag: "Process 01 — About",
  heading: "Where business meets ICT",
  photo: {
    src: "/images/portrait.jpg",
    alt: "Portrait of Kanchana Sandeepa",
    tag: "KANCHANA · COLOMBO",
  },
  stats: [
    { value: "5", label: "Major Projects" },
    { value: "8", label: "Certifications" },
    { value: "2028", label: "Grad Year" },
  ],
  paragraphs: [
    "I'm a Business Information Systems undergraduate skilled in analyzing business processes, gathering requirements, and delivering ICT-driven solutions. My academic work spans SAP S/4HANA, Power BI dashboards, Microsoft Access systems, and Python applications built to optimize real workflows.",
    "My four-year honors degree pairs management thinking with hands-on ICT. On the technical and operational side, my background covers business analysis, ERP consulting, system development, and project management. On the creative side, I specialize in UI/UX design, user research, wireframing, and prototyping. I am currently looking for an internship where I can apply this mix of analytical, technical, and problem-solving skills in a real-world business environment.",
    "Outside coursework, I design graphics for my department's Student Association and work as a videographer and editor for Dhamsathara TV in Rathnapura — two crafts that keep my eye for interfaces sharp.",
  ],
  quickFacts: [
    { label: "Location", value: "Colombo, Sri Lanka" },
    { label: "Degree", value: "BSc (Hons) Business Information Systems" },
    { label: "University", value: "University of Sri Jayewardenepura" },
    { label: "Grad", value: "Expected 2028" },
    { label: "Focus", value: "Business Analysis · UI/UX Engineer · ERP Consultant" },
    { label: "Role", value: "Executive Board Member, Dept. of IT" },
  ],
  howIWork: [
    { step: "01 · INPUT", value: "Business Requirement" },
    { step: "02 · PROCESS", value: "Analysis + UI/UX Design" },
    { step: "03 · BUILD", value: "Python · C# · SQL" },
    { step: "04 · OUTPUT", value: "Working System", accent: true },
  ],
};

export const education = {
  flowTag: "Data Store — Records",
  heading: "Education & Certifications",
  lead: "Formal study and self-directed learning, stored and referenced throughout every project.",
  timeline: [
    {
      period: "2023 — 2027",
      title: "BSc (Hons) Business Information Systems",
      place: "University of Sri Jayewardenepura, Colombo",
      details: [
        "Four-year honors degree combining management and ICT",
        "Business analysis, system development, and project management",
        "UI/UX design — user research, wireframing, prototyping, and interface design",
      ],
    }, // <-- Added this closing brace & comma
    {
      period: "2023 (January)",
      title: "G.C.E. Advanced Level (A/L) — Commerce Stream",
      place: "Sivali Central College, Rathnapura",
      details: [
        "Achieved 3 'A' Passes With 1.9442 Z-Score",
        "District Rank: 47 (Rathnapura District)",
      ],
    },
  ],
};

export const certificates = [
  { title: " User Experience Design Fundamentals", issuer: "IBM Skillbuild", year: "2026" },
  {title: "Introduction to Figma", issuer: "Simplilearn SkillUp", year: "2026"},
  {title: "Introduction to Graphic Design; Basics of UI/UX", issuer: "Simplilearn SkillUp", year: "2026"},
  { title: "Agile Explorer", issuer: "IBM Skillbuild", year: "2026" },
  { title: "Project Management Fundamentals", issuer: "IBM Skillbuild", year: "2026" },
  { title: "Data Analytics Essentials", issuer: "Cisco Networking Academy", year: "2026" },
  { title: "Cybersecurity Fundamentals", issuer: "APNIC Academy", year: "2026" },
  { title: "Internet of Things", issuer: "Cisco Networking Academy", year: "2026" },
];

export const skills = [
  {
    title: "Business Analyst Tools",
    description: "Requirements, data, and reporting.",
    tools: ["Microsoft Access", "Power BI"],
  },
  {
    title: "Programming Languages",
    description: "Building the logic layer.",
    tools: ["C#", "Python", "SQL", "HTML"],
  },
  {
    title: "UI/UX Design",
    description: "Designing around the user, not the system.",
    tools: ["Figma", "Prototyping", "User-Centered Design"],
  },
  {
    title: "Methodology & Core Competencies",
    description: "How the work gets scoped and shipped.",
    tools: ["Agile", "Jira", "Requirements Gathering", "Data Analysis", "System Design", "Problem-Solving"],
  },
    {
    title: "ERP Systems & Consulting",
    description: "Enterprise resource planning and core business operations.",
    tools: ["SAP S/4HANA", "ERP Consultant", "Business Process Integration"],
  },
];

export type Project = {
  slug: string;
  title: string;
  address?: string;
  tags: string[];
  description: string;
  stack: string[];
  github?: string;
  figma?: string;
  image: string;
  imageAlt: string;
};

export const projects: Project[] = [

  
 {
  slug: "kemago",
  title: "KemaGo — Sri Lankan Food Ordering App",
  tags: ["UI/UX Design", "Figma", "Personal Project"],
  description:
    "A customer-focused food ordering application concept designed to make ordering Sri Lankan food simple and convenient. Features restaurant discovery, food categories, detailed menus, shopping cart management, checkout, multiple payment options, and real-time order tracking.",
  stack: ["UI/UX Design", "Wireframing", "Figma Prototyping"],
  figma: "https://www.figma.com/proto/SX6KbEvDyaiOpIqtnaKtop/KemaGo-%E2%80%93Food-Odering-App?node-id=4-9&p=f&t=TSuGYl469mHdnXzH-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A9",
  image: "/projects/KemaGo.jpg",
  imageAlt: "KemaGo Sri Lankan food ordering app displayed on laptop and smartphone",
},

{
    slug: "marklens",
    title: "MarkLens — Exam Performance Improvement System",
    tags: ["UI/UX Design", "Figma", "Group Project"],
    description:
      "A student-centered exam preparation platform designed to help A/L students understand where and why they lose marks. Features question-based practice, mark breakdowns, step-by-step explanations, weakness detection, and subject-wise performance tracking.",
    stack: ["User Research", "Design Thinking", "Figma Prototyping"],
    figma: "https://www.figma.com/proto/9XfmrBFRLxVZYSr1DVfLuJ/MarkLens?node-id=11-2&p=f&t=1fctqgJkx4XFWf7q-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=11%3A2",
    image: "/projects/Marklens.jpg",
    imageAlt: "MarkLens exam performance dashboard displayed on laptop and smartphone",
  },
  {
    slug: "eternal-bliss-planners",
    title: "Eternal Bliss Planners",
    tags: ["UI/UX", "HTML/CSS","Group Project"],
    description:
      "An interactive wedding planning platform built around elegant, user-centered design. Couples and vendors manage events, bookings, and coordination in one place — designed for a smooth, personalized planning experience from first idea to the big day.",
    stack: ["Figma", "Wireframing", "Prototyping"],
    github: "https://github.com/Department-of-IT-FMSC-USJ/group-project-group-3.git",
    image: "/projects/eternal-bliss-planners.jpg",
    imageAlt: "Eternal Bliss Planners wedding platform shown on laptop and phone",
  },
  {
    slug: "ridepulse",
    title: "RidePulse — AI-Powered Public Transport System",
    tags: ["AI / ML","Jira", "Group Project"],
    description:
      "A data-driven transport platform tackling revenue leakage and overcrowding. Real-time GPS tracking and digital ticketing feed LSTM-based models that forecast passenger demand — giving transit operators predictive, transparent decision-making instead of guesswork.",
    stack: ["Real-time GPS", "LSTM Forecasting", "Digital Ticketing"],
    github: "https://github.com/dilutha/RidePulse",
    image: "/projects/ridepulse.jpg",
    imageAlt: "RidePulse smart public transport dashboard shown on laptop and phone",
  },
  {
    slug: "fur-baby-records",
    title: "Fur Baby Records",
    tags: ["Python", "Individual Project"],
    description:
      "A management system integrating ICT into everyday pet-care operations. Built in Python to streamline record-keeping and day-to-day workflows for a small pet-care business.",
    stack: ["Python"],
    github: "https://github.com/kanchana926/pythonproject.git",
    image: "/projects/fur-baby-records.jpg",
    imageAlt: "Fur Baby Records pet care management app shown on laptop and phone",
  },
];

export const leadership = [
  {
    icon: "MEDIA",
    title: "Head of Media Crew",
    description:
      "Leading media coverage and visual production for the Student Association, Department of Information Technology.",
  },
  {
    icon: "LEADERSHIP",
    title: "Co-Chairperson — Sparsha",
    description:
      "Co-chairing and coordinating Sparsha, the Department Talent Show.",
  },
  {
    icon: "DESIGN",
    title: "Head of Media Crew — DHack",
    description:
      "Leading media and visual coverage for DHack: The Ultimate Designathon Challenge (UI/UX Competition).",
  },
  {
    icon: "DESIGN",
    title: "Graphic Designer",
    description:
      "Creative and detail-oriented design work for the Student Association, Department of Information Technology.",
  },
  {
    icon: "MEDIA",
    title: "Videographer & Video Editor",
    description:
      "Producing and editing visual content for Dhamsathara TV, Rathnapura Branch.",
  },
  {
    icon: "LEADERSHIP",
    title: "Executive Board Member",
    description:
      "Serving on the Executive Board, Department of Information Technology.",
  },
];

export const softSkills = [
  {
    icon: "LEADERSHIP",
    title: "Leadership & Team Management",
    description: "Leading media teams and coordinating team activities.",
  },
  {
    icon: "DESIGN",
    title: "Creativity & Innovation",
    description: "Developing creative ideas for graphic design, UI/UX, and visual content.",
  },
  {
    icon: "COMMUNICATION",
    title: "Communication & Collaboration",
    description: "Working effectively with team members and coordinating with different stakeholders.",
  },
  {
    icon: "ANALYSIS",
    title: "Problem-Solving",
    description: "Identifying challenges and developing practical solutions through academic and design projects.",
  },
  {
    icon: "EXECUTION",
    title: "Time Management",
    description: "Managing academic responsibilities, projects, and extracurricular activities.",
  },
  {
    icon: "COORDINATION",
    title: "Event Coordination",
    description: "Supporting and coordinating departmental events and competitions.",
  },
  {
    icon: "PRECISION",
    title: "Attention to Detail",
    description:
      "Ensuring accuracy, consistency, and high quality across system requirements, UI/UX prototypes, and visual deliverables.",
  },
  {
    icon: "AGILITY",
    title: "Adaptability",
    description: "Adjusting to different responsibilities, project requirements, and team environments.",
  },
  {
    icon: "ANALYSIS",
    title: "Critical Thinking",
    description: "Analyzing user needs and evaluating design solutions.",
  },
  {
    icon: "LEADERSHIP",
    title: "Decision Making",
    description: "Making effective decisions when handling team responsibilities and project activities.",
  },
];

export const contact = {
  flowTag: "Data Flow — Output",
  heading: "Let's build something.",
  lead: "Open to internships and collaborative projects where business analysis and ICT meet. Reach out any time.",
  links: [
    { key: "EMAIL", value: socialLinks.email, href: `mailto:${socialLinks.email}` },
    { key: "PHONE", value: socialLinks.phoneDisplay, href: `tel:${socialLinks.phone}` },
    { key: "LINKEDIN", value: "/in/kanchana-witharana", href: socialLinks.linkedin },
    { key: "GITHUB", value: "@kanchana926", href: socialLinks.github },
  ],
};

export const resumeCta = {
  heading: "Want the paper trail too?",
  lead: "Everything on this page, in one PDF.",
};

export const footer = {
  name: "KANCHANA WITHARANA",
  location: "COLOMBO, SRI LANKA",
};
