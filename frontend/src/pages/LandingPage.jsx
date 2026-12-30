
import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import ProductShowcase from "../components/landing/ProductShowcase";
import HowItWorks from "../components/landing/HowItWorks";
import Solutions from "../components/landing/Solutions";
import FAQ from "../components/landing/FAQ";
import FinalCTA from "../components/landing/FinalCTA";
import Footer from "../components/landing/Footer";

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Navbar />

      <main>
        <Hero />
        <Features />
        <ProductShowcase />
        <HowItWorks />
        <Solutions />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
