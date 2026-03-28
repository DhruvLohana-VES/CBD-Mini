import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HowItWorks } from "@/components/HowItWorks";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "DeStore | Decentralized Storage, Redefined",
  description: "Secure, distributed, and user-owned decentralized storage platform. Empowering the next generation of digital sovereignty with uncompromising cryptography.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-navy-deep text-white antialiased selection:bg-cyan-neon/30 selection:text-white pb-0 overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturesSection />
      <HowItWorks />
      <CTASection />
      <Footer />
    </main>
  );
}
