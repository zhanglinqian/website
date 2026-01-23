import type {Contributor} from "./types.ts";

/**
 * Point of entry to add contributors
 * */
export const contributors: Contributor[] = [
    {
        id: "ghost",
        name: "Samuel Brown",
        nickname: "ghost",
        role: "Founder",
        department: "Information Technology",
        year: "2025-",
        bio: "Advocating for a better world, while preparing to leave it.",
        githubUsername: "snabxo",
        contributions: 0,
        projectsContributed: ["website", "moondance", "rainfyre", "yellow", "has", "glow", "friday", "bluedart", "braindrain"],
        skills: ["System Design", "Fullstack"],
        joinedDate: "2025-11-16",
        status: "active"
    },
]

/**
 * Contributor stats data
 * */
export const contributorStats = {
    totalContributors: contributors.length,
    activeContributors: contributors.filter(c => c.status === 'active').length,
    mentors: contributors.filter(c => c.status === 'mentor').length,
    alumni: contributors.filter(c => c.status === 'alumni').length,
    totalContributions: contributors.reduce((sum, c) => sum + c.contributions, 0)
};