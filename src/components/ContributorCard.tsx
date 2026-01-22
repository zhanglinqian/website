import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, Code2, Award } from 'lucide-react';
import type { Contributor } from '@/data/types';
import { motion } from 'framer-motion';

interface ContributorCardProps {
    contributor: Contributor;
    index?: number;
}

const statusConfig = {
    'active': { label: 'Active', variant: 'success' as const },
    'mentor': { label: 'Mentor', variant: 'primary' as const },
    'alumni': { label: 'Alumni', variant: 'secondary' as const },
};

export function ContributorCard({ contributor, index = 0 }: ContributorCardProps) {
    const status = statusConfig[contributor.status];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
        >
            <Card className="h-full group hover:-translate-y-1 transition-all duration-300">
                <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                            <CardTitle className="text-lg group-hover:text-primary transition-colors">
                                {contributor.name}
                            </CardTitle>
                            <p className="text-sm text-primary font-mono mt-1">@{contributor.nickname}</p>
                        </div>
                        <Badge variant={status.variant}>{status.label}</Badge>
                    </div>
                </CardHeader>

                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <p className="text-sm font-medium text-foreground">{contributor.role}</p>
                        <p className="text-xs text-muted-foreground">
                            {contributor.department} • {contributor.year}
                        </p>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2">
                        {contributor.bio}
                    </p>

                    <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-primary">
                            <Code2 className="w-4 h-4" />
                            <span className="font-medium">{contributor.contributions}</span>
                            <span className="text-muted-foreground">commits</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                            <Award className="w-4 h-4" />
                            <span>{contributor.projectsContributed.length} projects</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {contributor.skills.slice(0, 3).map((skill) => (
                            <Badge key={skill} variant="default" className="text-xs">
                                {skill}
                            </Badge>
                        ))}
                    </div>

                    <a
                        href={`https://github.com/${contributor.githubUsername}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors pt-2 border-t border-border/50"
                    >
                        <Github className="w-4 h-4" />
                        <span className="font-mono">@{contributor.githubUsername}</span>
                    </a>
                </CardContent>
            </Card>
        </motion.div>
    );
}