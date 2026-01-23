import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BoardMemberCard } from '@/components/BoardMemberCard';
import { ContributorCard } from '@/components/ContributorCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { boardMembers } from '@/data/board-data';
import { contributors, contributorStats } from '@/data/contributor-data';
import { motion } from 'framer-motion';
import {
    Users,
    Target,
    Heart,
    Shield,
    ChevronRight,
    Github,
    MessageCircle,
    FileText,
    BookOpen,
    Lightbulb,
    Rocket,
    Scale,
    Handshake,
    ArrowRight,
    CheckCircle,
    AlertTriangle,
    ExternalLink
} from 'lucide-react';

export function CommunityPage() {
    // Get top contributors for preview
    const topContributors = contributors
        .sort((a, b) => b.contributions - a.contributions)
        .slice(0, 6);

    const mentorshipSteps = [
        {
            icon: BookOpen,
            title: 'Selection & Onboarding',
            description: 'Application review based on technical interest and community values. Matching with a lead mentor.'
        },
        {
            icon: Lightbulb,
            title: 'Project Sandbox',
            description: 'Working on "Good First Issues" in a controlled environment to understand foundation workflows.'
        },
        {
            icon: Users,
            title: 'Collaborative Sprint',
            description: 'Leading a small feature or refactor alongside senior contributors.'
        },
        {
            icon: Rocket,
            title: 'Maintainer Graduation',
            description: 'Earn commit access and begin mentoring the next cohort of students.'
        }
    ];

    const codeOfConductItems = [
        'Using welcoming and inclusive language',
        'Being respectful of differing viewpoints and experiences',
        'Gracefully accepting constructive criticism',
        'Focusing on what is best for the community',
        'Showing empathy towards other community members'
    ];

    const socialLinks = [
        { icon: Github, name: 'GitHub', handle: '@bosf', url: 'https://github.com/bergencc' },
        { icon: MessageCircle, name: 'Discord', handle: 'BergenCC OpenSource Foundation', url: 'https://discord.gg/bergencc' },
    ];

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
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">
                                    <Users className="w-3 h-3 mr-1" />
                                    Community Hub
                                </Badge>
                                <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                                    <span className="gradient-text">Governance &</span>
                                    <br />
                                    <span className="text-foreground">Mentorship</span>
                                </h1>
                                <p className="text-lg text-muted-foreground mb-8">
                                    Transparency and growth within our student-led open-source community.
                                    We build tools, nurture talent, and define the future of campus tech.
                                </p>
                            </motion.div>

                            {/* Stats Grid */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="grid grid-cols-2 gap-4"
                            >
                                {[
                                    { label: 'Board Members', value: boardMembers.length.toString().padStart(2, '0') },
                                    { label: 'Active Mentors', value: contributorStats.mentors + 8 },
                                    { label: 'Graduated Projects', value: '12' },
                                    { label: 'Active Mentees', value: '56', highlight: true }
                                ].map((stat) => (
                                    <div
                                        key={stat.label}
                                        className={`p-6 rounded-xl border ${
                                            stat.highlight
                                                ? 'bg-primary/10 border-primary/30'
                                                : 'bg-card border-border'
                                        }`}
                                    >
                                        <p className={`text-sm uppercase tracking-wider mb-2 ${
                                            stat.highlight ? 'text-primary' : 'text-muted-foreground'
                                        }`}>
                                            {stat.label}
                                        </p>
                                        <p className="text-3xl font-display font-bold text-foreground">
                                            {stat.value}
                                        </p>
                                    </div>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Student Board Section */}
                <section className="py-16 border-t border-border" id="board">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between mb-12">
                            <div>
                                <h2 className="text-3xl font-display font-bold mb-2">
                                    Student Board {new Date().getFullYear()}
                                </h2>
                                <p className="text-muted-foreground">
                                    The elected leaders guiding our foundation's direction
                                </p>
                            </div>
                            <Button variant="outline" asChild>
                                <a href="#" className="hidden md:flex items-center gap-2">
                                    View Bylaws
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {boardMembers.map((member, index) => (
                                <BoardMemberCard key={member.id} member={member} index={index} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Mentorship Track Section */}
                <section className="py-16 bg-card/30 border-t border-border" id="mentorship">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl mb-12">
                            <h2 className="text-3xl font-display font-bold mb-4">
                                Mentorship Track
                            </h2>
                            <p className="text-muted-foreground text-lg">
                                Our 12-week structured journey from learner to contributor.
                            </p>
                        </div>

                        <div className="relative">
                            {/* Connection Line */}
                            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-linear-to-r from-primary/50 via-primary/30 to-secondary/50 -translate-y-1/2" />

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {mentorshipSteps.map((step, index) => (
                                    <motion.div
                                        key={step.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="relative"
                                    >
                                        <Card className="h-full bg-background">
                                            <CardContent className="pt-6">
                                                <div className="w-14 h-14 rounded-xl bg-linear-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center mb-4">
                                                    <step.icon className="w-7 h-7 text-primary" />
                                                </div>
                                                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                                                <p className="text-sm text-muted-foreground">{step.description}</p>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contributors Preview Section */}
                <section className="py-16 border-t border-border" id="contributors">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between mb-12">
                            <div>
                                <h2 className="text-3xl font-display font-bold mb-2">
                                    Top Contributors
                                </h2>
                                <p className="text-muted-foreground">
                                    {contributorStats.activeContributors} active contributors making an impact
                                </p>
                            </div>
                            <Button asChild>
                                <Link to="/contributors" className="group">
                                    View All Contributors
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {topContributors.map((contributor, index) => (
                                <ContributorCard key={contributor.id} contributor={contributor} index={index} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Incubate Your Project Section */}
                <section className="py-16 bg-card/30 border-t border-border" id="incubation">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl mx-auto">
                            <Card className="border-primary/20">
                                <CardHeader>
                                    <CardTitle className="text-2xl">Incubate Your Project</CardTitle>
                                    <p className="text-muted-foreground">
                                        Got a campus-centric software idea? Let's scale it together.
                                        Our foundation provides CI/CD, hosting, and peer review.
                                    </p>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm text-muted-foreground uppercase tracking-wider">
                                                Project Name
                                            </label>
                                            <Input placeholder="e.g. Campus Maps Redux" className="bg-background" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm text-muted-foreground uppercase tracking-wider">
                                                Primary Stack
                                            </label>
                                            <select className="w-full h-10 px-3 rounded-md bg-background border border-border text-foreground">
                                                <option>React / TypeScript</option>
                                                <option>Python / FastAPI</option>
                                                <option>Go / Echo</option>
                                                <option>Rust / Actix</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm text-muted-foreground uppercase tracking-wider">
                                            Vision & Impact
                                        </label>
                                        <textarea
                                            className="w-full h-32 px-3 py-2 rounded-md bg-background border border-border text-foreground resize-none"
                                            placeholder="How does this help students or the community?"
                                        />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <input type="checkbox" id="license" className="w-4 h-4 accent-primary" />
                                        <label htmlFor="license" className="text-sm text-muted-foreground">
                                            I agree to open-source this project under the MIT or Apache 2.0 license and follow the Foundation's code of conduct.
                                        </label>
                                    </div>
                                    <Button className="w-full" size="lg">
                                        Submit Proposal
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* About / Mission Section */}
                <section className="py-16 border-t border-border" id="about">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12">
                            {/* Left: Mission & Goals */}
                            <div>
                                <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">
                                    <Target className="w-3 h-3 mr-1" />
                                    Our Mission
                                </Badge>
                                <h2 className="text-3xl font-display font-bold mb-6">
                                    Why We Exist
                                </h2>
                                <p className="text-muted-foreground mb-8 text-lg">
                                    The BergenCC OpenSource Foundation was created to bridge the gap between
                                    academic learning and real-world software development. We believe every
                                    student deserves the opportunity to contribute to meaningful projects
                                    and build skills that matter.
                                </p>

                                <div className="space-y-4">
                                    {[
                                        { icon: Rocket, title: 'Empower Students', desc: 'Give every student a path to meaningful open source contributions' },
                                        { icon: Handshake, title: 'Build Community', desc: 'Foster collaboration between students, mentors, and industry' },
                                        { icon: Lightbulb, title: 'Drive Innovation', desc: 'Create tools that solve real campus problems' },
                                        { icon: Scale, title: 'Open Governance', desc: 'Run transparently with elected student leadership' }
                                    ].map((goal) => (
                                        <div key={goal.title} className="flex items-start gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                                                <goal.icon className="w-5 h-5 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold">{goal.title}</h3>
                                                <p className="text-sm text-muted-foreground">{goal.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right: Plans & Roadmap */}
                            <div>
                                <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/30">
                                    <FileText className="w-3 h-3 mr-1" />
                                    {new Date().getFullYear()} Roadmap
                                </Badge>
                                <h3 className="text-2xl font-display font-bold mb-6">
                                    What's Next
                                </h3>

                                <div className="space-y-6">
                                    {[
                                        { quarter: 'Q1', goals: ['Launch 3 new incubated projects', 'Grow community', 'Establish Student Board for 2026'] },
                                        { quarter: 'Q2', goals: ['Partner with student bodies and clubs', 'Launch 3 new projects', 'Grow community'] },
                                        { quarter: 'Q3', goals: ['Multi-campus expansion pilot', 'Grow community', 'Graduate first mentor cohort'] },
                                        { quarter: 'Q4', goals: ['Partner with tech companies', 'Year-end showcase event'] }
                                    ].map((item) => (
                                        <div key={item.quarter} className="flex gap-4">
                                            <div className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center font-display font-bold text-primary shrink-0">
                                                {item.quarter}
                                            </div>
                                            <ul className="flex-1 space-y-1">
                                                {item.goals.map((goal) => (
                                                    <li key={goal} className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <ChevronRight className="w-3 h-3 text-primary" />
                                                        {goal}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Code of Conduct Section */}
                <section className="py-16 bg-card/30 border-t border-border" id="conduct">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12">
                            <div>
                                <Badge className="mb-4 bg-green-500/10 text-green-400 border-green-500/30">
                                    <Shield className="w-3 h-3 mr-1" />
                                    Code of Conduct
                                </Badge>
                                <h2 className="text-3xl font-display font-bold mb-6">
                                    Our Standards
                                </h2>
                                <p className="text-muted-foreground mb-8">
                                    The BergenCC OpenSource Foundation is dedicated to providing a harassment-free experience
                                    for everyone, regardless of level of experience, gender, gender identity
                                    and expression, sexual orientation, disability, personal appearance, race,
                                    ethnicity, age, religion, or nationality.
                                </p>

                                <ul className="space-y-3">
                                    {codeOfConductItems.map((item) => (
                                        <li key={item} className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                                            <span className="text-muted-foreground">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Reporting Section */}
                            <div>
                                <Card className="border-yellow-500/30 bg-yellow-500/5">
                                    <CardHeader>
                                        <div className="flex items-center gap-2">
                                            <AlertTriangle className="w-5 h-5 text-yellow-400" />
                                            <CardTitle className="text-lg">Reporting Issues</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground mb-4">
                                            Instances of abusive, harassing, or otherwise unacceptable behavior
                                            may be reported by contacting the Student Board, Public Safety,
                                            or Student Government Association.
                                        </p>
                                        <Button variant="outline" asChild>
                                            <a href="#" className="flex items-center gap-2">
                                                <FileText className="w-4 h-4" />
                                                Read Full Document
                                            </a>
                                        </Button>
                                    </CardContent>
                                </Card>

                                {/* Social Links */}
                                <div className="mt-8">
                                    <h3 className="font-semibold mb-4">Connect With Us</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        {socialLinks.map((link) => (
                                            <a
                                                key={link.name}
                                                href={link.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-3 p-4 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors group"
                                            >
                                                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                                                    <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-sm">{link.name}</p>
                                                    <p className="text-xs text-muted-foreground">{link.handle}</p>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Help Wanted Banner */}
                <section className="py-6 border-t border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-6 rounded-xl bg-primary/10 border border-primary/30">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                                    <Heart className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground">Help Wanted</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Seeking mentors for Cloud engineering and Game Development
                                    </p>
                                </div>
                            </div>
                            <Button>
                                Volunteer
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}