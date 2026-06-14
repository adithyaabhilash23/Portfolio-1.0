"use client";

import { motion, Variants } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import Image from "next/image";

export function HeroSection() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute top-[-10%] left-[-10%] h-[50%] w-[50%] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[50%] w-[50%] rounded-full bg-secondary/20 blur-[120px]" />
        <div className="absolute top-[40%] left-[50%] h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[100px]" />
      </div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial={false}
            animate="visible"
            className="flex flex-col space-y-6 lg:pr-8"
          >
            <motion.div variants={itemVariants} className="inline-flex">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-muted backdrop-blur-sm">
                Software Developer • AI Enthusiast • Startup Builder
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                Adithya
              </span>
              <br />
              Abhilash.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="max-w-xl text-lg text-muted sm:text-xl leading-relaxed"
            >
              Building intelligent systems, immersive digital experiences, and impactful digital products.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-105 active:scale-95"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/resume.pdf"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-white/10 hover:text-white"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
              <div className="hidden sm:flex items-center gap-4 ml-4 pl-4 border-l border-white/10">
                <a
                  href="https://github.com/adithyaabhilash23"
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted transition-colors hover:text-foreground"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/adithya-abhilash-831978379/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted transition-colors hover:text-[#0a66c2]"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:ml-auto order-first lg:order-last"
          >
            {/* Glow behind image */}
            <div className="absolute inset-0 -z-10 rounded-full bg-accent/20 blur-[80px]" />

            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative mx-auto h-[300px] w-[300px] sm:h-[350px] sm:w-[350px] lg:h-[384px] lg:w-[384px] overflow-hidden rounded-[2rem] border border-white/10 bg-card/40 backdrop-blur-sm shadow-2xl"
            >
              <div className="absolute inset-2 overflow-hidden rounded-[1.5rem] bg-muted/20">
                {/* Placeholder Image */}
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
                  alt="Adithya Abhilash"
                  fill
                  sizes="(max-width: 768px) 100vw, 384px"
                  className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500 grayscale hover:grayscale-0"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
