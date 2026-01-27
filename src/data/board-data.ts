import type { BoardMember } from "./types.ts";

/**
 * Point of entry to add and remove board members
 * */
export const boardMembers: BoardMember[] = [
  {
    id: "ghost",
    name: "Samuel Brown",
    role: "Founder",
    nickname: "ghost",
    department: "Information Technology",
    year: "Present",
    bio: "Advocating for a better world, while preparing to leave it.",
    githubUsername: "snabxo",
    specialties: ["System Design"],
    joinedDate: "2025-11-16",
  },
  {
    id: "abrahantv",
    name: "Abrahan Tolentino",
    role: "Developer",
    nickname: "abrahantv",
    department: "Web Development",
    year: "Present",
    bio: "Developing technical solutions to real-world problems.",
    githubUsername: "AbrahanTV",
    specialties: ["Web Dev"],
    joinedDate: "2025-01-15",
  },
];
