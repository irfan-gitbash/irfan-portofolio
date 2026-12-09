"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { WorkSection } from "./WorkSection";
import { CapabilitiesSection } from "./CapabilitiesSection";
import { AboutSection } from "./AboutSection";
import { TrainingsSection } from "./TrainingsSection";
import { Footer } from "./Footer";
import { HireModal } from "./HireModal";

export function PortfolioClient() {
  const [hireOpen, setHireOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenHire={() => setHireOpen(true)} />
      <main className="flex-1">
        <Hero />
        <WorkSection />
        <CapabilitiesSection />
        <AboutSection />
        <TrainingsSection />
      </main>
      <Footer onOpenHire={() => setHireOpen(true)} />
      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </div>
  );
}
