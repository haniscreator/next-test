import HeroSection from "@/components/about-us/HeroSection";
import VisionMission from "@/components/about-us/VisionMission";
import OurJourney from "@/components/about-us/OurJourney";
import ManagementTeam from "@/components/about-us/ManagementTeam";
import CTASection from "@/components/about-us/CTASection";
import Footer from "@/components/home/Footer";
export const dynamic = 'force-dynamic';
export default function AboutUsPage() {
  return (
    <main className="bg-white">
      <HeroSection />
      <VisionMission />
      <OurJourney />
      <ManagementTeam />
      <CTASection />
      <Footer />
    </main>
  );
}
