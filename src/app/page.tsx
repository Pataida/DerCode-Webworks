import Hero from "@/components/Hero";
import BusinessCore from "@/components/BusinessCore";
import ToolsExpertise from "@/components/ToolsExpertise";
import PerformanceTesting from "@/components/PerformanceTesting";
import TechCarousel from "@/components/TechCarousel";
import ProjectsDone from "@/components/ProjectsDone";
import Contact from "@/components/Contact";
import ContactMobile from "@/components/ContactMobile";

export default function Home() {
  return (
    <main className="bg-[#0D0D0D] w-full">
      <Hero />
      <BusinessCore />
      <ToolsExpertise />
      <PerformanceTesting />
      <TechCarousel />
      <ProjectsDone />

      {/* CONTACT SECTION RESPONSIVE SWAP */}
      <div className="hidden md:block">
        <Contact />
      </div>

      <div className="block md:hidden">
        <ContactMobile />
      </div>
    </main>
  );
}
