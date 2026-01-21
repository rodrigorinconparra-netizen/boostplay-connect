import Navbar from "@/components/Navbar";
import BoostplayHero from "@/components/boostplay/BoostplayHero";
import SmartLocks from "@/components/boostplay/SmartLocks";
import PhoneMockup from "@/components/boostplay/PhoneMockup";
import BoostplayTechStack from "@/components/boostplay/BoostplayTechStack";
import Solution from "@/components/Solution";
import Differentiator from "@/components/Differentiator";
import Municipalities from "@/components/boostplay/Municipalities";
import Footer from "@/components/Footer";

const Boostplay = () => {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <div className="pt-16">
        <BoostplayHero />
        <SmartLocks />
        <PhoneMockup />
        <BoostplayTechStack />
        <Solution />
        <Differentiator />
        <Municipalities />
        <Footer />
      </div>
    </main>
  );
};

export default Boostplay;
