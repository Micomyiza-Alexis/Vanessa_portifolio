import { useEffect } from 'react';
import AboutSection from '../sections/AboutSection';
import ContactSection from '../sections/ContactSection';
import Footer from '../sections/Footer';
import HeroSection from '../sections/HeroSection';
import PortfolioSection from '../sections/PortfolioSection';
import ServicesSection from '../sections/ServicesSection';
import SkillsSection from '../sections/SkillsSection';
import StatsSection from '../sections/StatsSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import Navbar from '../components/Navbar';

export default function HomePage() {
  useEffect(() => {
    document.title = 'Vanessa | Graphic Designer Portfolio';
  }, []);

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-matte text-white">
      <div className="pointer-events-none absolute inset-0 bg-radial-soft opacity-90" />
      <Navbar />
      <main id="home" className="relative">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <PortfolioSection />
        <ServicesSection />
        <TestimonialsSection />
        <StatsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
