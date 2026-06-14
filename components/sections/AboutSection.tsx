"use client";

import { motion, Variants } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { GraduationCap, Sparkles, Target } from "lucide-react";

export function AboutSection() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <SectionWrapper id="about" className="relative">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px] -z-10" />
      
      <Container>
        <SectionHeading title="About Me" subtitle="Who I Am" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial={false}
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col space-y-6"
          >
            <motion.p variants={itemVariants} className="text-lg text-muted md:text-xl leading-relaxed">
              I am a Full-Stack Developer, AI enthusiast, and startup builder currently pursuing Computer Science Engineering at Federal Institute of Science and Technology (FISAT).
            </motion.p>
            <motion.p variants={itemVariants} className="text-lg text-muted md:text-xl leading-relaxed">
              I enjoy building intelligent systems, immersive experiences, and impactful digital products.
            </motion.p>
            
            <motion.div variants={itemVariants} className="pt-4">
              <h3 className="text-foreground font-display font-semibold mb-4 text-xl">Interests</h3>
              <ul className="grid grid-cols-2 gap-4 text-muted">
                <li className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" /> 
                  <span>Artificial Intelligence</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" /> 
                  <span>Health-Tech</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" /> 
                  <span>Full Stack Development</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" /> 
                  <span>Game Development</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" /> 
                  <span>Startup Building</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Cards Content */}
          <motion.div
            variants={containerVariants}
            initial={false}
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 gap-6"
          >
            <motion.div variants={itemVariants}>
              <GlassCard hoverEffect className="p-6 md:p-8 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <GraduationCap className="h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-display font-semibold text-foreground mb-1">Education</h4>
                    <p className="text-foreground/90 font-medium text-sm mb-1">B.Tech Computer Science Engineering</p>
                    <p className="text-muted text-sm leading-relaxed">Federal Institute of Science and Technology</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            <motion.div variants={itemVariants}>
              <GlassCard hoverEffect className="p-6 md:p-8 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                    <Sparkles className="h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-display font-semibold text-foreground mb-1">Interests</h4>
                    <p className="text-muted text-sm leading-relaxed mt-2">
                      AI • Health-Tech • Games • Startups
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            <motion.div variants={itemVariants}>
              <GlassCard hoverEffect className="p-6 md:p-8 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-foreground">
                    <Target className="h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-display font-semibold text-foreground mb-1">Focus</h4>
                    <p className="text-muted text-sm leading-relaxed mt-2">
                      Building products with modern technologies and solving real-world problems.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
