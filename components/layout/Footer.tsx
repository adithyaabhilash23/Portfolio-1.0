import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-background" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[100px] w-[300px] rounded-full bg-accent/5 blur-[80px] -z-10" />
      
      <Container>
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <h2 className="text-2xl font-display font-bold text-foreground">
            Adithya Abhilash
          </h2>
          <p className="text-muted text-sm sm:text-base">
            Software Developer • AI Enthusiast • Startup Builder
          </p>
          <div className="pt-8">
            <p className="text-muted/60 text-xs sm:text-sm">
              &copy; 2026 Adithya Abhilash. All Rights Reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
