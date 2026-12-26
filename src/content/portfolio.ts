/**
 * All of the portfolio's wording lives in this file.
 * Anything set to `null` or left as an empty list is simply not shown on the
 * site, so nothing unverified is published.
 */

export const profile = {
  name: "Harshitha B.",
  /** The name without its final full stop, for places that draw the dot in colour. */
  nameStem: "Harshitha B",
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
  /** Where the project sits in the She Builds programme, e.g. "Milestone 1". */
  stage: string;
  title: string;
  description: string;
  /** Technologies used. An empty list shows no tags. */
  tags: string[];
  /** Project-specific links only, never the profile links. `null` shows no button. */
  githubUrl: string | null;
  liveUrl: string | null;
};

export const projects: Project[] = [
  {
    stage: "Milestone 1",
    title: "Income & Expense Tracker",
    description: "A web app for recording income and expenses and keeping track of spending.",
    tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    githubUrl: "https://github.com/harshithadhanalakshmi28-png/Milestone-Projects/tree/main/Milestone-Project-1",
    liveUrl: null,
  },
  {
    stage: "Milestone 2",
    title: "ShopEase E-commerce Store",
    description: "An online store for browsing products and shopping on the web.",
    tags: ["React.js", "JavaScript", "CSS", "Fake Store API"],
    githubUrl: "https://github.com/harshithadhanalakshmi28-png/Milestone-Projects/tree/main/Milestone-Project-2",
    liveUrl: null,
  },
  {
    stage: "Milestone 3",
    title: "Task Management System",
    description: "A task management app for organising tasks and keeping track of them.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/harshithadhanalakshmi28-png/Milestone-Projects/tree/main/Milestone-Project-3",
    liveUrl: null,
  },
  {
    stage: "Capstone",
    title: "Smart Study Planner",
    description: "A study planner for organising study time, built as my capstone project.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Authentication"],
    githubUrl: "https://github.com/harshithadhanalakshmi28-png/Capstone-Project-Part-1",
    liveUrl: null,
  },
];

export const certificationsNote =
  "Currently building my skills through academic learning, training and practical projects.";

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
] as const;
