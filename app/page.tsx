"use client";

import { motion } from "framer-motion";
import { Users, Code2, Smile, Coffee } from "lucide-react";

/**
 * Home Page - LaughTech
 * 
 * Sections:
 * 1. Hero
 * 2. Features (4 cards)
 * 3. Community Proof
 */
export default function Home() {
  const features = [
    {
      title: "Learn Together",
      description: "Join study groups and collaborative sessions where everyone helps each other master new skills.",
      icon: <Users className="w-8 h-8 text-secondary" />,
    },
    {
      title: "Build Real Projects",
      description: "Move beyond tutorials by shipping real-world applications with a team of like-minded builders.",
      icon: <Code2 className="w-8 h-8 text-secondary" />,
    },
    {
      title: "Beginner-Friendly Culture",
      description: "No elitism here. We celebrate every small win and make room for questions of all levels.",
      icon: <Smile className="w-8 h-8 text-secondary" />,
    },
    {
      title: "Tech Without Pressure",
      description: "Learn at your own pace. Our community is focused on the joy of creation, not just the hustle.",
      icon: <Coffee className="w-8 h-8 text-secondary" />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pixel-grid" />

        {/* Soft neon glow orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(244, 196, 48, 0.4) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(56, 189, 248, 0.4) 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, transparent 70%)" }}
        />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-text-main mb-6 leading-tight"
          >
            Where{" "}
            <span className="text-primary text-glow-primary">Tech</span>
            {" "}Meets{" "}
            <span className="text-secondary text-glow-secondary">Laughter</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="font-body text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            A fun, beginner-friendly tech community inspired by 90&apos;s tech culture — learn, build, and grow without pressure.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          >
            <a
              href="#"
              className="
                inline-block
                bg-primary text-bg-main 
                px-8 py-4 
                rounded-xl 
                font-body font-bold text-lg
                transition-all duration-300
                glow-pulse-hover
                hover:scale-105
                shadow-[0_0_20px_rgba(244,196,48,0.3)]
              "
            >
              Join WhatsApp Community
            </a>
          </motion.div>

          {/* Decorative retro element */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-16 flex items-center justify-center gap-3"
          >
            <div className="w-2 h-2 rounded-full bg-primary opacity-60" />
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-secondary to-transparent opacity-40" />
            <div className="w-2 h-2 rounded-full bg-secondary opacity-60" />
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-40" />
            <div className="w-2 h-2 rounded-full bg-accent opacity-60" />
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section className="relative py-24 bg-bg-main overflow-hidden">
        <div className="absolute inset-0 dotted-pattern opacity-50" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <motion.h2
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-3xl md:text-4xl font-bold mb-4"
            >
              What Makes <span className="text-secondary">LaughTech</span> Different
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-text-muted text-lg max-w-2xl mx-auto"
            >
              Not just another tech group — a place to actually grow.
            </motion.p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  y: -6,
                  boxShadow: "0 10px 30px rgba(168, 85, 247, 0.15)",
                }}
                className="group relative bg-bg-card p-8 rounded-[16px] border border-secondary/10 hover:border-accent/40 transition-all duration-300 overflow-hidden"
              >
                {/* Subtle pixel border effect */}
                <div className="absolute inset-0 border border-white/5 pointer-events-none rounded-[16px]" />
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-secondary/30" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-secondary/30" />

                <div className="mb-6 p-3 inline-block rounded-lg bg-bg-main border border-secondary/20">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-heading font-bold mb-3 text-text-main group-hover:text-secondary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. COMMUNITY PROOF SECTION */}
      <section className="relative py-24 bg-bg-main border-y border-secondary/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex-1"
            >
              <h2 className="font-heading text-5xl md:text-7xl font-bold text-primary mb-4 text-glow-primary">
                Growing Community
              </h2>
              <p className="text-text-muted text-xl md:text-2xl font-medium">
                Students and developers learning together every day.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 max-w-md bg-bg-card p-8 rounded-2xl border-l-4 border-primary/50 relative"
            >
              {/* Retro divider decoration */}
              <div className="absolute -top-1 left-4 right-4 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />

              <p className="text-text-main text-lg italic leading-relaxed mb-6">
                &quot;LaughTech is the first community I joined where I didn&apos;t feel intimidated to ask a basic question. The vibes are unmatched!&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary/20 border border-secondary/40 flex items-center justify-center font-bold text-secondary">
                  A
                </div>
                <div>
                  <p className="font-heading font-bold text-text-main">Aryan K.</p>
                  <p className="text-text-muted text-sm">Computer Science Student</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Retro Divider */}
          <div className="mt-20 h-px w-full bg-gradient-to-r from-transparent via-secondary/30 to-transparent relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-bg-main border border-secondary flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-secondary glow-secondary" />
            </div>
          </div>
        </div>
      </section>
      {/* 4. FINAL CTA SECTION */}
      <section className="relative py-24 bg-bg-main overflow-hidden">
        {/* Decorative background glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px] pointer-events-none"
          style={{ background: "radial-gradient(circle, var(--primary) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-bg-card p-12 md:p-20 rounded-[2rem] border border-secondary/10 shadow-2xl overflow-hidden relative"
          >
            {/* Corner retro accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/30 rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/30 rounded-br-2xl" />

            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-8 leading-tight">
              Ready to Learn Tech <br />
              <span className="text-primary">the Fun Way?</span>
            </h2>

            <p className="text-text-muted text-lg md:text-xl mb-12 max-w-xl mx-auto">
              Join our WhatsApp community today and start building with a support system that actually values your growth.
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="#"
                className="
                  inline-block
                  bg-primary text-bg-main 
                  px-10 py-5 
                  rounded-2xl 
                  font-body font-bold text-xl
                  transition-all duration-300
                  glow-pulse-hover
                  shadow-[0_0_30px_rgba(244,196,48,0.4)]
                "
              >
                Join WhatsApp Community
              </a>
            </motion.div>

            {/* Retro dots pattern overlay */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 opacity-20">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-secondary" />
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
