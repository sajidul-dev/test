import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { HowItWorks } from './components/HowItWorks';
import { ChallengeTypes } from './components/ChallengeTypes';
import { PricingCards } from './components/PricingCards';
import { RulesOverview } from './components/RulesOverview';
import { PlatformSection } from './components/PlatformSection';
import { ScalingPlan } from './components/ScalingPlan';
import { Community } from './components/Community';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Header />
      <main className="pt-16">
        <HeroSection />
        <TrustBar />
        <HowItWorks />
        <div id="challenges">
          <ChallengeTypes />
        </div>
        <div id="pricing">
          <PricingCards />
        </div>
        <div id="rules">
          <RulesOverview />
        </div>
        <div id="platform">
          <PlatformSection />
        </div>
        <ScalingPlan />
        <div id="community">
          <Community />
        </div>
        <div id="faq">
          <FAQSection />
        </div>
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
