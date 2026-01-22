import type {Project} from "./types.ts";

/**
 * Point of entry to add projects
 * */
export const projects: Project[] = [
    {
        id: "website",
        name: "BOSF Website",
        description: "The website for the BergenCC OpenSource Foundation.",
        longDescription: "The website for the BergenCC OpenSource Foundation built using Typescript, React, Vite, Bun, Tailwindcss and Shadcn. A great place to make your first commit by adding your information to the contibutors data file.",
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
        maintainers: ["Samuel Brown"],
        contributors: ["Samuel Brown"],
        lastUpdated: "",
        features: [],
        gettingStarted: []
    },
]