"use client";

import { useState } from "react";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { IntroPreloader } from "@/components/sections/IntroPreloader";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { CraftSequence } from "@/components/sections/CraftSequence";
import { SignatureShowcase } from "@/components/sections/SignatureShowcase";
import { RoomReveal } from "@/components/sections/RoomReveal";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { MenuSection } from "@/components/sections/MenuSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { CenterpieceMarquee } from "@/components/sections/CenterpieceMarquee";
import { VisitAndSignup } from "@/components/sections/VisitAndSignup";
import { FaqSection } from "@/components/sections/FaqSection";

export function HomeExperience() {
  const [introReady, setIntroReady] = useState(false);

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <IntroPreloader onComplete={() => setIntroReady(true)} />
      <Navbar />
      <main>
        <HeroSection ready={introReady} />
        <ManifestoSection />
        <CraftSequence />
        <SignatureShowcase />
        <RoomReveal />
        <HighlightsSection />
        <MenuSection />
        <GallerySection />
        <CenterpieceMarquee />
        <VisitAndSignup />
        <FaqSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
