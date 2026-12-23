import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ClaudeCodeSection } from "@/components/ClaudeCodeSection";
import { TechSection } from "@/components/TechSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { DiagnosisSection } from "@/components/DiagnosisSection";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
// import { WelcomePopup } from "@/components/WelcomePopup";
import { ServicesPopup } from "@/components/ServicesPopup";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* <WelcomePopup /> */}
      <ServicesPopup />
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <ClaudeCodeSection />
        <TechSection />
        <PortfolioSection />
        <DiagnosisSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

