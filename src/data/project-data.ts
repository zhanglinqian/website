import type { Project } from "./types.ts";

/**
 * Project categories data
 * */
export const categories = [
  { id: "all", name: "All Projects", icon: "Grid3X3" },
  { id: "web-dev", name: "Web Dev", icon: "Globe" },
  { id: "data-science", name: "Data Science", icon: "BarChart3" },
  { id: "devops", name: "DevOps", icon: "Cloud" },
  { id: "mobile", name: "Mobile", icon: "Smartphone" },
  { id: "ai-ml", name: "AI/ML", icon: "Brain" },
];

/**
 * Project difficulties data
 * */
export const difficulties = [
  { id: "all", name: "All Levels" },
  { id: "beginner", name: "Beginner Friendly" },
  { id: "intermediate", name: "Intermediate" },
  { id: "advanced", name: "Advanced" },
];

/**
 * Project languages data
 * */
export const languages = [
  "TypeScript",
  "Python",
  "Rust",
  "Go",
  "C++",
  "JavaScript",
  "Java",
];

/**
 * Point of entry to add projects
 * */
export const projects: Project[] = [
  {
    id: "website",
    name: "BOSF Website",
    description: "The website for the BergenCC OpenSource Foundation.",
    longDescription:
      "The website for the BergenCC OpenSource Foundation built using Typescript, React, Vite, Bun, Tailwindcss and Shadcn. A great place to make your first commit by adding your information to the contibutors data file.",
    category: "web-dev",
    difficulty: "beginner",
    languages: ["TypeScript", "JavaScript", "HTML", "CSS"],
    stars: 0,
    forks: 0,
    openIssues: 0,
    pullRequests: 0,
    status: "active",
    license: "",
    repoUrl: "https://github.com/bergencc/website",
    docsUrl: "https://github.com/bergencc/website",
    maintainers: ["ghost", "abrahantv"],
    contributors: ["ghost", "abrahantv"],
    lastUpdated: "",
    features: [],
    gettingStarted: [],
  },
  {
    id: "ocap",
    name: "OCAP Project",
    description:
      "Campus-based zombie apocalypse game for students to collaborate across roles",
    longDescription:
      "OCAP is a student-led, open framework for creating campus-based zombie apocalypse games that any college can adapt. The goal is to make it simple for students to collaborate across roles (writers, artists, audio, developers, organizers) and quickly draft a playable, campus-specific edition.",
    category: "web-dev",
    difficulty: "beginner",
    languages: ["TypeScript", "JavaScript", "HTML", "CSS"],
    stars: 0,
    forks: 0,
    openIssues: 0,
    pullRequests: 0,
    status: "active",
    license: "",
    repoUrl: "https://github.com/bergencc/ocap",
    docsUrl: "https://github.com/bergencc/ocap",
    maintainers: ["ghost"],
    contributors: ["ghost"],
    lastUpdated: "",
    features: [],
    gettingStarted: [],
  },
];
