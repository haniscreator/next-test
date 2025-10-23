"use client";

import HeroSection from "@/components/work-system/HeroSection";
import IntroSection from "@/components/work-system/IntroSection";
import FinancingCarousel from "@/components/work-system/FinancingCarousel";
import RightChoiceSection from "@/components/work-system/RightChoiceSection";
import PhoneCarousel from "@/components/work-system/PhoneCarousel";
import QualificationSection from "@/components/work-system/QualificationSection";
import SuccessStoriesCarousel from "@/components/work-system/SuccessStoriesCarousel";
import CTASection from "@/components/work-system/CTASection";
import Footer from "@/components/home/Footer";
export const dynamic = 'force-dynamic';
export default function WorkSystemPage() {
  return (
    <main className="bg-white">
      {/* =======================
          Hero Section
      ======================= */}
      <HeroSection />

      {/* =======================
          Intro Section
      ======================= */}
      <IntroSection />

      {/* =======================
          Financing Carousel Section
      ======================= */}
      <FinancingCarousel />

      {/* =======================
          Right Choice Section
      ======================= */}
      <RightChoiceSection />

      {/* =======================
          5-Step Phone Carousel
      ======================= */}
      <PhoneCarousel />

      {/* =======================
          Crowdfunding Qualification Section
      ======================= */}
      <QualificationSection />

      {/* =======================
          Success Stories Carousel
      ======================= */}
      <SuccessStoriesCarousel />

      {/* =======================
          Final CTA Section
      ======================= */}
      <CTASection />

      {/* =======================
          Footer
      ======================= */}
      <Footer />
    </main>
  );
}
