"use client";

import { motion } from "framer-motion";
import { Heart, Lightbulb, Target, MessageSquare } from "lucide-react";

/**
 * About Page - LaughTech
 * 
 * Features:
 * - Clean layout with generous spacing
 * - Styled Vision card
 * - 4 Community Value cards
 * - 90's retro-tech design elements
 */
export default function About() {
    const values = [
        {
            title: "Respect",
            description: "Kindness is our baseline. We celebrate diversity and maintain a safe space for everyone to learn.",
            icon: <Heart className="w-8 h-8 text-secondary" />,
        },
        {
            title: "Curiosity",
            description: "No question is too basic. We value the 'why' behind the code and encourage endless exploration.",
            icon: <Lightbulb className="w-8 h-8 text-secondary" />,
        },
        {
            title: "Growth",
            description: "We focus on continuous improvement, not perfection. Every bug fixed is a step forward.",
            icon: <Target className="w-8 h-8 text-secondary" />,
        },
        {
            title: "Humor",
            description: "Tech is serious, but learning it doesn't have to be. We keep the vibes light and the laughs frequent.",
            icon: <MessageSquare className="w-8 h-8 text-secondary" />,
        },
    ];

    return (
        <div className="pt-32 pb-24">
            {/* Background Pattern */}
            <div className="fixed inset-0 pixel-grid opacity-30 pointer-events-none -z-10" />

            {/* Hero Section */}
            <section className="max-w-4xl mx-auto px-6 mb-24">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-heading text-4xl md:text-6xl font-bold text-text-main mb-8"
                >
                    About <span className="text-secondary text-glow-secondary">LaughTech</span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-6 text-xl text-text-muted leading-relaxed"
                >
                    <p>
                        LaughTech is a student-driven tech community built for people who want to learn technology without fear, pressure, or ego.
                    </p>
                    <p>
                        We believe learning should be fun, social, and human — just like the early days of tech culture. Whether you&apos;re writing your first line of code or deploying your tenth app, you have a place here.
                    </p>
                </motion.div>
            </section>

            {/* Vision Statement Wrapper */}
            <section className="max-w-6xl mx-auto px-6 mb-32">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative bg-bg-card p-1 md:p-1.5 rounded-[2.5rem] overflow-hidden"
                >
                    {/* Neon Border Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-20" />

                    <div className="relative bg-bg-main p-12 md:p-20 rounded-[2.4rem] text-center border border-white/5">
                        <h2 className="font-heading text-2xl md:text-4xl font-bold text-text-main max-w-2xl mx-auto leading-tight">
                            &quot;Making tech learning <span className="text-primary italic">fun</span>, <span className="text-secondary italic">social</span>, and less <span className="text-accent italic">intimidating</span>.&quot;
                        </h2>

                        {/* Retro decorative element */}
                        <div className="mt-12 flex items-center justify-center gap-2">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="w-1.5 h-1.5 rounded-full bg-secondary/30" />
                            ))}
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Community Values */}
            <section className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
                    <div className="h-1 w-20 bg-primary mx-auto rounded-full glow-primary" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((value, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -6 }}
                            className="bg-bg-card p-8 rounded-[1.5rem] border border-secondary/10 hover:border-secondary/40 transition-all duration-300 group"
                        >
                            <div className="mb-6 p-3 inline-block rounded-xl bg-bg-main border border-secondary/20 group-hover:scale-110 transition-transform">
                                {value.icon}
                            </div>
                            <h3 className="text-xl font-heading font-bold mb-3 text-text-main group-hover:text-secondary transition-colors">
                                {value.title}
                            </h3>
                            <p className="text-text-muted leading-relaxed">
                                {value.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
