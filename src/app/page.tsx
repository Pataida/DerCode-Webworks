"use client";

import { useState, useEffect } from "react";
import Hero from "@/components/Hero";
import BusinessCore from "@/components/BusinessCore";
import ToolsExpertise from "@/components/ToolsExpertise";
import PerformanceTesting from "@/components/PerformanceTesting";
import TechCarousel from "@/components/TechCarousel";
import ProjectsDone from "@/components/ProjectsDone";
import Contact from "@/components/Contact";
import ContactMobile from "@/components/ContactMobile";

export default function Home() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 768);
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  return (
    <main className="bg-[#0D0D0D] w-full">
      <Hero />
      <BusinessCore />
      <ToolsExpertise />
      <PerformanceTesting />
      <TechCarousel />
      <ProjectsDone />

      <section id="contact">
        {isMobile === true && <ContactMobile />}
        {isMobile === false && <Contact />}
      </section>
    </main>
  );
}
