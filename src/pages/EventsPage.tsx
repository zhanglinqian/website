import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { EventCard } from '@/components/EventCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { events, eventTypes } from '@/data/event-data';
import { motion } from 'framer-motion';
import {
    Search,
    Calendar,
    Sparkles,
    Send,
    ChevronRight,
    Rocket,
    Users
} from 'lucide-react';

export function EventsPage() {
    const [selectedType, setSelectedType] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredEvents = useMemo(() => {
        return events.filter((event) => {
            const matchesType = selectedType === 'all' || event.type === selectedType;
            const matchesSearch =
                event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                event.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

            return matchesType && matchesSearch;
        });
    }, [selectedType, searchQuery]);

    const upcomingEvents = filteredEvents.filter(e => e.status === 'upcoming');

    const stats = {
        upcoming: events.filter(e => e.status === 'upcoming').length,
        totalCapacity: events.reduce((sum, e) => sum + (e.capacity || 0), 0),
        registered: events.reduce((sum, e) => sum + (e.registered || 0), 0),
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Header />

            <main className="flex-1 pt-16">
                {/* Hero Section */}
                <section className="relative py-20 overflow-hidden">
                    {/* Background Effects */}
                    <div className="absolute inset-0 cyber-grid opacity-30" />
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="max-w-3xl"
                        >
                            <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">
                                <Calendar className="w-3 h-3 mr-1" />
                                {stats.upcoming} Upcoming Events
                            </Badge>
                            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                                <span className="gradient-text">Events & Workshops</span>
                            </h1>
                            <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
                                Join us for hackathons, workshops, tech talks, and community meetups.
                                Learn new skills, meet fellow developers, and build amazing things together.
                            </p>

                            {/* Stats Row */}
                            <div className="flex flex-wrap gap-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
                                        <Rocket className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-foreground">{stats.upcoming}</p>
                                        <p className="text-xs text-muted-foreground">Upcoming</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-secondary/10 border border-secondary/30 flex items-center justify-center">
                                        <Users className="w-6 h-6 text-secondary" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-foreground">{stats.registered}+</p>
                                        <p className="text-xs text-muted-foreground">Registered</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Filters & Events Section */}
                <section className="py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Filters Bar */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex flex-col lg:flex-row gap-4 mb-12"
                        >
                            {/* Search Input */}
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <Input
                                    type="text"
                                    placeholder="Search events, topics..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 h-12 bg-card border-border"
                                />
                            </div>

                            {/* Type Filter Pills */}
                            <div className="flex flex-wrap gap-2">
                                {eventTypes.map((type) => (
                                    <Button
                                        key={type.id}
                                        variant={selectedType === type.id ? 'default' : 'outline'}
                                        size="sm"
                                        onClick={() => setSelectedType(type.id)}
                                        className="h-12"
                                    >
                                        {type.name}
                                    </Button>
                                ))}
                            </div>
                        </motion.div>

                        {/* Results Count */}
                        <div className="flex items-center justify-between mb-8">
                            <p className="text-muted-foreground">
                                Showing <span className="text-foreground font-medium">{upcomingEvents.length}</span> events
                            </p>
                        </div>

                        {/* Events Grid */}
                        {upcomingEvents.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {upcomingEvents.map((event, index) => (
                                    <EventCard key={event.id} event={event} index={index} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                                    <Calendar className="w-8 h-8 text-muted-foreground" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">No events found</h3>
                                <p className="text-muted-foreground">
                                    Try adjusting your filters or check back later for new events.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Host Event CTA */}
                <section className="py-16 border-t border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-card via-card to-primary/5 border border-border p-8 md:p-12">
                            {/* Background decorations */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

                            <div className="relative grid md:grid-cols-2 gap-8 items-center">
                                <div>
                                    <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/30">
                                        <Sparkles className="w-3 h-3 mr-1" />
                                        Host an Event
                                    </Badge>
                                    <h2 className="text-3xl font-display font-bold mb-4">
                                        Have an Event Idea?
                                    </h2>
                                    <p className="text-muted-foreground mb-6">
                                        Want to host a workshop, organize a hackathon, or lead a tech talk?
                                    </p>
                                    <Button size="lg" className="group">
                                        Submit Proposal
                                        <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Newsletter Section */}
                <section className="py-16 bg-card/50 border-t border-border">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-2xl font-display font-bold mb-4">
                            Never Miss an Event
                        </h2>
                        <p className="text-muted-foreground mb-6">
                            Subscribe to our newsletter and get notified about upcoming events,
                            early registration perks, and exclusive workshops.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <Input
                                type="email"
                                placeholder="your@email.com"
                                className="h-12 bg-background"
                            />
                            <Button size="lg" className="shrink-0">
                                Subscribe
                                <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}