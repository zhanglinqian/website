import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, Code2 } from 'lucide-react';
import type { BoardMember } from '@/data/types';
import { motion } from 'framer-motion';

interface BoardMemberCardProps {
    member: BoardMember;
    index?: number;
}

export function BoardMemberCard({ member, index = 0 }: BoardMemberCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
        >
            <Card className="h-full group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                {/* Accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-primary via-primary/50 to-secondary" />

                <CardHeader className="pb-3 pt-6">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                            <CardTitle className="text-lg group-hover:text-primary transition-colors">
                                {member.name}
                            </CardTitle>
                            <p className="text-sm text-primary font-mono mt-1">@{member.nickname}</p>
                        </div>
                        <div className="w-10 h-10 rounded-lg bg-linear-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center text-primary font-display font-bold">
                            {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <Badge variant="primary" className="font-medium">
                            {member.role}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-2">
                            {member.department} • {member.year}
                        </p>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-3">
                        {member.bio}
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {member.specialties.map((specialty) => (
                            <Badge key={specialty} variant="default" className="text-xs">
                                {specialty}
                            </Badge>
                        ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border/50">
                        <a
                            href={`https://github.com/${member.githubUsername}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                            <Github className="w-4 h-4" />
                            <span className="font-mono">@{member.githubUsername}</span>
                        </a>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Code2 className="w-3 h-3" />
              Since {member.joinedDate}
            </span>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}