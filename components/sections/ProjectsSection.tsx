"use client";

import { motion, Variants } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { ExternalLink, Github } from "lucide-react";

export function ProjectsSection() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <SectionWrapper id="projects" className="relative">
      {/* Subtle Background Glow */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-accent/5 blur-[150px] -z-10" />

      <Container>
        <div className="flex flex-col mb-12 md:mb-16">
          <SectionHeading 
            title="Featured Projects" 
            subtitle="Portfolio" 
            className="mb-4 md:mb-6"
          />
          <motion.p 
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            A selection of projects showcasing AI, Full Stack Development, and modern software engineering.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial={false}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
        >
          {/* Hero Project (RIVOX Backend) */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <GlassCard 
              hoverEffect 
              className="group relative overflow-hidden p-8 lg:p-12 border-accent/20 hover:border-accent/50 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)] transition-all duration-500"
            >
              {/* Gradient Accent Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
              
              <div className="relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-12 items-start lg:items-center">
                <div className="flex-1 space-y-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                    </span>
                    Featured Project
                  </div>

                  <div>
                    <h3 className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-4 group-hover:text-accent transition-colors duration-300">
                      RIVOX Backend
                    </h3>
                    <p className="text-muted text-lg leading-relaxed max-w-3xl">
                      An AI-powered accident detection backend built using Python, Flask, YOLOv8, OpenCV, and Bi-LSTM. The system detects road accidents in real time and provides intelligent event analysis.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {["Python", "Flask", "YOLOv8", "OpenCV", "Bi-LSTM"].map((tech) => (
                      <span key={tech} className="rounded-md bg-white/5 px-3 py-1.5 text-sm font-medium text-foreground border border-white/10 backdrop-blur-sm">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 pt-6 border-t border-white/5">
                    <a href="#" className="flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors">
                      <Github className="h-5 w-5" />
                      <span>Source Code</span>
                    </a>
                    <a href="#" className="flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors">
                      <ExternalLink className="h-5 w-5" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Project 2 (RIVOX Mobile App) */}
          <motion.div variants={itemVariants}>
            <GlassCard 
              hoverEffect 
              className="group h-full p-8 flex flex-col relative overflow-hidden transition-all duration-500 hover:border-secondary/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-2xl font-display font-bold text-foreground mb-3 group-hover:text-secondary transition-colors duration-300">
                  RIVOX Mobile App
                </h3>
                <p className="text-muted leading-relaxed mb-8 flex-1">
                  Flutter application integrated with Firebase for delivering accident alerts and user interaction.
                </p>

                <div className="space-y-6 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {["Flutter", "Firebase"].map((tech) => (
                      <span key={tech} className="rounded-md bg-white/5 px-3 py-1.5 text-sm font-medium text-foreground border border-white/10">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 pt-6 border-t border-white/5">
                    <a href="#" className="flex items-center gap-2 text-sm font-medium text-muted hover:text-secondary transition-colors">
                      <Github className="h-4 w-4" />
                      <span>Source Code</span>
                    </a>
                    <a href="#" className="flex items-center gap-2 text-sm font-medium text-muted hover:text-secondary transition-colors">
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Project 3 (RIVOX Website) */}
          <motion.div variants={itemVariants}>
            <GlassCard 
              hoverEffect 
              className="group h-full p-8 flex flex-col relative overflow-hidden transition-all duration-500 hover:border-accent/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-2xl font-display font-bold text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                  RIVOX Website
                </h3>
                <p className="text-muted leading-relaxed mb-8 flex-1">
                  Modern React and TypeScript website created for the RIVOX ecosystem.
                </p>

                <div className="space-y-6 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {["React", "TypeScript"].map((tech) => (
                      <span key={tech} className="rounded-md bg-white/5 px-3 py-1.5 text-sm font-medium text-foreground border border-white/10">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 pt-6 border-t border-white/5">
                    <a href="#" className="flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors">
                      <Github className="h-4 w-4" />
                      <span>Source Code</span>
                    </a>
                    <a href="#" className="flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors">
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}
