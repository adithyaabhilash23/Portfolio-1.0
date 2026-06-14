"use client";

import { cn } from "@/lib/utils";
import { HTMLMotionProps, motion } from "framer-motion";

export interface SectionHeadingProps extends HTMLMotionProps<"h2"> {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeading({ className, title, subtitle, centered = false, ...props }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16", centered && "text-center", className)}>
      {subtitle && (
        <motion.span 
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-secondary font-display font-medium tracking-wider uppercase text-sm mb-3 block"
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2 
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-4xl lg:text-5xl font-display font-bold tracking-tight text-foreground"
        {...props}
      >
        {title}
      </motion.h2>
    </div>
  );
}
