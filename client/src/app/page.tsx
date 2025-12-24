import Navbar from "@/components/user/Navbar";
import HeroSection from "@/components/user/HeroSection";
import FeaturesSection from "@/components/user/FeaturesSection";
import BenefitsSection from "@/components/user/BenefitsSection";
import CTASection from "@/components/user/CTASection";
import Footer from "@/components/user/Footer";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <BenefitsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default LandingPage;
