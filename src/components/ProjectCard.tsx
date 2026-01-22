import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, GitFork, ArrowRight, AlertCircle, Sparkles, Clock } from 'lucide-react';
import type { Project } from '@/data/types';
import { motion } from 'framer-motion';

interface ProjectCardProps {
    project: Project;
    index?: number;
}

const statusConfig = {
    'active': { label: 'Active', variant: 'success' as const, icon: Sparkles },
    'help-wanted': { label: 'Help Wanted', variant: 'warning' as const, icon: AlertCircle },
    'new': { label: 'New', variant: 'primary' as const, icon: Sparkles },
    'updated': { label: 'Updated', variant: 'secondary' as const, icon: Clock },
};

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
    const status = statusConfig[project.status];
    const StatusIcon = status.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
        >
            <Link to={`/project/${project.id}`}>
                <Card className="h-full group hover:-translate-y-1 transition-all duration-300">
                    <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-2">
                                    <Badge variant={status.variant} className="flex items-center gap-1">
                                        <StatusIcon className="w-3 h-3" />
                                        {status.label}
                                    </Badge>
                                </div>
                                <CardTitle className="truncate group-hover:text-primary transition-colors">
                                    {project.name}
                                </CardTitle>
                            </div>
                            <div className="flex items-center gap-1 text-primary text-sm font-medium">
                                <Star className="w-4 h-4 fill-primary" />
                                {project.stars}
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="pb-4">
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {project.languages.slice(0, 3).map((lang) => (
                                <Badge key={lang} variant="default">
                                    {lang}
                                </Badge>
                            ))}
                            {project.languages.length > 3 && (
                                <Badge variant="default">+{project.languages.length - 3}</Badge>
                            )}
                        </div>
                    </CardContent>

                    <CardFooter className="border-t border-border/50 pt-4 flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <GitFork className="w-4 h-4" />
                  {project.forks}
              </span>
                            <span className="capitalize">{project.difficulty}</span>
                        </div>
                        <span className="text-primary text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              View Details
              <ArrowRight className="w-4 h-4" />
            </span>
                    </CardFooter>
                </Card>
            </Link>
        </motion.div>
    );
}