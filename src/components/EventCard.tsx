import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Users, Video, ArrowRight } from 'lucide-react';
import type { Event } from '@/data/types';
import { motion } from 'framer-motion';

interface EventCardProps {
    event: Event;
    index?: number;
}

const typeConfig = {
    'hackathon': { label: 'Hackathon', color: 'bg-primary/20 text-primary border-primary/30' },
    'workshop': { label: 'Workshop', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
    'meetup': { label: 'Meetup', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    'talk': { label: 'Tech Talk', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
    'conference': { label: 'Conference', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
};

export function EventCard({ event, index = 0 }: EventCardProps) {
    const type = typeConfig[event.type];
    const eventDate = new Date(event.date);
    const day = eventDate.getDate();
    const month = eventDate.toLocaleString('default', { month: 'short' }).toUpperCase();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
        >
            <Card className="group hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                <CardHeader className="pb-3">
                    <div className="flex gap-4">
                        {/* Date Block */}
                        <div className="shrink-0 w-16 h-16 rounded-lg bg-linear-to-br from-primary/20 to-secondary/20 border border-primary/30 flex flex-col items-center justify-center">
                            <span className="text-2xl font-bold text-primary">{day}</span>
                            <span className="text-xs font-mono text-muted-foreground">{month}</span>
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                                <Badge className={type.color}>
                                    {type.label}
                                </Badge>
                                {event.isVirtual && (
                                    <Badge variant="secondary" className="flex items-center gap-1">
                                        <Video className="w-3 h-3" />
                                        Virtual
                                    </Badge>
                                )}
                            </div>
                            <CardTitle className="truncate group-hover:text-primary transition-colors text-lg">
                                {event.title}
                            </CardTitle>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {event.description}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4 text-primary/60" />
                            <span>{event.time} • {event.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4 text-primary/60" />
                            <span className="truncate">{event.location}</span>
                        </div>
                    </div>

                    {event.capacity && (
                        <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Users className="w-4 h-4" />
                    {event.registered || 0} / {event.capacity} registered
                </span>
                                <span className="text-primary font-medium">
                  {Math.round(((event.registered || 0) / event.capacity) * 100)}%
                </span>
                            </div>
                            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-linear-to-r from-primary to-primary/60 rounded-full transition-all duration-500"
                                    style={{ width: `${((event.registered || 0) / event.capacity) * 100}%` }}
                                />
                            </div>
                        </div>
                    )}

                    <div className="flex flex-wrap gap-2 mb-4">
                        {event.topics.slice(0, 3).map((topic) => (
                            <Badge key={topic} variant="default" className="text-xs">
                                {topic}
                            </Badge>
                        ))}
                    </div>

                    {event.registrationUrl ? (
                        <Button className="w-full group/btn" asChild>
                            <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                                Register Now
                                <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                            </a>
                        </Button>
                    ) : (
                        <Button variant="outline" className="w-full">
                            Learn More
                        </Button>
                    )}
                </CardContent>
            </Card>
        </motion.div>
    );
}