// Central content source for the portfolio.
// Edit this file to update the site — everything else reads from here.

export const profile = {
  name: "Xuan Nhan Pham",
  handle: "nhan4013",
  role: "Full-Stack Software Engineer",
  location: "Ho Chi Minh City, Vietnam",
  tagline: "Building robust APIs, microservices & scalable cloud systems.",
  status: "// FOCUSING",
  resumeUrl: "/resume.pdf",
  email: "xnhan0205@gmail.com",
  bio: [
    "I'm a full-stack developer with 3+ years of experience focused on building robust APIs and microservices.",
    "Skilled in Python, Java, and React, I specialize in designing scalable server-side applications and efficient database solutions.",
    "I hold the AWS Solutions Architect Associate certification, and recently contributed to an SAP ERP integration project for a manufacturing company — enhancing data processing pipelines and reporting capabilities.",
  ],
} as const;

export const socials = [
  { label: "GitHub", handle: "nhan4013", url: "https://github.com/nhan4013", cmd: "github" },
  { label: "LinkedIn", handle: "xnhan0205", url: "https://www.linkedin.com/in/xnhan0205/", cmd: "linkedin" },
  { label: "Email", handle: "xnhan0205@gmail.com", url: "mailto:xnhan0205@gmail.com", cmd: "mail" },
] as const;

export type SkillGroup = {
  category: string;
  items: { name: string; level: number }[]; // level 0-100
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      { name: "Python", level: 92 },
      { name: "Java", level: 85 },
      { name: "TypeScript", level: 82 },
      { name: "JavaScript", level: 88 },
      { name: "C#", level: 62 },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React", level: 88 },
      { name: "Next.js", level: 80 },
      { name: "GraphQL", level: 72 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Django", level: 86 },
      { name: "Spring Boot", level: 78 },
      { name: "Redis", level: 70 },
      { name: "Nginx", level: 68 },
    ],
  },
  {
    category: "Data & Cloud",
    items: [
      { name: "PostgreSQL", level: 84 },
      { name: "MySQL", level: 82 },
      { name: "AWS", level: 80 },
      { name: "Docker", level: 82 },
      { name: "Linux", level: 85 },
      { name: "scikit-learn", level: 60 },
    ],
  },
];

export type Project = {
  name: string;
  slug: string;
  description: string;
  stack: string[];
  repo?: string;
  demo?: string;
  highlight?: boolean;
};

export const projects: Project[] = [
  {
    name: "ecommerce-springboot",
    slug: "ecommerce-springboot",
    description:
      "A full-featured e-commerce backend built on Spring Boot, covering catalog, cart, orders and payment flows with a clean layered architecture.",
    stack: ["Java", "Spring Boot", "MySQL", "REST"],
    repo: "https://github.com/nhan4013/ecommerce-springboot",
    highlight: true,
  },
  {
    name: "SaaSNoteApp",
    slug: "saas-note-app",
    description:
      "A multi-tenant SaaS note-taking application with authentication, subscription tiers and a responsive TypeScript frontend.",
    stack: ["TypeScript", "React", "Node.js"],
    repo: "https://github.com/nhan4013/SaaSNoteApp",
    highlight: true,
  },
  {
    name: "React-Project",
    slug: "react-project",
    description:
      "A component-driven React application demonstrating modern hooks, state management and reusable UI patterns.",
    stack: ["JavaScript", "React"],
    repo: "https://github.com/nhan4013/React-Project",
  },
  {
    name: "SAP ERP Integration",
    slug: "sap-erp-integration",
    description:
      "Enterprise integration work for a manufacturing firm — connecting SAP ERP modules, building data pipelines and automating reporting.",
    stack: ["Python", "ETL", "SAP", "PostgreSQL"],
    highlight: true,
  },
];

export type Post = {
  title: string;
  slug: string;
  date: string;
  readingTime: string;
  excerpt: string;
  tags: string[];
};

export const posts: Post[] = [
  {
    title: "Designing Microservices That Don't Fight Each Other",
    slug: "designing-microservices",
    date: "2026-05-18",
    readingTime: "6 min",
    excerpt:
      "Lessons from splitting a monolith into services: contracts first, own your data, and make failure boring.",
    tags: ["architecture", "microservices", "java"],
  },
  {
    title: "From EC2 to Well-Architected: Notes on Passing AWS SAA",
    slug: "aws-saa-notes",
    date: "2026-03-02",
    readingTime: "8 min",
    excerpt:
      "How I studied for the AWS Solutions Architect Associate and what actually stuck once I started building.",
    tags: ["aws", "cloud", "certification"],
  },
  {
    title: "Taming an SAP ERP Data Pipeline with Python",
    slug: "sap-erp-pipeline",
    date: "2026-01-14",
    readingTime: "7 min",
    excerpt:
      "Extracting, reshaping and validating ERP data without losing your mind — a practical field report.",
    tags: ["python", "etl", "data"],
  },
];

export const experience = [
  {
    role: "Full-Stack Software Engineer",
    company: "Manufacturing / ERP Integration",
    period: "2023 — Present",
    points: [
      "Integrated SAP ERP modules and built data-processing pipelines.",
      "Enhanced reporting capabilities across the business.",
    ],
  },
  {
    role: "Backend Developer",
    company: "API & Microservices",
    period: "2022 — 2023",
    points: [
      "Designed scalable RESTful APIs and microservices.",
      "Owned database design across PostgreSQL and MySQL.",
    ],
  },
];
