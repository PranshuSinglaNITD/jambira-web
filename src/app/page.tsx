import HeroSection from "@/home/HeroSection";
import FlavorMarquee from "@/home/FlavorMarquee";
import ReelsShowcase from "@/home/ReelsShowcase";
import RefreshmentStory from "@/home/RefreshmentStory";
import DealershipBanner from "@/home/DealershipBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FlavorMarquee />
      <ReelsShowcase />
      <RefreshmentStory />
      <DealershipBanner />
    </>
  );
}