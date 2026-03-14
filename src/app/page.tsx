import Header from "@/components/Header";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Solution from "@/components/sections/Solution";
import ProductFeatures from "@/components/sections/ProductFeatures";
import AIEngineSection from "@/components/sections/AIEngineSection";
import DemoSection from "@/components/sections/DemoSection";
import SeedLibrary from "@/components/sections/SeedLibrary";
import MarketOpportunity from "@/components/sections/MarketOpportunity";
import FounderStory from "@/components/sections/FounderStory";
import InvestorCTA from "@/components/sections/InvestorCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <ProductFeatures />
        <AIEngineSection />
        <DemoSection />
        <SeedLibrary />
        <MarketOpportunity />
        <FounderStory />
        <InvestorCTA />
      </main>
      <Footer />
    </>
  );
}
