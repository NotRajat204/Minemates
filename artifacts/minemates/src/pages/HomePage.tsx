import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PlayerSearch from "@/components/PlayerSearch";
import FeaturesSection from "@/components/FeaturesSection";
import ServerDiscovery from "@/components/ServerDiscovery";
import CommunityStats from "@/components/CommunityStats";
import DiscordSection from "@/components/DiscordSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-hidden font-sans">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PlayerSearch />
        <FeaturesSection />
        <ServerDiscovery />
        <CommunityStats />
        <DiscordSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
