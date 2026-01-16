import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import BoostplayIntro from "@/components/BoostplayIntro";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Differentiator from "@/components/Differentiator";
import TechnicalRole from "@/components/TechnicalRole";
import TechStack from "@/components/TechStack";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Boostplay = () => {
  return (
    <main className="overflow-hidden">
      <Hero />
      <AboutMe />
      <BoostplayIntro />
      <Problem />
      <Solution />
      <Differentiator />
      <TechnicalRole />
      <TechStack />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default Boostplay;
