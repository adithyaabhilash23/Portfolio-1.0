import { Navbar, Footer } from "@/components/layout";
import { 
  HeroSection, 
  AboutSection, 
  SkillsSection, 
  ProjectsSection,
  ExperienceSection,
  AchievementsSection,
  ContactSection
} from "@/components/sections";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <AchievementsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
