import Navbar from "@/components/Navbar";
import BoostplayHero from "@/components/boostplay/BoostplayHero";
import SmartLocks from "@/components/boostplay/SmartLocks";
import PhoneMockup from "@/components/boostplay/PhoneMockup";
import Solution from "@/components/Solution";
import Differentiator from "@/components/Differentiator";
import Municipalities from "@/components/boostplay/Municipalities";
import BoostplayCTA from "@/components/boostplay/BoostplayCTA";
import Footer from "@/components/Footer";

const Boostplay = () => {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <div className="pt-16">
        <BoostplayHero />
        <SmartLocks />
        <PhoneMockup />
        <Solution />
        <Differentiator />
        <Municipalities />
        <BoostplayCTA />
        <Footer />
      </div>
    </main>
  );
};

export default Boostplay;
