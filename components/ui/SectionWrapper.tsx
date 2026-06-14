import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  id?: string;
}

export function SectionWrapper({ className, children, id, ...props }: SectionWrapperProps) {
  return (
    <section 
      id={id}
      className={cn("py-16 md:py-24 lg:py-32 overflow-hidden", className)} 
      {...props}
    >
      {children}
    </section>
  );
}
