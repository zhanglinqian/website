import { Link } from 'react-router-dom';
import { Terminal, Github, MessageCircle } from 'lucide-react';

const footerLinks = {
    explore: [
        { name: 'All Projects', path: '/explore' },
        { name: 'Web Development', path: '/explore?category=web-dev' },
        { name: 'Data Science', path: '/explore?category=data-science' },
        { name: 'DevOps', path: '/explore?category=devops' },
    ],
    community: [
        { name: 'About Us', path: '/community' },
        { name: 'Board Members', path: '/community#board' },
        { name: 'Contributors', path: '/contributors' },
        { name: 'Code of Conduct', path: '/community#conduct' },
    ],
    resources: [
        { name: 'Getting Started', path: '/docs/getting-started' },
        { name: 'Contributing Guide', path: '/docs/contributing' },
    ],
};

const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com/bergencc' },
    { name: 'Discord', icon: MessageCircle, href: 'https://discord.gg/bergencc' },
];

export function Footer() {
    return (
        <footer className="border-t border-border/50 bg-background/50 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-2">
                        <Link to="/" className="flex items-center gap-3 mb-4">
                            <div className="w-9 h-9 rounded-lg bg-linear-to-br from-primary to-secondary flex items-center justify-center">
                                <Terminal className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-display font-bold text-lg tracking-wider">BOSF</span>
                        </Link>
                        <p className="text-sm text-muted-foreground mb-6 max-w-xs">
                            BergenCC OpenSource Foundation. Empowering student innovation through collaborative, open projects.
                        </p>
                        <div className="flex items-center gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-lg border border-border bg-muted/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                                    aria-label={social.name}
                                >
                                    <social.icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Explore</h4>
                        <ul className="space-y-3">
                            {footerLinks.explore.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Community */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Community</h4>
                        <ul className="space-y-3">
                            {footerLinks.community.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Resources</h4>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} BergenCC OpenSource Foundation. Built by students, for the world.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link to="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                            Privacy
                        </Link>
                        <Link to="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                            Terms
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}