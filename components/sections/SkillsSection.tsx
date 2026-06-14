"use client";

import { motion, Variants } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const skillCategories = [
  {
    title: "Languages",
    skills: ["Java", "Python", "JavaScript", "C++", "HTML/CSS"],
  },
  {
    title: "Frameworks",
    skills: ["React", "Next.js", "Flutter", "Flask"],
  },
  {
    title: "Tools",
    skills: ["Git", "VS Code", "Android Studio"],
  },
  {
    title: "AI & Computer Vision",
    skills: ["YOLOv8", "OpenCV"],
  },
];

export function SkillsSection() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <SectionWrapper id="skills" className="relative">
      {/* Background Glow Effect */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-secondary/5 blur-[120px] -z-10" />

      <Container>
        <SectionHeading title="Technical Skills" subtitle="My Toolkit" centered />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-16">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={containerVariants}
              initial={false}
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="flex flex-col h-full"
            >
              <GlassCard 
                hoverEffect 
                className="p-8 h-full relative group transition-all duration-500 hover:border-accent/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]"
              >
                <h3 className="text-2xl font-display font-semibold text-foreground mb-8 pb-4 border-b border-white/5">
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-4">
                  {category.skills.map((skill) => (
                    <motion.div key={skill} variants={itemVariants}>
                      <span className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-accent/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] cursor-default hover:-translate-y-0.5">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
