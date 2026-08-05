import React, { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ServicesSection } from "./components/ServicesSection";
import { ProcessSection } from "./components/ProcessSection";
import { VelocityGallery } from "./components/VelocityGallery";
import { WhyOnePerson } from "./components/WhyOnePerson";
import { FaqSection } from "./components/FaqSection";
import { ContactBanner } from "./components/ContactBanner";
import { Footer } from "./components/Footer";
import { ContactModal } from "./components/ContactModal";
import { SmoothScroll } from "./components/SmoothScroll";
import { LoadingScreen } from "./components/LoadingScreen";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleOpenContact = () => setIsContactOpen(true);
  const handleCloseContact = () => setIsContactOpen(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-white selection:text-black antialiased">
      {/* 3D Cinematic Opening Loading Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Smooth Inertia Scrolling */}
      <SmoothScroll />

      {/* Navigation Header */}
      <Header
        onOpenContact={handleOpenContact}
        onNavigateHome={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />

      <main>
        {/* Hero Section */}
        <Hero onOpenContact={handleOpenContact} />

        {/* What I Do - Services Section */}
        <div id="services">
          <ServicesSection onOpenContact={handleOpenContact} />
        </div>

        {/* How I Work - Process Pipeline */}
        <div id="process">
          <ProcessSection />
        </div>

        {/* Velocity Gallery Showcase Carousel */}
        <div id="gallery">
          <VelocityGallery onOpenContact={handleOpenContact} />
        </div>

        {/* Why One Person - Solo Advantage */}
        <div id="advantage">
          <WhyOnePerson onOpenContact={handleOpenContact} />
        </div>

        {/* Questions You Might Have - FAQ */}
        <div id="faq">
          <FaqSection />
        </div>

        {/* Contact CTA Banner */}
        <div id="contact">
          <ContactBanner onOpenContact={handleOpenContact} />
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Direct Contact Modal */}
      <ContactModal isOpen={isContactOpen} onClose={handleCloseContact} />
    </div>
  );
}


