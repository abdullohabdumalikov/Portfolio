import { AboutSection } from "./components/about-section";
import { ContactSection } from "./components/contact-section";
import { Header } from "./components/header";
import { HeroSection } from "./components/hero-section";
import { ProcessSection } from "./components/process-section";
import { SiteFooter } from "./components/site-footer";
import { StackSection } from "./components/stack-section";
import { WorkSection } from "./components/work-section";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ProcessSection />
        <StackSection />
        <WorkSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
