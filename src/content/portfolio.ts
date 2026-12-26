/**
 * All of the portfolio's wording lives in this file.
 * Anything set to `null` or left as an empty list shows as a clearly marked
 * "to be added" placeholder on the site, so nothing unverified is published.
 */

export const profile = {
  name: "Harshitha",
  roles: ["Cybersecurity Student", "Aspiring Digital Forensics Analyst", "Full Stack Developer"],
  intro:
    "I am a passionate Cybersecurity student interested in Digital Forensics, web development and building practical technology solutions. I enjoy learning new technologies and developing projects that solve real-world problems.",
  githubUrl: "https://github.com/harshithadhanalakshmi28-png",
  linkedinUrl: "https://www.linkedin.com/in/harshitha-b-a00998423/",
} as const;

export const education = {
  degree: "B.E. Computer Science and Engineering",
  specialisation: "Cyber Security",
  department: "Computer Science and Engineering (Cyber Security)",
  college: "Prathyusha Engineering College",
  batch: "2024–2028",
} as const;

export const interests = [
  {
    title: "Cybersecurity",
    text: "The field I am studying, and the one I want to build my career in.",
  },
  {
    title: "Digital Forensics",
    text: "The area I am working towards as an aspiring analyst.",
  },
  {
    title: "Full Stack Development",
    text: "Building practical web projects that solve real-world problems.",
  },
] as const;

export const skillGroups = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Backend", items: ["Node.js", "Express.js"] },
  { title: "Database", items: ["MongoDB"] },
  { title: "Version Control", items: ["Git", "GitHub"] },
  { title: "Security", items: ["Cybersecurity concepts"] },
] as const;

export type Project = {
  title: string;
  /** One or two sentences. `null` shows a "description to be added" note. */
  description: string | null;
  /** Technologies used. An empty list shows a "to be added" tag. */
  tags: string[];
  githubUrl: string | null;
  liveUrl: string | null;
};

export const projects: Project[] = [
  {
    title: "Income and Expense Tracker",
    description: null,
    tags: [],
    githubUrl: null,
    liveUrl: null,
  },
  {
    title: "ShopEase E-commerce Website",
    description: null,
    tags: [],
    githubUrl: null,
    liveUrl: null,
  },
  {
    title: "Task Manager",
    description: null,
    tags: [],
    githubUrl: null,
    liveUrl: null,
  },
  {
    title: "Smart Study Planner",
    description: null,
    tags: [],
    githubUrl: null,
    liveUrl: null,
  },
  {
    title: "Women Support and Awareness Portal",
    description: null,
    tags: [],
    githubUrl: null,
    liveUrl: null,
  },
  {
    title: "She Builds Classroom Activities",
    description:
      "Other classroom activities and assignments completed during the She Builds programme.",
    tags: [],
    githubUrl: null,
    liveUrl: null,
  },
];

export type Certificate = {
  title: string;
  issuer: string | null;
  date: string | null;
  credentialUrl: string | null;
  /** Marks an empty slot kept for a certificate that has not been added yet. */
  placeholder?: boolean;
};

export const certificates: Certificate[] = [
  {
    title: "She Builds Full Stack Development Training and Interview Readiness Programme",
    issuer: null,
    date: null,
    credentialUrl: null,
  },
  {
    title: "Another certificate",
    issuer: null,
    date: null,
    credentialUrl: null,
    placeholder: true,
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
] as const;
