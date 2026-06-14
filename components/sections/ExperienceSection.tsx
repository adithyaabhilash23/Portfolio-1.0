"use client";

import { motion, Variants } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Briefcase, GraduationCap, Code, Rocket } from "lucide-react";

const experiences = [
  {
    title: "B.Tech Computer Science Engineering",
    organization: "FISAT",
    date: "2022 - Present",
    description: "Pursuing a comprehensive curriculum focusing on algorithms, data structures, artificial intelligence, and modern software engineering practices.",
    icon: GraduationCap,
  },
  {
    title: "RIVOX Ecosystem Development",
    organization: "Independent Project",
    date: "2023 - Present",
    description: "Architected and developed a full-stack AI-powered accident detection system featuring a Flask backend, YOLOv8/Bi-LSTM models, and a Flutter mobile application.",
    icon: Briefcase,
  },
  {
    title: "AI & Computer Vision Projects",
    organization: "Research & Development",
    date: "2023 - Present",
    description: "Conducted extensive research and implemented computer vision models for real-time object detection and anomaly recognition.",
    icon: Code,
  },
  {
    title: "Startup Exploration",
    organization: "Entrepreneurship",
    date: "2024 - Present",
    description: "Building scalable digital products and exploring viable business models at the intersection of AI and Health-Tech.",
    icon: Rocket,
  },
];

export function ExperienceSection() {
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
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <SectionWrapper id="experience" className="relative">
      {/* Background elements */}
      <div className="absolute left-0 top-1/3 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px] -z-10" />

      <Container>
        <SectionHeading 
          title="Experience" 
          subtitle="My Journey" 
          centered 
        />

        <motion.div
          variants={containerVariants}
          initial={false}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative mx-auto max-w-4xl mt-12 md:mt-20"
        >
          {/* Vertical Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-white/10 to-transparent md:left-1/2 md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative flex flex-col md:flex-row items-center justify-between mb-12 last:mb-0 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-white/10 bg-background shadow-[0_0_15px_rgba(59,130,246,0.3)] z-10">
                <exp.icon className="h-4 w-4 text-accent" />
              </div>

              {/* Content Card */}
              <div className={`w-full pl-20 md:w-5/12 md:pl-0 ${index % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                <GlassCard hoverEffect className="p-6">
                  <span className="inline-block px-3 py-1 mb-4 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20">
                    {exp.date}
                  </span>
                  <h3 className="text-xl font-bold text-foreground mb-1">{exp.title}</h3>
                  <p className="text-sm font-medium text-secondary mb-3">{exp.organization}</p>
                  <p className="text-muted leading-relaxed text-sm">
                    {exp.description}
                  </p>
                </GlassCard>
              </div>
              
              {/* Empty space for alternate layout */}
              <div className="hidden md:block w-5/12" />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}
