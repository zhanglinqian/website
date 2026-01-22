import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Terminal, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'Events', path: '/events' },
    { name: 'Community', path: '/community' },
];

export function Header() {
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="relative">
                            <div className="w-9 h-9 rounded-lg bg-linear-to-br from-primary to-secondary flex items-center justify-center">
                                <Terminal className="w-5 h-5 text-white" />
                            </div>
                            <div className="absolute inset-0 rounded-lg bg-primary/30 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <span className="font-display font-bold text-lg tracking-wider">
              <span className="text-foreground">BOSF</span>
            </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`nav-link text-sm font-medium ${
                                    location.pathname === link.path ? 'active' : ''
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <div className="hidden md:flex items-center gap-4">
                        <Button variant="outline" size="sm" asChild>
                            <a href="https://github.com/bergencc" target="_blank" rel="noopener noreferrer">
                                GitHub
                            </a>
                        </Button>
                        <Button size="sm">
                            <a href="https://discord.com/bergencc" target="_blank" rel="noopener noreferrer">
                                Join Community
                            </a>
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl"
                    >
                        <nav className="flex flex-col p-4 gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                                        location.pathname === link.path
                                            ? 'bg-primary/10 text-primary'
                                            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                                    }`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
                                <Button variant="outline" size="sm" className="w-full" asChild>
                                    <a href="https://github.com/bergencc" target="_blank" rel="noopener noreferrer">
                                        GitHub
                                    </a>
                                </Button>
                                <Button size="sm" className="w-full">
                                    <a href="https://discord.com/bergencc" target="_blank" rel="noopener noreferrer">
                                        Join Community
                                    </a>
                                </Button>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}