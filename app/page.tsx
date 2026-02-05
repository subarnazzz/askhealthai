import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";

import UnifiedRecord from "./components/UnifiedRecord";
import Services from "./components/Services";
import AccuracySection from "./components/AccuracySection";
import Waitlist from "./components/Waitlist";

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-cyan-100 selection:text-cyan-900">
      <Navbar />
      <UnifiedRecord />
      <Hero />
      <Services />
      <AccuracySection />
      <Waitlist />
      <Footer />
    </main>
  );
}
