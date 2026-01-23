import * as React from "react";
import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProjectCard } from '@/components/ProjectCard';
import { projects, categories, difficulties, languages } from '@/data/project-data';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Grid3X3, Globe, BarChart3, Cloud, Smartphone, Brain, Filter, X } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    'Grid3X3': Grid3X3,
    'Globe': Globe,
    'BarChart3': BarChart3,
    'Cloud': Cloud,
    'Smartphone': Smartphone,
    'Brain': Brain,
};

export function ExplorePage() {
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedDifficulty, setSelectedDifficulty] = useState('all');
    const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
    const [showFilters, setShowFilters] = useState(false);

    const filteredProjects = useMemo(() => {
        return projects.filter((project) => {
            // Search filter
            if (search) {
                const searchLower = search.toLowerCase();
                const matchesSearch =
                    project.name.toLowerCase().includes(searchLower) ||
                    project.description.toLowerCase().includes(searchLower) ||
                    project.languages.some(lang => lang.toLowerCase().includes(searchLower));

                if (!matchesSearch) return false;
            }

            // Category filter
            if (selectedCategory !== 'all' && project.category !== selectedCategory) {
                return false;
            }

            // Difficulty filter
            if (selectedDifficulty !== 'all' && project.difficulty !== selectedDifficulty) {
                return false;
            }

            // Language filter
            if (selectedLanguages.length > 0) {
                const hasLanguage = selectedLanguages.some(lang =>
                    project.languages.some(pLang => pLang.toLowerCase().includes(lang.toLowerCase()))
                );

                if (!hasLanguage) return false;
            }

            return true;
        });
    }, [search, selectedCategory, selectedDifficulty, selectedLanguages]);

    const toggleLanguage = (lang: string) => {
        setSelectedLanguages(prev =>
            prev.includes(lang)
                ? prev.filter(l => l !== lang)
                : [...prev, lang]
        );
    };

    const clearFilters = () => {
        setSearch('');
        setSelectedCategory('all');
        setSelectedDifficulty('all');
        setSelectedLanguages([]);
    };

    const hasActiveFilters = search || selectedCategory !== 'all' || selectedDifficulty !== 'all' || selectedLanguages.length > 0;

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Page Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="section-title mb-2">Projects Directory</h1>
                        <p className="text-muted-foreground">
                            Discover {projects.length} active open-source projects across the campus
                        </p>
                    </motion.div>

                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Sidebar Filters - Desktop */}
                        <motion.aside
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="hidden lg:block w-64 shrink-0"
                        >
                            <div className="sticky top-24 space-y-6">
                                {/* Search */}
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Search projects..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>

                                {/* Categories */}
                                <div>
                                    <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Categories</h3>
                                    <div className="space-y-1">
                                        {categories.map((category) => {
                                            const Icon = iconMap[category.icon];
                                            return (
                                                <button
                                                    key={category.id}
                                                    onClick={() => setSelectedCategory(category.id)}
                                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                                                        selectedCategory === category.id
                                                            ? 'bg-primary/10 text-primary border border-primary/30'
                                                            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                                    }`}
                                                >
                                                    {Icon && <Icon className="w-4 h-4" />}
                                                    {category.name}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Difficulty */}
                                <div>
                                    <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Difficulty</h3>
                                    <div className="space-y-1">
                                        {difficulties.map((difficulty) => (
                                            <button
                                                key={difficulty.id}
                                                onClick={() => setSelectedDifficulty(difficulty.id)}
                                                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                                                    selectedDifficulty === difficulty.id
                                                        ? 'bg-primary/10 text-primary border border-primary/30'
                                                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                                }`}
                                            >
                                                {difficulty.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Languages */}
                                <div>
                                    <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Language</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {languages.map((lang) => (
                                            <button
                                                key={lang}
                                                onClick={() => toggleLanguage(lang)}
                                                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all duration-200 border ${
                                                    selectedLanguages.includes(lang)
                                                        ? 'bg-primary/10 text-primary border-primary/30'
                                                        : 'text-muted-foreground border-border hover:border-primary/30 hover:text-foreground'
                                                }`}
                                            >
                                                {lang}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Clear Filters */}
                                {hasActiveFilters && (
                                    <Button variant="outline" className="w-full" onClick={clearFilters}>
                                        <X className="w-4 h-4 mr-2" />
                                        Clear Filters
                                    </Button>
                                )}
                            </div>
                        </motion.aside>

                        {/* Mobile Filters */}
                        <div className="lg:hidden">
                            <div className="flex gap-4 mb-4">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Search projects..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                                <Button
                                    variant="outline"
                                    onClick={() => setShowFilters(!showFilters)}
                                    className={hasActiveFilters ? 'border-primary text-primary' : ''}
                                >
                                    <Filter className="w-4 h-4 mr-2" />
                                    Filters
                                    {hasActiveFilters && (
                                        <Badge variant="primary" className="ml-2 h-5 w-5 p-0 justify-center">
                                            {(selectedCategory !== 'all' ? 1 : 0) +
                                                (selectedDifficulty !== 'all' ? 1 : 0) +
                                                selectedLanguages.length}
                                        </Badge>
                                    )}
                                </Button>
                            </div>

                            <AnimatePresence>
                                {showFilters && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="mb-6 overflow-hidden"
                                    >
                                        <div className="cyber-card p-4 space-y-4">
                                            {/* Mobile categories */}
                                            <div>
                                                <h3 className="text-sm font-semibold mb-2">Category</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {categories.map((cat) => (
                                                        <Badge
                                                            key={cat.id}
                                                            variant={selectedCategory === cat.id ? 'primary' : 'default'}
                                                            className="cursor-pointer"
                                                            onClick={() => setSelectedCategory(cat.id)}
                                                        >
                                                            {cat.name}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Mobile difficulty */}
                                            <div>
                                                <h3 className="text-sm font-semibold mb-2">Difficulty</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {difficulties.map((diff) => (
                                                        <Badge
                                                            key={diff.id}
                                                            variant={selectedDifficulty === diff.id ? 'primary' : 'default'}
                                                            className="cursor-pointer"
                                                            onClick={() => setSelectedDifficulty(diff.id)}
                                                        >
                                                            {diff.name}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Mobile languages */}
                                            <div>
                                                <h3 className="text-sm font-semibold mb-2">Languages</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {languages.map((lang) => (
                                                        <Badge
                                                            key={lang}
                                                            variant={selectedLanguages.includes(lang) ? 'primary' : 'default'}
                                                            className="cursor-pointer"
                                                            onClick={() => toggleLanguage(lang)}
                                                        >
                                                            {lang}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            {hasActiveFilters && (
                                                <Button variant="outline" size="sm" className="w-full" onClick={clearFilters}>
                                                    Clear All
                                                </Button>
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Projects Grid */}
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-6">
                                <p className="text-sm text-muted-foreground">
                                    Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
                                </p>
                            </div>

                            {filteredProjects.length > 0 ? (
                                <div className="grid md:grid-cols-2 gap-6">
                                    {filteredProjects.map((project, index) => (
                                        <ProjectCard key={project.id} project={project} index={index} />
                                    ))}
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="cyber-card p-12 text-center"
                                >
                                    <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
                                        <Search className="w-8 h-8 text-muted-foreground" />
                                    </div>
                                    <h3 className="text-lg font-semibold mb-2">No projects found</h3>
                                    <p className="text-muted-foreground mb-4">
                                        Try adjusting your filters or search terms
                                    </p>
                                    <Button variant="outline" onClick={clearFilters}>
                                        Clear Filters
                                    </Button>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}