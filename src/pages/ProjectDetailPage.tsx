import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { projects } from '@/data/project-data';
import { contributors } from '@/data/contributor-data';
import { motion } from 'framer-motion';
import {
    Star,
    GitFork,
    GitPullRequest,
    AlertCircle,
    ExternalLink,
    ArrowLeft,
    Book,
    Code2,
    Users,
    Github,
    Copy,
    Check,
    Terminal,
    Clock,
    Shield
} from 'lucide-react';
import { useState } from 'react';

export function ProjectDetailPage() {
    const { projectId } = useParams();
    const project = projects.find((p) => p.id === projectId);
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

    if (!project) {
        return (
            <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="section-title mb-4">Project Not Found</h1>
                    <p className="text-muted-foreground mb-8">
                        The project you're looking for doesn't exist or has been removed.
                    </p>
                    <Button asChild>
                        <Link to="/explore">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Projects
                        </Link>
                    </Button>
                </div>
            </div>
        );
    }

    // Get maintainer and contributor details
    const projectMaintainers = project.maintainers.map(
        (id) => contributors.find((c) => c.id === id) || { id, name: id, githubUsername: id }
    );

    const projectContributors = project.contributors
        .map((id) => contributors.find((c) => c.id === id))
        .filter(Boolean)
        .slice(0, 5);

    const copyToClipboard = (text: string, index: number) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    const statusConfig = {
        'active': { label: 'Active', variant: 'success' as const },
        'help-wanted': { label: 'Help Wanted', variant: 'warning' as const },
        'new': { label: 'New', variant: 'primary' as const },
        'updated': { label: 'Updated', variant: 'secondary' as const },
    };
    const status = statusConfig[project.status];

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    {/* Breadcrumb */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6"
                    >
                        <Link
                            to="/explore"
                            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Projects
                        </Link>
                    </motion.div>

                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <h1 className="font-display text-3xl md:text-4xl font-bold">{project.name}</h1>
                                    <Badge variant="secondary" className="font-mono">public</Badge>
                                </div>
                                <p className="text-lg text-muted-foreground max-w-2xl">
                                    {project.description}
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <Button variant="outline" asChild>
                                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                                        <Star className="w-4 h-4 mr-2" />
                                        Star
                                    </a>
                                </Button>
                                <Button asChild>
                                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                                        <Code2 className="w-4 h-4 mr-2" />
                                        View Code
                                    </a>
                                </Button>
                            </div>
                        </div>

                        {/* Stats & Meta */}
                        <div className="flex flex-wrap items-center gap-6 text-sm">
                            <Badge variant={status.variant}>{status.label}</Badge>
                            <div className="flex items-center gap-1 text-muted-foreground">
                                <Shield className="w-4 h-4" />
                                <span>{project.license}</span>
                            </div>
                            <div className="flex items-center gap-1 text-muted-foreground">
                                <Star className="w-4 h-4 fill-primary text-primary" />
                                <span className="text-foreground font-medium">{project.stars.toLocaleString()}</span> stars
                            </div>
                            <div className="flex items-center gap-1 text-muted-foreground">
                                <GitFork className="w-4 h-4" />
                                <span className="text-foreground font-medium">{project.forks}</span> forks
                            </div>
                            <div className="flex items-center gap-1 text-muted-foreground">
                                <Clock className="w-4 h-4" />
                                Updated {project.lastUpdated}
                            </div>
                        </div>

                        {/* Languages */}
                        <div className="flex flex-wrap gap-2 mt-4">
                            {project.languages.map((lang) => (
                                <Badge key={lang} variant="default">{lang}</Badge>
                            ))}
                        </div>
                    </motion.div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Documentation */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                            >
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-3">
                                        <Book className="w-5 h-5 text-primary" />
                                        <CardTitle>Documentation</CardTitle>
                                    </CardHeader>
                                    <CardContent className="prose prose-invert max-w-none">
                                        <h3 className="text-lg font-semibold mb-3">Getting Started with {project.name}</h3>
                                        <p className="text-muted-foreground mb-6">{project.longDescription}</p>

                                        <h4 className="text-md font-semibold mb-3 flex items-center gap-2">
                                            <Terminal className="w-4 h-4 text-primary" />
                                            Installation
                                        </h4>
                                        <p className="text-sm text-muted-foreground mb-4">
                                            Clone the repository and install dependencies using your preferred package manager:
                                        </p>
                                        <div className="bg-muted/30 rounded-lg border border-border overflow-hidden">
                                            {project.gettingStarted.map((step, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center justify-between px-4 py-2 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors group"
                                                >
                                                    <code className="text-sm font-mono text-foreground">{step}</code>
                                                    <button
                                                        onClick={() => copyToClipboard(step, index)}
                                                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded hover:bg-muted"
                                                        title="Copy to clipboard"
                                                    >
                                                        {copiedIndex === index ? (
                                                            <Check className="w-4 h-4 text-green-400" />
                                                        ) : (
                                                            <Copy className="w-4 h-4 text-muted-foreground" />
                                                        )}
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>

                            {/* Key Features */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <Card>
                                    <CardHeader className="flex flex-row items-center gap-3">
                                        <Code2 className="w-5 h-5 text-primary" />
                                        <CardTitle>Key Features</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {project.features.map((feature, index) => {
                                                const [title, ...descParts] = feature.split(':');
                                                const description = descParts.join(':').trim();
                                                return (
                                                    <div key={index} className="flex gap-4">
                                                        <div className="shrink-0 w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-mono text-sm">
                                                            {index + 1}
                                                        </div>
                                                        <div>
                                                            <h4 className="font-medium text-foreground">{title}</h4>
                                                            {description && (
                                                                <p className="text-sm text-muted-foreground mt-1">{description}</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>

                            {/* How to Contribute */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                <Card className="border-primary/30 bg-linear-to-br from-primary/5 to-transparent">
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                                <Users className="w-6 h-6 text-primary" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold mb-2">How to Contribute</h3>
                                                <p className="text-muted-foreground mb-4">
                                                    We love student contributions! Whether you're fixing a bug, writing documentation, or proposing a new feature, your help is welcome.
                                                </p>
                                                <div className="flex flex-wrap gap-3">
                                                    <Button variant="outline" size="sm" asChild>
                                                        <a href={`${project.repoUrl}/issues`} target="_blank" rel="noopener noreferrer">
                                                            <AlertCircle className="w-4 h-4 mr-2" />
                                                            Find an Issue
                                                        </a>
                                                    </Button>
                                                    <Button size="sm" asChild>
                                                        <Link to="/community">
                                                            Join the Team
                                                            <ExternalLink className="w-4 h-4 ml-2" />
                                                        </Link>
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Maintainers */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg flex items-center gap-2">
                                            <Users className="w-4 h-4" />
                                            Maintainers
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        {projectMaintainers.map((maintainer) => (
                                            <a
                                                key={maintainer.id}
                                                href={`https://github.com/${maintainer.githubUsername}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors group"
                                            >
                                                <div className="w-10 h-10 rounded-lg bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-sm font-bold">
                                                    {maintainer.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium group-hover:text-primary transition-colors truncate">
                                                        {maintainer.name}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground font-mono">
                                                        @{maintainer.githubUsername}
                                                    </p>
                                                </div>
                                                <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </a>
                                        ))}
                                    </CardContent>
                                </Card>
                            </motion.div>

                            {/* Activity */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg">Project Health</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="cyber-card p-4 text-center">
                                                <div className="text-2xl font-bold text-foreground">{project.pullRequests}</div>
                                                <div className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                                                    <GitPullRequest className="w-3 h-3" />
                                                    Pull Requests
                                                </div>
                                            </div>
                                            <div className="cyber-card p-4 text-center">
                                                <div className="text-2xl font-bold text-foreground">{project.openIssues}</div>
                                                <div className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                                                    <AlertCircle className="w-3 h-3" />
                                                    Open Issues
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>

                            {/* Contributors */}
                            {projectContributors.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 }}
                                >
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="text-lg">Recent Contributors</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-2">
                                            {projectContributors.map((contributor) => (
                                                <a
                                                    key={contributor!.id}
                                                    href={`https://github.com/${contributor!.githubUsername}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                                                >
                                                    <Github className="w-4 h-4" />
                                                    <span className="font-mono">@{contributor!.githubUsername}</span>
                                                </a>
                                            ))}
                                            <Link
                                                to="/contributors"
                                                className="block text-sm text-primary hover:underline mt-4"
                                            >
                                                View all contributors →
                                            </Link>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            )}

                            {/* Links */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg">Resources</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        <a
                                            href={project.repoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
                                        >
                                            <Github className="w-4 h-4" />
                                            <span className="text-sm">GitHub Repository</span>
                                        </a>
                                        {project.docsUrl && (
                                            <a
                                                href={project.docsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
                                            >
                                                <Book className="w-4 h-4" />
                                                <span className="text-sm">Documentation</span>
                                            </a>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}