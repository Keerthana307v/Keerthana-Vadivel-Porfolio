import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingSocials from "@/components/FloatingSocials";

const Index = () => {
  return (
    <div className="min-h-screen noise-bg" style={{ background: "#0B0B0F" }}>
      <Navbar />
      <HeroSection />
      <div className="gradient-divider" />
      <AboutSection />
      <div className="gradient-divider" />
      <ProjectsSection />
      <div className="gradient-divider" />
      <SkillsSection />
      <div className="gradient-divider" />
      <ServicesSection />
      <div className="gradient-divider" />
      <TestimonialsSection />
      <div className="gradient-divider" />
      <ContactSection />
      <Footer />
      <FloatingSocials />
    </div>
  );
};

export default Index;
