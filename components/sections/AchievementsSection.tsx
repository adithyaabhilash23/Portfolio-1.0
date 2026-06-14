"use client";

import { motion, Variants } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Trophy, Star, Shield, Award } from "lucide-react";

const achievements = [
  {
    title: "RIVOX Ecosystem",
    description: "Successfully architected and integrated a multi-platform intelligent accident detection system spanning mobile, backend, and AI models.",
    icon: Trophy,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20"
  },
  {
    title: "IEEE Research",
    description: "Active contributor to research efforts, exploring cutting-edge applications of deep learning and computer vision.",
    icon: Award,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/20"
  },
  {
    title: "AI & Computer Vision",
    description: "Developed production-ready Bi-LSTM and YOLOv8 models for real-time video analysis and event recognition.",
    icon: Star,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20"
  },
  {
    title: "Full-Stack Engineering",
    description: "Built scalable web architectures and robust APIs using modern frameworks like Next.js, Flask, and React.",
    icon: Shield,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20"
  },
];

export function AchievementsSection() {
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
    <SectionWrapper id="achievements" className="relative">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-secondary/5 blur-[120px] -z-10" />

      <Container>
        <SectionHeading 
          title="Achievements" 
          subtitle="Milestones" 
          centered 
        />

        <motion.div
          variants={containerVariants}
          initial={false}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 md:mt-20"
        >
          {achievements.map((achievement, index) => (
            <motion.div key={index} variants={itemVariants}>
              <GlassCard hoverEffect className="h-full p-8 flex flex-col items-start group">
                <div className={`mb-6 p-4 rounded-2xl ${achievement.bg} ${achievement.border} border transition-transform duration-300 group-hover:scale-110`}>
                  <achievement.icon className={`h-8 w-8 ${achievement.color}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{achievement.title}</h3>
                <p className="text-muted leading-relaxed">
                  {achievement.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}
