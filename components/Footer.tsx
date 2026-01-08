"use client";

import Link from "next/link";
import { Twitter, Github, Linkedin, MessageCircle } from "lucide-react";

/**
 * Global Footer Component
 * 
 * Features:
 * - Logo and tagline
 * - Navigation links
 * - Social media placeholders
 * - 90's retro-tech styling (thin pixel border)
 */
export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-bg-main border-t border-secondary/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Logo & Tagline */}
                    <div className="space-y-4">
                        <Link href="/" className="font-heading text-2xl font-bold text-text-main">
                            LaughTech
                        </Link>
                        <p className="text-text-muted max-w-xs">
                            Where tech meets laughter. A student-driven community focused on fun, social learning.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="space-y-4">
                        <h4 className="font-heading text-lg font-bold">Navigation</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-text-muted hover:text-secondary transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-text-muted hover:text-secondary transition-colors">
                                    About
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div className="space-y-4">
                        <h4 className="font-heading text-lg font-bold">Connect</h4>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-bg-card rounded-lg border border-secondary/10 hover:border-secondary transition-all text-text-muted hover:text-secondary">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-bg-card rounded-lg border border-secondary/10 hover:border-secondary transition-all text-text-muted hover:text-secondary">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-bg-card rounded-lg border border-secondary/10 hover:border-secondary transition-all text-text-muted hover:text-secondary">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-bg-card rounded-lg border border-secondary/10 hover:border-secondary transition-all text-text-muted hover:text-secondary">
                                <MessageCircle className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-secondary/5 text-sm text-text-muted">
                    <p>© {currentYear} LaughTech Community. No pressure, just build.</p>
                    <div className="mt-4 md:mt-0 flex gap-6">
                        <a href="#" className="hover:text-text-main">Privacy Policy</a>
                        <a href="#" className="hover:text-text-main">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
