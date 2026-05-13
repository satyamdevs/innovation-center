import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import VisionMission from "@/components/VisionMission";
import VerticalsGrid from "@/components/VerticalsGrid";
import TeamTable from "@/components/TeamTable";
import GalleryGrid from "@/components/GalleryGrid";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <VisionMission />
      <VerticalsGrid />
      <TeamTable />
      <GalleryGrid />
    </>
  );
}
