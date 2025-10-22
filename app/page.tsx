"use client";

import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import StatsSection from "@/components/home/StatsSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import CommitmentSection from "@/components/home/CommitmentSection";
import NewsSection from "@/components/home/NewsSection";
import CTABanner from "@/components/home/CTABanner";
import Footer from "@/components/home/Footer";

export default function HomePage() {
  return (
    <main className="font-inter text-[#111]">
      <HeroSection />
      <IntroSection />
      <StatsSection />
      <HowItWorksSection />
      <CommitmentSection />
      <NewsSection />
      <CTABanner />
      <Footer />
    </main>
  );
}
