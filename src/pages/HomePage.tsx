import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProjectCard } from '@/components/ProjectCard';
import { EventCard } from '@/components/EventCard';
import { projects } from '@/data/project-data';
import { events } from '@/data/event-data';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    Code2,
    Users,
    GitCommit,
    TestTubeDiagonal,
    Sparkles,
    Terminal,
    Zap,
    WorkflowIcon
} from 'lucide-react';

const stats = [
    { label: 'Projects', value: '10+', description: 'Open source repos', icon: Code2 },
    { label: 'Contributors', value: '20+', description: 'Active students', icon: Users },
    { label: 'Commits', value: '1k+', description: 'Last 30 days', icon: GitCommit },
    { label: 'Research', value: '5+', description: 'Campus locations', icon: TestTubeDiagonal },
];

const features = [
    {
        icon: Code2,
        title: 'Real-World Projects',
        description: 'Work on production-grade software used by thousands of students across campuses.'
    },
    {
        icon: WorkflowIcon,
        title: 'Portfolio-Ready Experience',
        description: 'Earn tangible proof of work: merged PRs, release notes, and public project pages you can link on your resume.'
    },
    {
        icon: Zap,
        title: 'Skill Building',
        description: 'Gain hands-on experience with modern tech stacks, CI/CD, and collaborative workflows.'
    },
];

export function HomePage() {
    const featuredProjects = projects.slice(0, 3);
    const upcomingEvents = events.slice(0, 2);

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 grid-pattern opacity-50" />
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

                <div className="max-w-7xl mx-auto relative">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <Badge variant="primary" className="mb-6 px-4 py-1.5">
                                <Sparkles className="w-3 h-3 mr-2" />
                                Built by Students, for the World
                            </Badge>

                            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                                Empowering Student{' '}
                                <span className="gradient-text cyber-text-glow">Innovation</span>{' '}
                                through Open Source
                            </h1>

                            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                                Bridging the gap between academic theory and real-world software engineering through collaborative, open projects. Start your journey as a contributor today.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Button size="lg" asChild>
                                    <Link to="/explore">
                                        Get Started
                                        <ArrowRight className="w-4 h-4 ml-2" />
                                    </Link>
                                </Button>
                                <Button size="lg" variant="outline" asChild>
                                    <Link to="/explore">
                                        View Projects
                                    </Link>
                                </Button>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="hidden lg:block"
                        >
                            <div className="relative">
                                <div className="cyber-card p-6 rounded-xl">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-3 h-3 rounded-full bg-red-500" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                        <div className="w-3 h-3 rounded-full bg-green-500" />
                                        <span className="ml-4 text-sm text-muted-foreground font-mono">terminal</span>
                                    </div>
                                    <div className="font-mono text-sm space-y-2">
                                        <div className="flex items-center gap-2">
                                            <span className="text-primary">$</span>
                                            <span className="text-foreground">git clone git@github.com:bergencc/website.git</span>
                                        </div>
                                        <div className="text-muted-foreground">Cloning into 'website'...</div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-primary">$</span>
                                            <span className="text-foreground">cd website && bun install && bun run dev</span>
                                        </div>
                                        <div className="text-green-400">✓ Local: http://localhost:5173/</div>
                                        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                                            <Terminal className="w-4 h-4 text-primary" />
                                            <span className="text-muted-foreground">status: online</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -z-10 inset-0 bg-linear-to-r from-primary/20 to-secondary/20 blur-2xl rounded-xl" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-border/50 bg-muted/20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-3">
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <div className="text-3xl font-bold font-display text-foreground">{stat.value}</div>
                                <div className="text-xs uppercase tracking-wider text-primary font-medium">{stat.label}</div>
                                <div className="text-sm text-muted-foreground">{stat.description}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-end justify-between mb-10">
                        <div>
                            <h2 className="section-title mb-2">Featured Projects</h2>
                            <p className="text-muted-foreground">
                                Curated initiatives that are actively looking for contributors
                            </p>
                        </div>
                        <Link
                            to="/explore"
                            className="text-primary hover:text-primary/80 flex items-center gap-2 text-sm font-medium transition-colors"
                        >
                            Explore all projects
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredProjects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/10 border-y border-border/50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="section-title mb-4">Why Join BOSF?</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            More than just code. We're building the next generation of software engineers and innovators.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.15 }}
                            >
                                <Card className="h-full text-center p-8">
                                    <CardContent className="p-0">
                                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-linear-to-br from-primary/20 to-secondary/20 text-primary mb-6">
                                            <feature.icon className="w-7 h-7" />
                                        </div>
                                        <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                                        <p className="text-muted-foreground">{feature.description}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Events Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-end justify-between mb-10">
                        <div>
                            <h2 className="section-title mb-2">Upcoming Events</h2>
                            <p className="text-muted-foreground">
                                Join us for meetups, workshops, and hackathons
                            </p>
                        </div>
                        <Link
                            to="/events"
                            className="text-primary hover:text-primary/80 flex items-center gap-2 text-sm font-medium transition-colors"
                        >
                            View all events
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {upcomingEvents.map((event, index) => (
                            <EventCard key={event.id} event={event} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <Card className="relative overflow-hidden">
                        <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-secondary/10" />
                        <CardContent className="relative p-8 md:p-12 text-center">
                            <h2 className="section-title mb-4">Ready to Start Contributing?</h2>
                            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                                Join hundreds of students building real-world software. No prior open source experience required.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Button size="lg" asChild>
                                    <Link to="/community">
                                        Join Community
                                        <ArrowRight className="w-4 h-4 ml-2" />
                                    </Link>
                                </Button>
                                <Button size="lg" variant="outline" asChild>
                                    <a href="https://github.com/bergencc" target="_blank" rel="noopener noreferrer">
                                        Browse on GitHub
                                    </a>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            <Footer />
        </div>
    );
}