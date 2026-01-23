import type {Event} from "./types.ts";

/**
 * Event types data
 * */
export const eventTypes = [
    { id: 'all', name: 'All Events' },
    { id: 'hackathon', name: 'Hackathons' },
    { id: 'workshop', name: 'Workshops' },
    { id: 'meetup', name: 'Meetups' },
    { id: 'talk', name: 'Tech Talks' },
    { id: 'conference', name: 'Conferences' }
];

/**
 * Point of entry to add and remove events
 * */
export const events: Event[] = []