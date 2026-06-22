export const personalInfo = {
  name: "Julia Ndawi",
  title: "AI & Data Engineering",
  tagline: "Building intelligent, self-monitoring systems",
  location: "Harare, Zimbabwe",
  email: "juliachafandawi@gmail.com",
  phone: "+263 788 706 504",
  whatsapp: "263788706504",
  github: "https://github.com/Juliapeladixon",
  linkedin: "https://www.linkedin.com/in/juliandawi/",
  profileImage: "/images/profile.png",
  profileHeroImage: "/images/profile-hero.png",
  resumeUrl: "",
};

export const about = {
  summary:
    "Final-year BSc Artificial Intelligence & Machine Learning student with hands-on industry experience as an AI/Data Engineering intern at Econet Wireless Zimbabwe. Comfortable across the modern data stack — from big-data platforms and ETL pipelines to LLM-assisted automation — and across full-stack development. Passionate about building intelligent, self-monitoring systems.",
};

export const education = {
  institution: "University of Zimbabwe",
  period: "2023 — 2027",
  degree: "BSc (Honours) in Artificial Intelligence and Machine Learning",
  standing: "Second Upper",
  coursework: [
    "Programming Fundamentals",
    "Machine Learning",
    "Artificial Intelligence & Expert Systems",
    "Web & Mobile Development",
    "Data Communications & Networking",
    "Database Design & Development",
    "Calculus",
    "Statistics",
  ],
};

export const experience = [
  {
    id: "econet",
    role: "AI / Data Engineering Intern",
    company: "Econet Wireless Zimbabwe",
    division: "Technology Division — Big Data & AI Section",
    period: "Aug 2025 — Jul 2026",
    highlights: [
      "Designed and built a Data Engineering AI/Ops Portal — a monitoring system that visualizes the health and status of Hive tables and data pipelines in the company data lake on Cloudera Data Platform (CDP).",
      "Integrated Large Language Models (LLMs) to automatically read and interpret pipeline logs, driving a self-healing operations workflow with diagnoses and remediation steps.",
      "Worked hands-on with Cloudera / Hadoop ecosystem (HDFS, Hive, Impala, NiFi, Kafka, Spark, Sqoop) and built services with Spring Boot, FastAPI, and React.",
      "Deployed via Docker and GitLab CI/CD across Big Data, AI, and Software Development rotations.",
    ],
    tech: ["CDP", "Hive", "Kafka", "Spark", "Spring Boot", "FastAPI", "React", "Docker"],
  },
];

export const projects = [
  {
    id: "aiops-portal",
    title: "Data Engineering AI/Ops Portal",
    description:
      "Production monitoring portal for Hive tables and data pipelines on Cloudera Data Platform, with LLM-powered log interpretation and self-healing operations.",
    tags: ["React", "FastAPI", "LLMs", "Hive", "Docker"],
    featured: true,
    gradient: "from-violet-500/20 to-cyan-500/20",
  },
  {
    id: "blood-donation",
    title: "Blood Donation System",
    description:
      "Full-stack group project built with Django to manage blood donation workflows and donor coordination.",
    tags: ["Django", "Python", "PostgreSQL"],
    featured: true,
    gradient: "from-rose-500/20 to-orange-500/20",
  },
  {
    id: "django-girls",
    title: "Django Girls Zimbabwe",
    description:
      "Community web development training platform and curriculum materials for aspiring developers across Zimbabwe.",
    tags: ["Django", "Python", "Community"],
    featured: false,
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
];

export const skillCategories = [
  {
    name: "Languages & Frameworks",
    skills: ["Python", "Java", "JavaScript", "React", "React Native", "Angular", "Flutter", "PHP", "Laravel"],
  },
  {
    name: "Data & AI",
    skills: [
      "Cloudera Data Platform",
      "Hive",
      "HDFS",
      "Apache NiFi",
      "Kafka",
      "Spark",
      "ETL Pipelines",
      "LLM Integration",
      "Machine Learning",
    ],
  },
  {
    name: "Tools & Practices",
    skills: ["Docker", "GitLab CI/CD", "Spring Boot", "FastAPI", "Scrum/Agile", "Impala", "Sqoop"],
  },
];

export const certifications = [
  { name: "CS50's Introduction to Artificial Intelligence", issuer: "Harvard University", year: "2024" },
  { name: "Scrum Fundamentals for Software Engineering", issuer: "Scrum.org", year: "2024" },
  { name: "ICDL (International Computer Driving Licence)", issuer: "ICDL", year: "2023" },
  { name: "Introduction to Data Engineering", issuer: "IBM / Coursera", year: "" },
  { name: "Introduction to Artificial Intelligence", issuer: "IBM / Coursera", year: "" },
  { name: "Python for Data Science, AI & Development", issuer: "IBM / Coursera", year: "" },
  { name: "ETL and Data Pipelines with Shell, Airflow and Kafka", issuer: "IBM / Coursera", year: "" },
];

export const leadership = [
  {
    role: "Web Developer / Trainer",
    org: "Django Girls Community (Zimbabwe)",
    period: "Oct 2023 — Present",
    description: "Trainer for web development using the Django framework.",
  },
  {
    role: "Lead Programmer",
    org: "Zimbabwe Python Programmers",
    period: "Mar 2024 — Present",
    description:
      "Prepared budgets and financial statements. Raised and managed over USD 1,200 for a club of 150+ students.",
  },
  {
    role: "Faculty Representative",
    org: "University of Zimbabwe",
    period: "Dec 2023 — Dec 2025",
    description:
      "Advocated for computer upgrades in the CS department. Led an 8-member innovation team.",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
