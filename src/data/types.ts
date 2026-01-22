/**
 * Data model types for site content.
 *
 * Conventions:
 * - `id` values are unique within their collection and stable over time.
 * - Dates are strings; recommended format is `YYYY-MM-DD`.
 * - Times are strings; recommended format is `HH:mm` (24-hour).
 * - Count fields are non-negative integers.
 */
export interface BoardMember {
    /**
     * Unique identifier for the board member.
     * */
    id: string;
    /**
     * Full name.
     * */
    name: string;
    /**
     * Board role title (e.g., President, Maintainer).
     * */
    role: string;
    /**
     * Display nickname or handle.
     * */
    nickname: string;
    /**
     * Department, major, or organization unit.
     * */
    department: string;
    /**
     * Academic year or cohort label.
     * */
    year: string;
    /**
     * Short biography.
     * */
    bio: string;
    /**
     * GitHub handle without the `@`.
     * */
    githubUsername: string;
    /**
     * Areas of focus or tags (e.g., `frontend`, `community`).
     * */
    specialties: string[];
    /**
     * Date joined (recommended `YYYY-MM-DD`).
     * */
    joinedDate: string;
}

/**
 * Contributor profile with activity summary.
 */
export interface Contributor {
    /**
     * Unique identifier for the contributor.
     * */
    id: string;
    /**
     * Full name.
     * */
    name: string;
    /**
     * Display nickname or handle.
     * */
    nickname: string;
    /**
     * Role or title (e.g., Contributor, Mentor).
     * */
    role: string;
    /**
     * Department, major, or organization unit.
     * */
    department: string;
    /**
     * Academic year or cohort label.
     * */
    year: string;
    /**
     * Short biography.
     * */
    bio: string;
    /**
     * GitHub handle without the `@`.
     * */
    githubUsername: string;
    /**
     * Total count of contributions.
     * */
    contributions: number;
    /**
     * Related projects; prefer stable project names.
     * */
    projectsContributed: string[];
    /**
     * Skills or tags (e.g., `react`, `devops`).
     * */
    skills: string[];
    /**
     * Date joined (recommended `YYYY-MM-DD`).
     * */
    joinedDate: string;
    /**
     * Current contributor status.
     * */
    status: 'active' | 'alumni' | 'mentor';
}

/**
 * Scheduled event details.
 */
export interface Event {
    /**
     * Unique identifier for the event.
     * */
    id: string;
    /**
     * Event title.
     * */
    title: string;
    /**
     * Event type.
     * */
    type: 'hackathon' | 'workshop' | 'meetup' | 'talk' | 'conference';
    /**
     * Short summary.
     * */
    description: string;
    /**
     * Full description.
     * */
    longDescription: string;
    /**
     * Event date (recommended `YYYY-MM-DD`).
     * */
    date: string;
    /**
     * Start time (recommended `HH:mm`).
     * */
    time: string;
    /**
     * Duration (use a consistent format, e.g., `2h`, `90m`).
     * */
    duration: string;
    /**
     * Physical location or virtual platform label.
     * */
    location: string;
    /**
     * Whether the event is virtual.
     * */
    isVirtual: boolean;
    /**
     * Registration URL (absolute URL).
     * */
    registrationUrl?: string;
    /**
     * Maximum attendee capacity.
     * */
    capacity?: number;
    /**
     * Current registered count.
     * */
    registered?: number;
    /**
     * Speaker names.
     * */
    speakers?: string[];
    /**
     * Topic tags.
     * */
    topics: string[];
    /**
     * Prerequisites or items to bring.
     * */
    requirements?: string[];
    /**
     * Event status.
     * */
    status: 'upcoming' | 'ongoing' | 'past';
}

/**
 * Project details with repository metadata and onboarding info.
 */
export interface Project {
    /**
     * Unique identifier for the project.
     * */
    id: string;
    /**
     * Project name.
     * */
    name: string;
    /**
     * Short summary.
     * */
    description: string;
    /**
     * Full description.
     * */
    longDescription: string;
    /**
     * Project category.
     * */
    category: 'web-dev' | 'data-science' | 'devops' | 'mobile' | 'ai-ml';
    /**
     * Suggested difficulty level.
     * */
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    /**
     * Primary languages or technologies.
     * */
    languages: string[];
    /**
     * GitHub stars count.
     * */
    stars: number;
    /**
     * GitHub forks count.
     * */
    forks: number;
    /**
     * Open issues count.
     * */
    openIssues: number;
    /**
     * Open pull requests count.
     * */
    pullRequests: number;
    /**
     * Project status.
     * */
    status: 'active' | 'help-wanted' | 'new' | 'updated';
    /**
     * License name; prefer SPDX identifiers (e.g., `MIT`).
     * */
    license: string;
    /**
     * Repository URL (absolute URL).
     * */
    repoUrl: string;
    /**
     * Documentation URL (absolute URL).
     * */
    docsUrl?: string;
    /**
     * Maintainer names.
     * */
    maintainers: string[];
    /**
     * Contributor names.
     * */
    contributors: string[];
    /**
     * Last update date (recommended `YYYY-MM-DD`).
     * */
    lastUpdated: string;
    /**
     * Key features.
     * */
    features: string[];
    /**
     * Onboarding steps or commands.
     * */
    gettingStarted: string[];
}
