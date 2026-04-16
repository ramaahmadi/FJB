import Header from "@/components/Header";
import MobileNav from "@/components/MobileNav";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import VisionMissionSection from "@/components/VisionMissionSection";
import TargetUsersSection from "@/components/TargetUsersSection";
import SwotSection from "@/components/SwotSection";
import WhySupportSection from "@/components/WhySupportSection";
import GoToMarketSection from "@/components/GoToMarketSection";

export default function Home() {
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <VisionMissionSection />
      <TargetUsersSection />
      <SwotSection />
      <GoToMarketSection />
      <WhySupportSection />
      <MobileNav />
    </div>
  );
}
