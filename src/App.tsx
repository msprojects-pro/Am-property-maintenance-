import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileFloatingActions } from './components/MobileFloatingActions';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A243F]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={setSelectedService} />
        <WhyChooseUsSection />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer />
      <MobileFloatingActions />
    </div>
  );
}
