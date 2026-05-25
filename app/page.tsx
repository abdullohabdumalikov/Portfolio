import { AboutSection } from "./components/about-section";
import { ContactSection } from "./components/contact-section";
import { CursorGlow } from "./components/cursor-glow";
import { Header } from "./components/header";
import { HeroSection } from "./components/hero-section";
import { ProjectsSection } from "./components/projects-section";
import { TechnologiesSection } from "./components/technologies-section";

export default function Home() {
  return (
    <main className="figma-page">
      <CursorGlow />
      <Header />
      <HeroSection />
      <AboutSection />
      <TechnologiesSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
