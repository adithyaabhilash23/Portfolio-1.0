import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, children, hoverEffect = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-2xl border border-white/10 bg-card/40 backdrop-blur-md",
          "shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]",
          hoverEffect && "transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_0_rgba(59,130,246,0.1)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";
