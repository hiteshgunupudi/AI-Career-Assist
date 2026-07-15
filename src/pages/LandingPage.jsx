import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import About from "../components/About";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";


function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <About />
      <HowItWorks />
      <Footer />
    </div>
  );
}

export default LandingPage;