export interface SkillGroup {
  id: string;
  name: string;
  skills: string[];
  color: string; // Tailwind accent border/badge color
}

export interface TimelineItem {
  id: string;
  title: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface CloudHighlight {
  id: string;
  title: string;
  description: string;
  iconName: string; // Name of Lucide icon to use
}

export interface QuickStat {
  label: string;
  value: string;
}

export interface EducationInfo {
  degree: string;
  university: string;
  honors: string;
  coursework: string[];
}

export interface ContactDetails {
  email: string;
  phone: string;
  github: string;
  githubUrl: string;
  location: string;
}

export const QUICK_STATS: QuickStat[] = [
  { label: "Years Experience", value: "3+" },
  { label: "Completed Projects", value: "15+" },
  { label: "Tech Stack Count", value: "20+" }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "cloud-infra",
    name: "Cloud & Infra",
    skills: ["AWS (EC2/S3/IAM)", "Firebase", "Docker", "GitHub Actions", "Neon.tech"],
    color: "from-teal-400 to-cyan-500"
  },
  {
    id: "languages",
    name: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java", "Ruby", "C#"],
    color: "from-emerald-400 to-teal-500"
  },
  {
    id: "frameworks",
    name: "Frameworks",
    skills: ["React", "Next.js", "Angular", "Node.js", "Express.js", "Ruby on Rails", "Tailwind CSS"],
    color: "from-blue-400 to-indigo-500"
  },
  {
    id: "databases",
    name: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Firestore", "Prisma ORM"],
    color: "from-violet-400 to-purple-500"
  },
  {
    id: "devops",
    name: "DevOps",
    skills: ["Docker", "GitHub Actions", "Git", "Linux", "CI/CD Pipelines"],
    color: "from-amber-400 to-orange-500"
  }
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "habitat-code",
    title: "Open Source Software Engineer",
    company: "Habitat Code",
    period: "Jan 2026 – Present",
    bullets: [
      "Collaborated with an international developer ecosystem on optimizing core open-source web systems and services.",
      "Orchestrated Docker environments for developers, reducing onboarding time and aligning dev/prod dependencies.",
      "Engineered high-performance background pipelines and streamlined CI/CD integration using GitHub Actions.",
      "Refactored data synchronization protocols to guarantee robust state persistence in serverless architecture environments."
    ]
  },
  {
    id: "aliquot-consultancy",
    title: "Fullstack Software Engineer",
    company: "Aliquot Consultancy Ltd",
    period: "Jul 2025 – Dec 2025",
    bullets: [
      "Designed and engineered scalable RESTful APIs utilizing Node.js, Express, and PostgreSQL serverless backends.",
      "Developed high-conversion business-to-client responsive SaaS interfaces with React, Next.js, and Tailwind CSS.",
      "Leveraged Prisma ORM for efficient relational database schema design, query optimization, and complex joins.",
      "Spearheaded IAM role configurations and secure cloud storage asset distribution within client enterprise networks."
    ]
  },
  {
    id: "epza",
    title: "Software Engineer Intern",
    company: "EPZA (Export Processing Zones Authority)",
    period: "Jan 2025 – Jun 2025",
    bullets: [
      "Assisted in rebuilding the enterprise portal, optimizing database indexing and frontend loading speed by 35%.",
      "Designed clean relational database schemas for tracking industrial investment metrics and enterprise operations.",
      "Contributed to code reviews, agile sprints, and automated testing suite configurations.",
      "Wrote structured API documentation, enabling seamless integrations with external banking and government interfaces."
    ]
  },
  {
    id: "prescom",
    title: "Frontend Developer",
    company: "Prescom Limited",
    period: "Jan 2024 – Dec 2024",
    bullets: [
      "Built user-friendly, responsive commercial interfaces with pixel-perfect conversion from Figma UI mockups.",
      "Integrated state management systems using React hooks, creating intuitive multi-step form and checkout flows.",
      "Implemented SEO best practices and optimized asset loading paths, raising Lighthouse performance scores past 95."
    ]
  },
  {
    id: "iod-kenya",
    title: "ICT & Customer Support Intern",
    company: "Institute of Directors Kenya",
    period: "May 2023 – Oct 2023",
    bullets: [
      "Managed corporate database systems, implementing daily secure cloud backups and automated recovery scripts.",
      "Administered networking, hardware, and desktop software, maintaining 99.9% uptime across corporate workspaces.",
      "Designed and automated digital feedback loops and customer onboarding workflows, raising response metrics."
    ]
  }
];

export const CLOUD_HIGHLIGHTS: CloudHighlight[] = [
  {
    id: "docker-containerization",
    title: "Docker Containerization",
    description: "Orchestrating microservices and standardized, reliable runtime environments.",
    iconName: "Container"
  },
  {
    id: "github-actions-cicd",
    title: "GitHub Actions CI/CD",
    description: "Automating builds, lint checks, security audits, and continuous cloud deployments.",
    iconName: "GitMerge"
  },
  {
    id: "neon-tech-postgresql",
    title: "Neon.tech PostgreSQL",
    description: "Managing serverless databases with instant branching, cloud pooling, and automatic scaling.",
    iconName: "Database"
  },
  {
    id: "rest-api-design",
    title: "REST API Design",
    description: "Crafting strongly-typed, documented, high-performance, and resilient backend endpoints.",
    iconName: "Cpu"
  },
  {
    id: "firebase-paas",
    title: "Firebase PaaS",
    description: "Rapid application hosting, real-time database syncing, and serverless background integrations.",
    iconName: "Flame"
  },
  {
    id: "aws-fundamentals",
    title: "AWS Fundamentals",
    description: "Deploying secure, highly available instances via EC2, S3 asset buckets, and granular IAM policies.",
    iconName: "Cloud"
  }
];

export const EDUCATION_INFO: EducationInfo = {
  degree: "BSc Software Development",
  university: "KCA University",
  honors: "Second Class Honors (Upper Division)",
  coursework: ["DSA", "Operating Systems", "Machine Learning", "AI", "Discrete Mathematics"]
};

export const CONTACT_DETAILS: ContactDetails = {
  email: "kimani@karaba.dev",
  phone: "+254 712 345 678",
  github: "github.com/kimani-karaba",
  githubUrl: "https://github.com",
  location: "Nairobi, Kenya"
};
