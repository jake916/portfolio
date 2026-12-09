import Navbar from "@/components/Navbar";
import SkillsIntro from "@/components/SkillsIntro";
import SkillsGrid from "@/components/SkillsGrid";
import HobbiesSection from "@/components/HobbiesSection";
import PageCTA from "@/components/PageCTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Skills · Keji-Ayodeji Eniibukun",
  description:
    "Fullstack development, AI and LLM engineering, UI/UX design, WordPress, graphic design, videography, and technical leadership.",
};

export default function SkillsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f0e9f0]">
      <Navbar />
      <main className="flex-1 pt-28">
        <SkillsIntro />
        <SkillsGrid />
        <HobbiesSection />
        <PageCTA />
      </main>
      <Footer />
    </div>
  );
}

