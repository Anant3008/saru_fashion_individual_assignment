import { useEffect } from "react";
import { MessageCircle } from "lucide-react";
import saruLogo from "@/imports/saru_fashion.jpg";
import { PHONE } from "./content/constants";

import { NavBar } from "./components/sections/NavBar";
import { HeroSection } from "./components/sections/HeroSection";
import { TrustBar } from "./components/sections/TrustBar";
import { AboutSection } from "./components/sections/AboutSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { GallerySection } from "./components/sections/GallerySection";
import { ProcessSection } from "./components/sections/ProcessSection";
import { TestimonialsSection } from "./components/sections/TestimonialsSection";
import { ContactSection } from "./components/sections/ContactSection";
import { Footer } from "./components/sections/Footer";

export default function App() {
  useEffect(() => {
    document.title = "Saru's Fashion Studio | Custom Blouses in Kondapur";
    const favicon = document.querySelector<HTMLLinkElement>("link[rel='icon']") ?? document.head.appendChild(document.createElement("link"));
    favicon.rel = "icon";
    favicon.href = saruLogo;
  }, []);

  const navigateTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to main content</a>
      <NavBar onNavigate={navigateTo} />
      <main id="main">
        <HeroSection onNavigate={navigateTo} />
        <TrustBar />
        <AboutSection />
        <ServicesSection />
        <GallerySection />
        <ProcessSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <a className="whatsapp-fab" href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer" aria-label="Chat with Saru's Fashion Studio on WhatsApp">
        <MessageCircle aria-hidden="true" />
      </a>
    </div>
  );
}
