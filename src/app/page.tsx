import HeroSection from "@/home/HeroSection";
import FlavorMarquee from "@/home/FlavorMarquee";
import LineupShowcase from "@/home/LineupShowcase";
import RefreshmentStory from "@/home/RefreshmentStory";
import DealershipBanner from "@/home/DealershipBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FlavorMarquee />
      <LineupShowcase />
      <RefreshmentStory />
      <DealershipBanner />
    </>
  );
}