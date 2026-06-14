"use client";

import { motion, Variants } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Mail, Github, Linkedin, FileText, ArrowUpRight } from "lucide-react";

const contactLinks = [
  {
    title: "Email",
    value: "adithyaabhilash01@gmail.com",
    href: "mailto:adithyaabhilash01@gmail.com",
    icon: Mail,
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/in/adithya-abhilash-831978379",
    href: "https://www.linkedin.com/in/adithya-abhilash-831978379/",
    icon: Linkedin,
  },
  {
    title: "GitHub",
    value: "github.com/adithyaabhilash23",
    href: "https://github.com/adithyaabhilash23",
    icon: Github,
  },
  {
    title: "Resume",
    value: "Download PDF",
    href: "/resume.pdf",
    icon: FileText,
  },
];

export function ContactSection() {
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
    <SectionWrapper id="contact" className="relative">
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 h-[300px] w-[600px] rounded-[100%] bg-accent/10 blur-[120px] -z-10" />

      <Container>
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Contact" 
          centered 
        />

        <motion.div
          variants={containerVariants}
          initial={false}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 md:mt-20 max-w-5xl mx-auto"
        >
          {contactLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              variants={itemVariants}
              className="block group"
            >
              <GlassCard hoverEffect className="p-6 h-full flex flex-col items-center text-center relative overflow-hidden">
                <div className="absolute top-4 right-4 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight className="h-5 w-5 text-muted" />
                </div>
                
                <div className="h-14 w-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-accent/10 group-hover:border-accent/20 transition-colors duration-300">
                  <link.icon className="h-6 w-6 text-foreground group-hover:text-accent transition-colors duration-300" />
                </div>
                
                <h3 className="text-lg font-bold text-foreground mb-1">{link.title}</h3>
                <p className="text-sm text-muted break-all">{link.value}</p>
              </GlassCard>
            </motion.a>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}
