import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContributorCard } from '@/components/ContributorCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { contributors, contributorStats } from '@/data/contributor-data';
import { motion } from 'framer-motion';
import {
    Search,
    Users,
    Award,
    GitBranch,
    Filter,
    ArrowUpDown,
    Code2,
    Star
} from 'lucide-react';

type StatusFilter = 'all' | 'active' | 'mentor' | 'alumni';
type SortOption = 'contributions' | 'name' | 'recent';

export function ContributorsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
    const [sortBy, setSortBy] = useState<SortOption>('contributions');
    const [showFilters, setShowFilters] = useState(false);

    const filteredContributors = useMemo(() => {
        let result = [...contributors];

        // Filter by status
        if (statusFilter !== 'all') {
            result = result.filter((c) => c.status === statusFilter);
        }

        // Filter by search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();

            result = result.filter(
                (c) =>
                    c.name.toLowerCase().includes(query) ||
                    c.nickname.toLowerCase().includes(query) ||
                    c.role.toLowerCase().includes(query) ||
                    c.department.toLowerCase().includes(query) ||
                    c.skills.some((s) => s.toLowerCase().includes(query)) ||
                    c.projectsContributed.some((p) => p.toLowerCase().includes(query))
            );
        }

        // Sort
        switch (sortBy) {
            case 'contributions':
                result.sort((a, b) => b.contributions - a.contributions);
                break;
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'recent':
                result.sort((a, b) => b.joinedDate.localeCompare(a.joinedDate));
                break;
        }

        return result;
    }, [searchQuery, statusFilter, sortBy]);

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
                                <Users className="w-3 h-3 mr-1" />
                                {contributorStats.totalContributors} Contributors
                            </Badge>
                            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                                <span className="gradient-text">Our Contributors</span>
                            </h1>
                            <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
                                Meet the talented students building the future of campus technology.
                                From first-time contributors to seasoned maintainers, every commit counts.
                            </p>

                            {/* Stats Row */}
                            <div className="flex flex-wrap gap-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
                                        <Code2 className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-foreground">{contributorStats.totalContributions.toLocaleString()}</p>
                                        <p className="text-xs text-muted-foreground">Total Commits</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                                        <Users className="w-6 h-6 text-green-400" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-foreground">{contributorStats.activeContributors}</p>
                                        <p className="text-xs text-muted-foreground">Active</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center">
                                        <Award className="w-6 h-6 text-yellow-400" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-foreground">{contributorStats.mentors}</p>
                                        <p className="text-xs text-muted-foreground">Mentors</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                                        <Star className="w-6 h-6 text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-foreground">{contributorStats.alumni}</p>
                                        <p className="text-xs text-muted-foreground">Alumni</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Filters & Contributors Section */}
                <section className="py-12 border-t border-border">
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
                                    placeholder="Search by name, skills, projects..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 h-12 bg-card border-border"
                                />
                            </div>

                            {/* Status Filter Pills */}
                            <div className="flex flex-wrap gap-2">
                                {[
                                    { id: 'all', label: 'All', count: contributorStats.totalContributors },
                                    { id: 'active', label: 'Active', count: contributorStats.activeContributors },
                                    { id: 'mentor', label: 'Mentors', count: contributorStats.mentors },
                                    { id: 'alumni', label: 'Alumni', count: contributorStats.alumni }
                                ].map((filter) => (
                                    <Button
                                        key={filter.id}
                                        variant={statusFilter === filter.id ? 'default' : 'outline'}
                                        size="sm"
                                        onClick={() => setStatusFilter(filter.id as StatusFilter)}
                                        className="h-12"
                                    >
                                        {filter.label}
                                        <Badge variant="secondary" className="ml-2 bg-muted">
                                            {filter.count}
                                        </Badge>
                                    </Button>
                                ))}
                            </div>

                            {/* Sort Dropdown */}
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    className="h-12"
                                    onClick={() => setShowFilters(!showFilters)}
                                >
                                    <Filter className="w-4 h-4 mr-2" />
                                    Filters
                                </Button>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                                    className="h-12 px-4 rounded-md bg-card border border-border text-foreground"
                                >
                                    <option value="contributions">Most Contributions</option>
                                    <option value="name">Name (A-Z)</option>
                                    <option value="recent">Most Recent</option>
                                </select>
                            </div>
                        </motion.div>

                        {/* Results Count */}
                        <div className="flex items-center justify-between mb-8">
                            <p className="text-muted-foreground">
                                Showing <span className="text-foreground font-medium">{filteredContributors.length}</span> contributors
                            </p>
                        </div>

                        {/* Contributors Grid */}
                        {filteredContributors.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredContributors.map((contributor, index) => (
                                    <ContributorCard key={contributor.id} contributor={contributor} index={index} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                                    <Users className="w-8 h-8 text-muted-foreground" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">No contributors found</h3>
                                <p className="text-muted-foreground">
                                    Try adjusting your filters or search query.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Become a Contributor CTA */}
                <section className="py-16 border-t border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-card via-card to-primary/5 border border-border p-8 md:p-12">
                            {/* Background decorations */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

                            <div className="relative grid md:grid-cols-2 gap-8 items-center">
                                <div>
                                    <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">
                                        <GitBranch className="w-3 h-3 mr-1" />
                                        Join Us
                                    </Badge>
                                    <h2 className="text-3xl font-display font-bold mb-4">
                                        Ready to Contribute?
                                    </h2>
                                    <p className="text-muted-foreground mb-6">
                                        Every journey starts with a single commit. Check out our "Good First Issues"
                                        and make your mark on campus technology. We welcome contributors of all
                                        skill levels!
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Button size="lg" className="group" asChild>
                                            <a href="https://github.com/bergencc" target="_blank" rel="noopener noreferrer">
                                                Browse Projects
                                                <GitBranch className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                            </a>
                                        </Button>
                                        <Button size="lg" variant="outline" asChild>
                                            <a href="https://discord.gg/bergencc" target="_blank" rel="noopener noreferrer">
                                                Join Discord
                                            </a>
                                        </Button>
                                    </div>
                                </div>

                                {/* Stats Highlight */}
                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        { label: 'Good First Issues', value: '24+', icon: Code2 },
                                        { label: 'Active Projects', value: '10+', icon: GitBranch },
                                        { label: 'Avg. Review Time', value: '<24h', icon: ArrowUpDown },
                                        { label: 'Community Rating', value: '4.9★', icon: Star }
                                    ].map((stat, index) => (
                                        <motion.div
                                            key={stat.label}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            className="p-4 rounded-lg bg-background/50 border border-border/50"
                                        >
                                            <stat.icon className="w-5 h-5 text-primary mb-2" />
                                            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                                            <p className="text-xs text-muted-foreground">{stat.label}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}