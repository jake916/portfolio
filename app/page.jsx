import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import StatsCounter from "@/components/StatsCounter";
import SelectedWorks from "@/components/SelectedWorks";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f0e9f0]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <StatsCounter />
        <SelectedWorks />
        <Services />
      </main>
      <Footer />
    </div>
  );
}
