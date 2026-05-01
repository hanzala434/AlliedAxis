import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import CtaSection from "@/components/sections/CtaSection";

export default function HomePage() {
  return (
    <div className="home-page">
      <Header />
      <main>
        <Hero />
        <Features />
        <Services />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
