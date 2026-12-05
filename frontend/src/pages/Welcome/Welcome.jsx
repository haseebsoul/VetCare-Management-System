import { useEffect } from "react";
import LandingNav from "../../components/landing/LandingNav/LandingNav";
import HeroSection from "../../components/landing/HeroSection/HeroSection";
import PlatformOverview from "../../components/landing/PlatformOverview/PlatformOverview";
import ProductShowcase from "../../components/landing/ProductShowcase/ProductShowcase";
import InventoryShowcase from "../../components/landing/InventoryShowcase/InventoryShowcase";
import BatchStory from "../../components/landing/BatchStory/BatchStory";
import OperationsShowcase from "../../components/landing/OperationsShowcase/OperationsShowcase";
import InsightsShowcase from "../../components/landing/InsightsShowcase/InsightsShowcase";
import FinalCTA from "../../components/landing/FinalCTA/FinalCTA";
import LandingFooter from "../../components/landing/LandingFooter/LandingFooter";
import "./Welcome.css";

export default function Welcome() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "VetCare — Veterinary Shop Management";
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <div className="welcome-page">
      <LandingNav />
      <main>
        <HeroSection />
        <PlatformOverview />
        <ProductShowcase />
        <InventoryShowcase />
        <BatchStory />
        <OperationsShowcase />
        <InsightsShowcase />
        <FinalCTA />
      </main>
      <LandingFooter />
    </div>
  );
}
