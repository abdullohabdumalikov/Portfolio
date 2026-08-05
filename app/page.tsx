import { AboutSection } from "./components/about-section";
import { ContactSection } from "./components/contact-section";
import { CursorGlow } from "./components/cursor-glow";
import { Header } from "./components/header";
import { HeroSection } from "./components/hero-section";
import { PageLoader } from "./components/page-loader";
import { ProjectsSection } from "./components/projects-section";
import { TechnologiesSection } from "./components/technologies-section";

export default function Home() {
  return (
    <>
      <PageLoader />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <main className="figma-page" id="main-content">
        <CursorGlow />
        <Header />
        <HeroSection />
        <AboutSection />
        <TechnologiesSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  );
}
