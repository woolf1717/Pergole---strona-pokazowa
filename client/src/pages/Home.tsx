/*
 * DESIGN: Industrial Elegance — Dark premium theme
 * Color: Deep black #0A0A0A bg, gold accents, warm wood tones
 * Typography: Playfair Display (headings) + Source Sans 3 (body)
 * Layout: Full-bleed hero, alternating sections, asymmetric grids
 */
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import RealizationsSection from "@/components/RealizationsSection";
import ProcessSection from "@/components/ProcessSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import PricingSection from "@/components/PricingSection";
import TestimonialSection from "@/components/TestimonialSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <RealizationsSection />
      <ProcessSection />
      <CapabilitiesSection />
      <PricingSection />
      <TestimonialSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
